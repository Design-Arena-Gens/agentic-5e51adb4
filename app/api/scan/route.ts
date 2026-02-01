import { NextResponse } from 'next/server';
import { z } from 'zod';
import { fetchColesProducts } from '@/lib/coles';
import { scoreProduct } from '@/lib/scoring';
import { summariseBrand } from '@/lib/recommendations';
import type { ScanResponse } from '@/lib/types';

const payloadSchema = z.object({
  brand: z.string().min(2),
  keyword: z.string().min(2)
});

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const payload = payloadSchema.parse(json);

    const { products, source } = await fetchColesProducts(payload.keyword);
    const scored = products.map((product) => scoreProduct(product, payload.brand));
    const summary = summariseBrand(scored);

    const response: ScanResponse = {
      brand: payload.brand,
      keyword: payload.keyword,
      fetchedAt: new Date().toISOString(),
      source,
      summary: {
        ...summary,
        productCount: scored.length
      },
      products: scored
    };

    return NextResponse.json(response, { status: 200 });
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: 'Invalid request payload', issues: error.issues }, { status: 400 });
    }

    console.error('Scan failed', error);
    return NextResponse.json({ message: 'Unable to complete scan' }, { status: 500 });
  }
}
