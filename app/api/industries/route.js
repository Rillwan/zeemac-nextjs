import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { slugify } from '@/lib/validators';
import { pickIndustryData } from '@/lib/industry';

export async function GET() {
  const industries = await prisma.industry.findMany({
    where: { isActive: true },
    orderBy: [{ order: 'asc' }, { id: 'asc' }]
  });
  return NextResponse.json({ industries });
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const data = pickIndustryData(body);
  if (!data.name) {
    return NextResponse.json({ error: 'Name is required' }, { status: 400 });
  }

  const baseSlug = slugify(body.slug || data.name) || 'industry';
  let slug = baseSlug;
  let suffix = 1;
  while (await prisma.industry.findUnique({ where: { slug } })) {
    suffix += 1;
    slug = `${baseSlug}-${suffix}`;
  }

  const last = await prisma.industry.findFirst({ orderBy: { order: 'desc' } });

  const industry = await prisma.industry.create({
    data: { ...data, slug, order: (last?.order ?? -1) + 1 }
  });

  return NextResponse.json({ industry }, { status: 201 });
}
