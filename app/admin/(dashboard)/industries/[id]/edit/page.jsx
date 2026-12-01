import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import IndustryForm from '@/components/admin/IndustryForm';

export const metadata = { title: 'Edit Industry' };
export const dynamic = 'force-dynamic';

export default async function EditIndustryPage({ params }) {
  const { id } = await params;
  const industry = await prisma.industry.findUnique({ where: { id: Number(id) } });
  if (!industry) notFound();

  const categories = await prisma.category.findMany({
    orderBy: [{ order: 'asc' }, { id: 'asc' }],
    select: { name: true, slug: true }
  });

  return (
    <div>
      <h2 className="text-lg font-bold text-brand-navy mb-6">Edit Industry: {industry.name}</h2>
      <IndustryForm initialIndustry={industry} categories={categories} />
    </div>
  );
}
