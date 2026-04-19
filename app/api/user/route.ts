import { mockAuditData } from '@/lib/mockData';

export async function GET() {
  try {
    return Response.json({
      success: true,
      user: mockAuditData.developer,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return Response.json(
      { success: false, error: 'Failed to fetch user data' },
      { status: 500 }
    );
  }
}
