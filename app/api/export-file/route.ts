import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { content, format = 'txt', fileName = 'document' } = body;

    if (!content) {
      return NextResponse.json({ error: 'Content is required' }, { status: 400 });
    }

    if (format === 'txt') {
      const buffer = Buffer.from(content, 'utf-8');
      return new NextResponse(buffer, {
        headers: {
          'Content-Type': 'text/plain',
          'Content-Disposition': `attachment; filename="${fileName}.txt"`,
        },
      });
    }

    // For PDF and DOCX, return the content as JSON for client-side generation
    return NextResponse.json({
      content,
      format,
      fileName,
      message: 'Use client-side libraries to generate the file',
    });
  } catch (error) {
    console.error('Export error:', error);
    return NextResponse.json({ error: 'Export failed' }, { status: 500 });
  }
}
