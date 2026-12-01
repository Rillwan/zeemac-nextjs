import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { slugify } from '@/lib/validators';
import { pickIndustryData } from '@/lib/industry';

export async function GET(request, { params }) {
  const { id } = await params;
  const industry = await prisma.industry.findUnique({ where: { id: Number(id) } });
  if (!industry) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ industry });
}

export async function PUT(request, { params }) {
  const { id } = await params;
  const industryId = Number(id);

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

  const existing = await prisma.industry.findUnique({ where: { id: industryId } });
  if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  // The web address only changes when the admin edits it on purpose
  let slug = existing.slug;
  const wanted = slugify(body.slug || '');
  if (wanted && wanted !== existing.slug) {
    const taken = await prisma.industry.findUnique({ where: { slug: wanted } });
    if (taken && taken.id !== industryId) {
      return NextResponse.json({ error: 'This web address (slug) is already used by another industry' }, { status: 400 });
    }
    slug = wanted;
  }

  const industry = await prisma.industry.update({
    where: { id: industryId },
    data: { ...data, slug }
  });

  return NextResponse.json({ industry });
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const industryId = Number(id);

  const existing = await prisma.industry.findUnique({ where: { id: industryId } });
  if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  await prisma.industry.delete({ where: { id: industryId } });
  return NextResponse.json({ ok: true });
}
