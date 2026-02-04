import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

// Make Supabase optional for free deployment
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_KEY;

const supabase = supabaseUrl && supabaseKey 
  ? createClient(supabaseUrl, supabaseKey)
  : null;

export async function POST(request: NextRequest) {
  try {
    if (!supabase) {
      // Return success without tracking if Supabase is not configured
      return NextResponse.json({ success: true, tracked: false });
    }

    const data = await request.json();
    
    const { data: visit, error } = await supabase
      .from('visitor_interactions')
      .insert({
        session_id: data.sessionId,
        interaction_type: data.type,
        metadata: data.metadata,
        timestamp: new Date().toISOString(),
        user_agent: request.headers.get('user-agent'),
        ip_address: request.headers.get('x-forwarded-for') || 'unknown',
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, visit });
  } catch (error: any) {
    console.error('Supabase tracking error:', error);
    return NextResponse.json(
      { error: 'Failed to track interaction', message: error.message },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    if (!supabase) {
      // Return empty stats if Supabase is not configured
      return NextResponse.json({
        totalVisits: 0,
        uniqueSessions: 0,
        interactionsByType: {},
        recentVisits: [],
      });
    }

    const { data: stats, error } = await supabase
      .from('visitor_interactions')
      .select('*')
      .order('timestamp', { ascending: false })
      .limit(100);

    if (error) throw error;

    // Aggregate statistics
    const aggregated = {
      totalVisits: stats.length,
      uniqueSessions: new Set(stats.map(s => s.session_id)).size,
      interactionsByType: stats.reduce((acc: any, stat) => {
        acc[stat.interaction_type] = (acc[stat.interaction_type] || 0) + 1;
        return acc;
      }, {}),
      recentVisits: stats.slice(0, 10),
    };

    return NextResponse.json(aggregated);
  } catch (error: any) {
    console.error('Supabase analytics error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch analytics', message: error.message },
      { status: 500 }
    );
  }
}
