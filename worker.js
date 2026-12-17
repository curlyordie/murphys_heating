// Cloudflare serves static assets first. Keep the Places key on the Worker.
const placeId = 'ChIJX-Buiqmle0gRiksU45p_ayI';
export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== '/api/reviews' || request.method !== 'GET') {
      return new Response('Not found', {status: 404});
    }
    const headers = {'Cache-Control': 'no-store'};
    if (!env.GOOGLE_PLACES_API_KEY) return new Response(null, {status: 204, headers});
    try {
      const response = await fetch('https://places.googleapis.com/v1/places/' + placeId + '?languageCode=en', {
        headers: {
          'X-Goog-Api-Key': env.GOOGLE_PLACES_API_KEY,
          'X-Goog-FieldMask': 'rating,userRatingCount,reviews'
        },
        signal: AbortSignal.timeout(5000)
      });
      if (response.ok) return Response.json(await response.json(), {headers});
    } catch {
      // Keep the direct listing available when Places is unreachable.
    }
    return new Response(null, {status: 503, headers});
  }
};
