import { NextRequest, NextResponse } from 'next/server';
import type { GenerateAPIResponse, AIContent } from '@/types';

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

export async function POST(request: NextRequest): Promise<NextResponse<GenerateAPIResponse>> {
  try {
    const body = await request.json();
    const { topic } = body as { topic?: string };

    if (!topic || typeof topic !== 'string' || topic.trim().length === 0) {
      return NextResponse.json({ success: false, error: 'Topic is required.' }, { status: 400 });
    }

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json({ success: false, error: 'Groq API key not configured.' }, { status: 500 });
    }

    const prompt = `You are an expert YouTube content strategist.
Generate viral YouTube content ideas for the topic: "${topic.trim()}"

Return pure JSON only, no markdown, no extra text:
{
  "titles": ["Title 1","Title 2","Title 3","Title 4","Title 5","Title 6","Title 7","Title 8","Title 9","Title 10"],
  "hooks": ["Hook 1","Hook 2","Hook 3","Hook 4","Hook 5"],
  "outlines": [
    { "title": "Concept 1", "sections": ["Intro (0:00)","Section 1 (1:30)","Section 2 (4:00)","CTA (8:30)"] },
    { "title": "Concept 2", "sections": ["Intro (0:00)","Section 1 (2:00)","Section 2 (5:00)","CTA (9:00)"] },
    { "title": "Concept 3", "sections": ["Intro (0:00)","Section 1 (1:00)","Section 2 (3:30)","CTA (7:00)"] }
  ]
}`;

    const res = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: 'You are a YouTube content strategist. Always respond with valid JSON only.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.85,
        max_tokens: 2000,
        response_format: { type: 'json_object' },
      }),
    });

    if (!res.ok) {
      const errData = await res.json();
      return NextResponse.json({ success: false, error: errData?.error?.message ?? 'Groq API failed' }, { status: res.status });
    }

    const groqData = await res.json();
    const rawContent: string = groqData?.choices?.[0]?.message?.content ?? '';

    if (!rawContent) throw new Error('Empty response from Groq');

    const cleaned = rawContent.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '').trim();
    const parsed = JSON.parse(cleaned) as Partial<AIContent>;

    const aiContent: AIContent = {
      titles: Array.isArray(parsed.titles) ? parsed.titles.slice(0, 10) : [],
      hooks: Array.isArray(parsed.hooks) ? parsed.hooks.slice(0, 5) : [],
      outlines: Array.isArray(parsed.outlines) ? parsed.outlines.slice(0, 3) : [],
    };

    return NextResponse.json({ success: true, data: aiContent });
  } catch (error) {
    console.error('[/api/generate] Error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error.' }, { status: 500 });
  }
}