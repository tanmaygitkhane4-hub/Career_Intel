import { mockAuditData } from '@/lib/mockData';

export async function GET(req: Request) {
  try {
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 500));

    return Response.json({
      success: true,
      data: mockAuditData,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return Response.json(
      { success: false, error: 'Failed to generate audit data' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log('[v0] Audit request:', body);

    // Simulate API processing
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Return mock audit data
    return Response.json({
      success: true,
      data: mockAuditData,
      input: body,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return Response.json(
      { success: false, error: 'Failed to process audit request' },
      { status: 500 }
    );
  }
}
