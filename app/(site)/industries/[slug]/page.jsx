import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check, ChevronDown, ChevronRight, Factory, MessageCircle, Wrench } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { getSettings } from '@/lib/settings';
import { whatsappUrl } from '@/lib/contact';
import { ICON_MAP } from '@/lib/icons';
import { asImage, toLines, toPairs, toSlugList } from '@/lib/industry';
import Reveal from '@/components/site/Reveal';
import Parallax from '@/components/site/Parallax';
import ProductCard from '@/components/site/ProductCard';
import IndustryCard from '@/components/site/IndustryCard';

export const dynamic = 'force-dynamic';

const SITE_URL = 'https://www.zeemacfilters.com';

async function getIndustry(slug) {
  const industry = await prisma.industry.findUnique({ where: { slug } });
  return industry && industry.isActive ? industry : null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const industry = await getIndustry(slug);
  if (!industry) return {};
  const image = asImage(industry.heroImage) || asImage(industry.cardImage);
  return {
    title: industry.seoTitle || `${industry.name} Filtration Solutions`,
    description:
      industry.metaDescription ||
      industry.shortDescription ||
      `Filtration solutions for ${industry.name} from Zeemac Filters.`,
    keywords: industry.focusKeyword ? [industry.focusKeyword] : undefined,
    openGraph: image ? { images: [image] } : undefined
  };
}

