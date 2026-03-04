import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import { UserPreferencesModel } from '@/lib/models';

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('userId') || 'default-user';
    await connectToDatabase();

    const prefs = await UserPreferencesModel.findOne({ userId });

    if (!prefs) {
      return NextResponse.json({
        userId,
        fontFamily: 'Arial',
        fontSize: 12,
        lineSpacing: 1.5,
        marginTop: 25,
        marginBottom: 25,
        marginLeft: 25,
        marginRight: 25,
        primaryColor: '#1a1a2e',
        secondaryColor: '#4a9eff',
      });
    }

    return NextResponse.json(prefs);
  } catch (error) {
    console.error('Error fetching preferences:', error);
    return NextResponse.json({ error: 'Failed to fetch preferences' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId = 'default-user', ...preferences } = body;

    await connectToDatabase();

    const updated = await UserPreferencesModel.findOneAndUpdate(
      { userId },
      { userId, ...preferences },
      { upsert: true, new: true }
    );

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Error saving preferences:', error);
    return NextResponse.json({ error: 'Failed to save preferences' }, { status: 500 });
  }
}
