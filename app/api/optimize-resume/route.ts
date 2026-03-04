import { NextRequest, NextResponse } from 'next/server';
import { generateContent } from '@/lib/gemini';
import { getATSOptimizationPrompt } from '@/lib/prompts';
import connectToDatabase from '@/lib/mongodb';
import { ResumeModel } from '@/lib/models';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { resumeText, jobDescription, userId = 'default-user', fileName = 'resume' } = body;

    if (!resumeText || !jobDescription) {
      return NextResponse.json(
        { error: 'resumeText and jobDescription are required' },
        { status: 400 }
      );
    }

    const prompt = getATSOptimizationPrompt(resumeText, jobDescription);
    const rawResponse = await generateContent(prompt);

    let result;
    try {
      const cleaned = rawResponse.replace(/```json\n?|\n?```/g, '').trim();
      result = JSON.parse(cleaned);
    } catch {
      return NextResponse.json(
        { error: 'Failed to parse AI response. Please try again.' },
        { status: 500 }
      );
    }

    // Store in MongoDB (non-blocking)
    try {
      await connectToDatabase();
      await ResumeModel.findOneAndUpdate(
        { userId, fileName },
        {
          userId,
          fileName,
          originalContent: resumeText,
          optimizedData: result.optimizedResume,
          atsScore: result.atsScore,
          missingSkills: result.missingSkills,
          jobDescription,
        },
        { upsert: true, new: true }
      );
    } catch (dbError) {
      console.error('DB save error (non-critical):', dbError);
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error('Resume optimization error:', error);
    return NextResponse.json({ error: 'Resume optimization failed' }, { status: 500 });
  }
}
