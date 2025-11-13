import { NextRequest, NextResponse } from 'next/server';

// BBR credentials
const BBR_USERNAME = 'COKSIGWPKT';
const BBR_PASSWORD = 'CKode91!';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const addressId = searchParams.get('addressId');

  // Validate addressId
  if (!addressId) {
    return NextResponse.json(
      { error: 'Missing addressId parameter' },
      { status: 400 }
    );
  }

  try {
    // Construct BBR API URL
    const url = new URL('https://services.datafordeler.dk/BBR/BBRPublic/1/REST/bygning');
    url.searchParams.set('username', BBR_USERNAME);
    url.searchParams.set('password', BBR_PASSWORD);
    url.searchParams.set('format', 'JSON');
    url.searchParams.set('Husnummer', addressId);

    // Fetch data from BBR API
    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      const errorMessage =
        response.status === 401 ? 'Unauthorized: Invalid BBR credentials' :
        response.status === 403 ? 'Access denied to BBR service' :
        response.status === 404 ? 'Not Found: No data for this addressId' :
        'BBR fetch failed';

      return NextResponse.json(
        {
          error: errorMessage,
          status: response.status,
          debug: url.toString().replace(BBR_PASSWORD, '***')
        },
        { status: 200 } // Return 200 to allow client-side error handling
      );
    }

    const data = await response.json();
    return NextResponse.json(data);

  } catch (error) {
    console.error('BBR API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error while fetching BBR data' },
      { status: 500 }
    );
  }
}
