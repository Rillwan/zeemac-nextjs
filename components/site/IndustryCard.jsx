import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Factory } from 'lucide-react';
import { ICON_MAP } from '@/lib/icons';
import { asImage } from '@/lib/industry';

// One industry card, used on the home page, /industries and "other industries" on the detail page
export default function IndustryCard({ industry }) {
  const Icon = ICON_MAP[industry.icon] || Factory;
  const image = asImage(industry.cardImage) || asImage(industry.heroImage);

  return (
    <Link href={`/industries/${industry.slug}`} className="ind-card" aria-label={industry.name}>
      <div className="ind-card-media">
        {image ? (
          <Image
            src={image}
            alt={industry.heroImageAlt || industry.name}
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            className="ind-card-img"
          />
        ) : (
          <div className="ind-card-fallback" aria-hidden="true">
            <Icon />
          </div>
        )}
        {/* <span className="ind-card-icon">
          <Icon className="w-5 h-5" />
        </span> */}
      </div>
      <div className="ind-card-body">
        <h3>{industry.name}</h3>
        {industry.shortDescription && <p>{industry.shortDescription}</p>}
        <span className="ind-card-link">
          Learn more <ArrowRight />
        </span>
      </div>
    </Link>
  );
}
