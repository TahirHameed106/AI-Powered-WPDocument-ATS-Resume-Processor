import { NextRequest, NextResponse } from 'next/server';
import { generateContent } from '@/lib/gemini';
import { getBatchEditPrompt } from '@/lib/prompts';
import { BatchEditRequest } from '@/lib/types';

const RATE_LIMIT_MAP = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_MAX = 10;
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const limit = RATE_LIMIT_MAP.get(ip);

  if (!limit || now > limit.resetTime) {
    RATE_LIMIT_MAP.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (limit.count >= RATE_LIMIT_MAX) {
    return false;
  }

  limit.count++;
  return true;
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-real-ip') ||
    (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() ||
    'unknown';

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: 'Rate limit exceeded. Please wait before making more requests.' },
      { status: 429 }
    );
  }

  try {
    const body: BatchEditRequest = await request.json();
    const { documentText, command, preferences } = body;

    if (!documentText || !command) {
      return NextResponse.json({ error: 'documentText and command are required' }, { status: 400 });
    }

    if (documentText.length > 50000) {
      return NextResponse.json(
        { error: 'Document too large. Please use a document under 50,000 characters.' },
        { status: 400 }
      );
    }

    const prompt = getBatchEditPrompt(documentText, command, preferences);
    const rawResponse = await generateContent(prompt);

    let parsed;
    try {
      const cleaned = rawResponse.replace(/```json\n?|\n?```/g, '').trim();
      parsed = JSON.parse(cleaned);
    } catch {
      return NextResponse.json({
        editedText: rawResponse,
        changesApplied: ['AI processing complete'],
        tokensUsed: 0,
      });
    }

    return NextResponse.json({
      editedText: parsed.editedText || rawResponse,
      changesApplied: parsed.changesApplied || [],
      tokensUsed: parsed.tokensUsed || 0,
    });
  } catch (error) {
    console.error('Batch edit error:', error);
    return NextResponse.json({ error: 'Batch edit processing failed' }, { status: 500 });
  }
}
