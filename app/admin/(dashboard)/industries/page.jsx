import Link from 'next/link';
import { Plus } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import IndustryTable from '@/components/admin/IndustryTable';

export const metadata = { title: 'Industries' };
export const dynamic = 'force-dynamic';

export default async function AdminIndustriesPage() {
  const industries = await prisma.industry.findMany({
    orderBy: [{ order: 'asc' }, { id: 'asc' }]
  });

  return (
    <div className="max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
        <h2 className="text-lg font-bold text-brand-navy">Industries</h2>
        <Link href="/admin/industries/new" className="btn-primary">
          <Plus className="w-4 h-4" /> Add Industry
        </Link>
      </div>
      <p className="text-sm text-slate-500 mb-6">
        Each industry gets its own page on the website and a card on the home page. The order here is the order on the site.
        The small heading above the home page cards is edited in Page content &gt; Industries Section.
      </p>
      <IndustryTable initialIndustries={industries} />
    </div>
  );
}