export default async function IndustryDetailPage({ params }) {
  const { slug } = await params;
  const industry = await getIndustry(slug);
  if (!industry) notFound();

  const Icon = ICON_MAP[industry.icon] || Factory;
  const heroImage = asImage(industry.heroImage);
  const overviewImage = asImage(industry.overviewImage);

  const overviewParagraphs = String(industry.overview || '')
    .split(/\n{2,}|\r\n\r\n/)
    .map((text) => text.trim())
    .filter(Boolean);
  const challenges = toPairs(industry.challenges);
  const solutions = toPairs(industry.solutions);
  const applications = toLines(industry.applications);
  const whyItems = toPairs(industry.whyZeemac);
  const faqs = toPairs(industry.faqs);

  const categorySlugs = toSlugList(industry.relatedCategorySlugs);
  const [settings, categoryRows, others] = await Promise.all([
    getSettings(),
    categorySlugs.length
      ? prisma.category.findMany({ where: { slug: { in: categorySlugs } } })
      : Promise.resolve([]),
    prisma.industry.findMany({
      where: { isActive: true, NOT: { id: industry.id } },
      orderBy: [{ order: 'asc' }, { id: 'asc' }],
      take: 3
    })
  ]);

  // Keep the order the admin chose
  const categories = categorySlugs
    .map((s) => categoryRows.find((c) => c.slug === s))
    .filter(Boolean);

  const products = categories.length
    ? await prisma.product.findMany({
        where: { status: 'active', categoryId: { in: categories.map((c) => c.id) } },
        orderBy: [{ featured: 'desc' }, { order: 'asc' }],
        take: 4,
        include: { brand: true, category: true, images: { orderBy: { order: 'asc' }, take: 1 } }
      })
    : [];

  const quoteHref = '/contact?topic=quote#enquiry';
  const waHref = whatsappUrl(
    settings.whatsappNumber,
    `Hi Zeemac Filters, I'd like to enquire about filtration solutions for ${industry.name}.`
  );

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Industries', item: `${SITE_URL}/industries` },
      { '@type': 'ListItem', position: 3, name: industry.name, item: `${SITE_URL}/industries/${industry.slug}` }
    ]
  };
  const faqSchema = faqs.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.title,
          acceptedAnswer: { '@type': 'Answer', text: f.text }
        }))
      }
    : null;
  const json = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(breadcrumbSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(faqSchema) }} />}

      {/* Hero */}
      <section className="ind-hero">
        {heroImage && (
          <Image
            src={heroImage}
            alt={industry.heroImageAlt || industry.name}
            fill
            priority
            sizes="100vw"
            className="ind-hero-img"
          />
        )}
        <div className="ind-hero-overlay" />
        {!heroImage && (
          <div className="ind-hero-watermark" aria-hidden="true">
            <Icon />
          </div>
        )}
        <div className="max-w-7xl mx-auto px-6 lg:px-10 ind-hero-inner">
          <nav aria-label="Breadcrumb" className="ind-crumbs">
            <Link href="/">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <Link href="/industries">Industries</Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <span aria-current="page">{industry.name}</span>
          </nav>
          {industry.tagline && <p className="section-eyebrow">{industry.tagline}</p>}
          <h1>{industry.name}</h1>
          {industry.shortDescription && <p className="ind-hero-text">{industry.shortDescription}</p>}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={quoteHref} className="btn-primary">
              Request a Quote <ArrowRight className="w-4 h-4" />
            </Link>
            {settings.whatsappNumber && (
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
                <MessageCircle className="w-4 h-4" /> WhatsApp Us
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Overview */}
      {(overviewParagraphs.length > 0 || applications.length > 0) && (
        <section className="py-14 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <Reveal as="p" className="section-eyebrow">Overview</Reveal>
              <Reveal as="h2" className="section-title mt-3" delay={0.05}>
                Filtration for {industry.name}
              </Reveal>
              {overviewParagraphs.map((text, i) => (
                <Reveal as="p" key={i} className="mt-5 text-slate-500 leading-relaxed" delay={0.08 + i * 0.04}>
                  {text}
                </Reveal>
              ))}
              {applications.length > 0 && (
                <Reveal as="div" delay={0.12}>
                  <p className="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                    Typical applications
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {applications.map((item) => (
                      <span key={item} className="ob-chip">{item}</span>
                    ))}
                  </div>
                </Reveal>
              )}
            </div>
            <Reveal as="div" delay={0.1}>
              <div className="ind-overview-media">
                {overviewImage ? (
                  <Image
                    src={overviewImage}
                    alt={industry.heroImageAlt || industry.name}
                    fill
                    sizes="(min-width: 1024px) 560px, 100vw"
                  />
                ) : (
                  <Icon aria-hidden="true" />
                )}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Challenges */}
      {challenges.length > 0 && (
        <section className="why-band py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="max-w-2xl mx-auto text-center mb-12">
              <Reveal as="p" className="section-eyebrow">Industry Challenges</Reveal>
              <Reveal as="h2" className="section-title mt-3" delay={0.05}>
                What {industry.name} Operations Face
              </Reveal>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {challenges.map((item, i) => (
                <Reveal as="div" key={`${item.title}-${i}`} className="why-card" delay={(i % 4) * 0.05}>
                  <span className="why-card-icon">
                    <Wrench className="w-7 h-7" />
                  </span>
                  <h4>{item.title}</h4>
                  {item.text && <p>{item.text}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Solutions */}
      {solutions.length > 0 && (
        <section className="py-14 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="max-w-2xl mx-auto text-center mb-12">
              <Reveal as="p" className="section-eyebrow">Our Solutions</Reveal>
              <Reveal as="h2" className="section-title mt-3" delay={0.05}>
                How Zeemac Filters Helps
              </Reveal>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {solutions.map((item, i) => (
                <Reveal as="div" key={`${item.title}-${i}`} delay={(i % 2) * 0.05}>
                  <div className="ind-solution">
                    <span className="ind-step">{i + 1}</span>
                    <div>
                      <h3>{item.title}</h3>
                      {item.text && <p>{item.text}</p>}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related categories + products */}
      {categories.length > 0 && (
        <section className="why-band py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="max-w-2xl mx-auto text-center mb-8">
              <Reveal as="p" className="section-eyebrow">Recommended Products</Reveal>
              <Reveal as="h2" className="section-title mt-3" delay={0.05}>
                Filters for {industry.name}
              </Reveal>
            </div>
            <Reveal as="div" className="flex flex-wrap justify-center gap-3 mb-10" delay={0.08}>
              {categories.map((category) => (
                <Link key={category.id} href={`/categories/${category.slug}`} className="ind-category-pill">
                  {category.name} <ArrowRight className="w-4 h-4" />
                </Link>
              ))}
            </Reveal>
            {products.length > 0 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {products.map((product) => (
                  <ProductCard product={product} key={product.id} />
                ))}
              </div>
            )}
            <div className="mt-10 text-center">
              <Link href="/products" className="btn-outline">
                Browse All Products <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Why Zeemac */}
      {whyItems.length > 0 && (
        <section className="py-14 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <Reveal as="h2" className="section-title text-center mb-10">
              Why Choose Zeemac Filters
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2">
              {whyItems.map((item, i) => (
                <Reveal as="div" key={`${item.title}-${i}`} className="detail-card flex items-start gap-4" delay={(i % 2) * 0.05}>
                  <span className="about-icon">
                    <Check className="w-6 h-6" />
                  </span>
                  <div>
                    <h3 className="!mb-1">{item.title}</h3>
                    {item.text && <p className="text-sm text-slate-500">{item.text}</p>}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className="why-band py-14 lg:py-20">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-center mb-10">
              <Reveal as="p" className="section-eyebrow">FAQ</Reveal>
              <Reveal as="h2" className="section-title mt-3" delay={0.05}>
                Frequently Asked Questions
              </Reveal>
            </div>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <Reveal as="div" key={`${faq.title}-${i}`} delay={(i % 3) * 0.04}>
                  <details className="ind-faq">
                    <summary>
                      {faq.title}
                      <ChevronDown />
                    </summary>
                    {faq.text && <p>{faq.text}</p>}
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other industries */}
      {others.length > 0 && (
        <section className="py-14 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <Reveal as="h2" className="section-title">Other Industries We Serve</Reveal>
              <Link href="/industries" className="btn-outline">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {others.map((item, i) => (
                <Reveal as="div" key={item.id} delay={(i % 3) * 0.05}>
                  <IndustryCard industry={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="pb-14 lg:pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal
            as="div"
            className="cta-banner"
            style={{ background: 'linear-gradient(135deg, #0E2A52 0%, #1E63D6 100%)' }}
          >
            {(heroImage || overviewImage) && (
              <Parallax className="absolute inset-0" speed={14} scale={1.35}>
                <Image
                  src={heroImage || overviewImage}
                  alt=""
                  fill
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="cta-bg-img"
                />
              </Parallax>
            )}
            <div className="cta-content">
              <h2 className="cta-title">
                {industry.ctaHeading || `Need Filtration Solutions for ${industry.name}?`}
              </h2>
              <p className="cta-text">
                {industry.ctaText ||
                  'Tell us your equipment, brand or part number and our team will help you find the right filtration solution.'}
              </p>
              <div className="cta-actions">
                <Link href={quoteHref} className="btn-primary">
                  Request a Quote <ArrowRight className="w-4 h-4" />
                </Link>
                {settings.whatsappNumber && (
                  <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
                    WhatsApp Us
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
