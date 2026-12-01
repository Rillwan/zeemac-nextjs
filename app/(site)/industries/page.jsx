import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import PageHero from '@/components/site/PageHero';
import Reveal from '@/components/site/Reveal';
import IndustryCard from '@/components/site/IndustryCard';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Industries We Serve',
  description:
    'Filtration solutions for marine, offshore, construction, industrial plants, power generation, manufacturing and rental equipment. Zeemac Filters, UAE.'
};

export default async function IndustriesPage() {
  const industries = await prisma.industry.findMany({
    where: { isActive: true },
    orderBy: [{ order: 'asc' }, { id: 'asc' }]
  });

  const SITE_URL = 'https://www.zeemacfilters.com';
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Industries', item: `${SITE_URL}/industries` }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <PageHero
        eyebrow="Industries We Serve"
        title="Filtration Solutions Across **Multiple Industries**"
        description="From vessels and power plants to construction sites and production lines, choose your industry to see the filtration solutions and support we offer."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Industries' }]}
      />

      <section className="py-10 lg:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {industries.length === 0 ? (
            <p className="text-center text-slate-400 py-16">Industry pages are coming soon.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {industries.map((industry, i) => (
                <Reveal as="div" key={industry.id} delay={(i % 3) * 0.06}>
                  <IndustryCard industry={industry} />
                </Reveal>
              ))}
            </div>
          )}

          <Reveal as="div" className="mt-14 text-center" delay={0.05}>
            <p className="text-slate-500">Don&apos;t see your industry? Tell us what you need.</p>
            <Link href="/contact?topic=quote#enquiry" className="btn-primary mt-4">
              Request a Quote <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
