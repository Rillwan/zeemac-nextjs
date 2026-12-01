import { prisma } from '@/lib/prisma';
import IndustryForm from '@/components/admin/IndustryForm';

export const metadata = { title: 'Add Industry' };
export const dynamic = 'force-dynamic';

export default async function NewIndustryPage() {
  const categories = await prisma.category.findMany({
    orderBy: [{ order: 'asc' }, { id: 'asc' }],
    select: { name: true, slug: true }
  });

  return (
    <div>
      <h2 className="text-lg font-bold text-brand-navy mb-6">Add Industry</h2>
      <IndustryForm categories={categories} />
    </div>
  );
}
