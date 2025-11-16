import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { query, properties } = await req.json();

    // Simple rule-based AI responses for demo purposes
    const response = generateAIResponse(query, properties);

    return NextResponse.json({ response });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}

function generateAIResponse(query: string, properties: any[]): string {
  const lowerQuery = query.toLowerCase();

  // Price-based queries
  if (lowerQuery.includes('under') || lowerQuery.includes('below')) {
    const priceMatch = lowerQuery.match(/(\d+)\s*(lakh|cr|crore)/i);
    if (priceMatch) {
      const amount = parseInt(priceMatch[1]);
      const unit = priceMatch[2].toLowerCase();
      const maxPrice = unit.includes('cr') ? amount * 10000000 : amount * 100000;

      const affordable = properties.filter(p => p.price <= maxPrice);
      if (affordable.length > 0) {
        return `I found ${affordable.length} properties under ${priceMatch[0]}:\n\n${affordable.map(p =>
          `• ${p.title} - ${formatPrice(p.price)} (${p.location})`
        ).join('\n')}\n\nThese are great options within your budget! Would you like more details on any specific property?`;
      }
    }
  }

  // BHK queries
  if (lowerQuery.includes('bhk') || lowerQuery.includes('bedroom')) {
    const bhkMatch = lowerQuery.match(/(\d+)\s*bhk/i);
    if (bhkMatch) {
      const bhk = parseInt(bhkMatch[1]);
      const matching = properties.filter(p => p.bedrooms === bhk);
      if (matching.length > 0) {
        return `Here are ${matching.length} properties with ${bhk} bedrooms:\n\n${matching.map(p =>
          `• ${p.title} - ${formatPrice(p.price)}\n  Location: ${p.location}\n  Area: ${p.area} sq.ft`
        ).join('\n\n')}\n\nAll properties are verified and ready to view!`;
      }
    }
  }

  // Location queries
  if (lowerQuery.includes('near') || lowerQuery.includes('location')) {
    const locations = ['railway', 'market', 'sector', 'center', 'tosham', 'loharu'];
    const matchedLoc = locations.find(loc => lowerQuery.includes(loc));
    if (matchedLoc) {
      const nearby = properties.filter(p => p.location.toLowerCase().includes(matchedLoc));
      if (nearby.length > 0) {
        return `Found ${nearby.length} properties near ${matchedLoc}:\n\n${nearby.map(p =>
          `• ${p.title}\n  Price: ${formatPrice(p.price)}\n  Location: ${p.location}`
        ).join('\n\n')}\n\nThese locations offer great connectivity and amenities!`;
      }
    }
  }

  // Property type queries
  if (lowerQuery.includes('commercial')) {
    const commercial = properties.filter(p => p.type === 'commercial');
    if (commercial.length > 0) {
      return `We have ${commercial.length} commercial properties available:\n\n${commercial.map(p =>
        `• ${p.title} - ${formatPrice(p.price)}\n  Area: ${p.area} sq.ft\n  Location: ${p.location}`
      ).join('\n\n')}\n\nPerfect for business ventures!`;
    }
  }

  if (lowerQuery.includes('agricultural') || lowerQuery.includes('farm')) {
    const agri = properties.filter(p => p.type === 'agricultural');
    if (agri.length > 0) {
      return `Found ${agri.length} agricultural properties:\n\n${agri.map(p =>
        `• ${p.title} - ${formatPrice(p.price)}\n  Area: ${p.area} sq.ft\n  Location: ${p.location}`
      ).join('\n\n')}\n\nIdeal for farming and agricultural purposes!`;
    }
  }

  if (lowerQuery.includes('residential') || lowerQuery.includes('house') || lowerQuery.includes('apartment')) {
    const residential = properties.filter(p => p.type === 'residential');
    if (residential.length > 0) {
      return `We have ${residential.length} residential properties:\n\n${residential.map(p =>
        `• ${p.title} - ${formatPrice(p.price)}\n  ${p.bedrooms ? `${p.bedrooms} BHK, ` : ''}${p.area} sq.ft\n  Location: ${p.location}`
      ).join('\n\n')}\n\nGreat options for your dream home!`;
    }
  }

  // Default response
  return `I found ${properties.length} properties based on your current search criteria:\n\n${properties.slice(0, 3).map(p =>
    `• ${p.title} - ${formatPrice(p.price)}\n  Type: ${p.type}\n  Location: ${p.location}\n  Area: ${p.area} sq.ft`
  ).join('\n\n')}${properties.length > 3 ? '\n\n...and more!' : ''}\n\nYou can refine your search using the filters above, or ask me specific questions like:\n- "Show me 3BHK under 50 lakhs"\n- "Commercial property near railway station"\n- "Agricultural land in Tosham"`;
}

function formatPrice(price: number): string {
  if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`;
  if (price >= 100000) return `₹${(price / 100000).toFixed(2)} Lakh`;
  return `₹${price.toLocaleString('en-IN')}`;
}
