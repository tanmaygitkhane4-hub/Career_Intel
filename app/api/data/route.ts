import { mockAuditData } from '@/lib/mockData';

export async function GET() {
  try {
    return Response.json({
      success: true,
      auditData: mockAuditData,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return Response.json(
      { success: false, error: 'Failed to fetch analysis data' },
      { status: 500 }
    );
  }
}
