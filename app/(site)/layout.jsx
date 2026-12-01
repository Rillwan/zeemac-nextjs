import Header from '@/components/site/Header';
import Footer from '@/components/site/Footer';
import Preloader from '@/components/site/Preloader';
import CardEffects from '@/components/site/CardEffects';
import WhatsAppButton from '@/components/site/WhatsAppButton';
import { prisma } from '@/lib/prisma';
import { getSettings } from '@/lib/settings';
import '@/app/industries.css';

export default async function SiteLayout({ children }) {
  const [categories, industries, settings] = await Promise.all([
    prisma.category.findMany({
      orderBy: [{ order: 'asc' }, { id: 'asc' }],
      select: { name: true, slug: true }
    }),
    prisma.industry.findMany({
      where: { isActive: true },
      orderBy: [{ order: 'asc' }, { id: 'asc' }],
      select: { id: true, name: true, slug: true }
    }),
    getSettings()
  ]);

  return (
    <>
      <Preloader />
      <CardEffects />
      <Header categories={categories} industries={industries} />
      <main id="home-wrap">{children}</main>
      <Footer settings={settings} />
      <WhatsAppButton number={settings.whatsappNumber} />
    </>
  );
}
