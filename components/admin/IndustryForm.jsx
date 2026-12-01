'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import SingleImageUploader from '@/components/admin/SingleImageUploader';
import { ICON_MAP, ICON_OPTIONS } from '@/lib/icons';
import { toSlugList } from '@/lib/industry';

const LABEL = 'text-xs font-semibold text-slate-500 block mb-1';

export default function IndustryForm({ initialIndustry, categories = [] }) {
  const router = useRouter();
  const isEdit = Boolean(initialIndustry);

  const [form, setForm] = useState({
    name: initialIndustry?.name || '',
    slug: initialIndustry?.slug || '',
    icon: initialIndustry?.icon || 'Factory',
    tagline: initialIndustry?.tagline || '',
    shortDescription: initialIndustry?.shortDescription || '',
    cardImage: initialIndustry?.cardImage || '',
    heroImage: initialIndustry?.heroImage || '',
    heroImageAlt: initialIndustry?.heroImageAlt || '',
    overview: initialIndustry?.overview || '',
    overviewImage: initialIndustry?.overviewImage || '',
    challenges: initialIndustry?.challenges || '',
    solutions: initialIndustry?.solutions || '',
    applications: initialIndustry?.applications || '',
    whyZeemac: initialIndustry?.whyZeemac || '',
    faqs: initialIndustry?.faqs || '',
    ctaHeading: initialIndustry?.ctaHeading || '',
    ctaText: initialIndustry?.ctaText || '',
    seoTitle: initialIndustry?.seoTitle || '',
    metaDescription: initialIndustry?.metaDescription || '',
    focusKeyword: initialIndustry?.focusKeyword || '',
    isActive: initialIndustry ? initialIndustry.isActive : true
  });
  const [selectedCategories, setSelectedCategories] = useState(
    toSlugList(initialIndustry?.relatedCategorySlugs)
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  function update(field) {
    return (e) => {
      let value = e;
      if (e && e.target) {
        value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
      }
      setForm((f) => ({ ...f, [field]: value }));
    };
  }

  function toggleCategory(slug) {
    setSelectedCategories((list) =>
      list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const url = isEdit ? `/api/industries/${initialIndustry.id}` : '/api/industries';
      const res = await fetch(url, {
        method: isEdit ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, relatedCategorySlugs: selectedCategories.join(',') })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Save failed');
      router.push('/admin/industries');
      router.refresh();
    } catch (err) {
      setError(err.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  }

  const SelectedIcon = ICON_MAP[form.icon] || ICON_MAP.Factory;

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
      {error && <p className="text-red-500 text-sm">{error}</p>}

      {/* Basics */}
      <div className="card space-y-4">
        <h3 className="font-bold text-brand-navy">Basics</h3>
        <div>
          <label className={LABEL}>Industry name *</label>
          <input required className="finder-input-light" value={form.name} onChange={update('name')} placeholder="e.g. Oil & Gas" />
        </div>
        {isEdit && (
          <div>
            <label className={LABEL}>Page address (slug)</label>
            <input className="finder-input-light" value={form.slug} onChange={update('slug')} />
            <p className="ind-hint">Shown as /industries/{form.slug || 'your-slug'}. Change it only if you must; old links to the page will stop working.</p>
          </div>
        )}
        <div>
          <label className={LABEL}>Icon (small circle on cards)</label>
          <div className="flex items-center gap-3">
            <span className="about-icon">
              <SelectedIcon className="w-6 h-6" />
            </span>
            <select className="finder-input-light" value={form.icon} onChange={update('icon')}>
              {ICON_OPTIONS.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className={LABEL}>Tagline (small label above the page title)</label>
          <input className="finder-input-light" value={form.tagline} onChange={update('tagline')} placeholder="e.g. Filtration built for life at sea" />
        </div>
        <div>
          <label className={LABEL}>Short description (shown on the card and under the page title)</label>
          <textarea rows={3} className="finder-input-light" value={form.shortDescription} onChange={update('shortDescription')} />
        </div>
        <label className="flex items-center gap-2 text-sm font-medium text-brand-navy">
          <input type="checkbox" checked={Boolean(form.isActive)} onChange={update('isActive')} />
          Show this industry on the website (untick to hide it without deleting)
        </label>
      </div>

      {/* Pictures */}
      <div className="card space-y-4">
        <h3 className="font-bold text-brand-navy">Pictures</h3>
        <div>
          <label className={LABEL}>Card picture (home page and Industries list, landscape 16:10)</label>
          <SingleImageUploader value={form.cardImage} onChange={update('cardImage')} />
          <p className="ind-hint">Leave empty to use the hero picture, or the icon if there is no hero picture.</p>
        </div>
        <div>
          <label className={LABEL}>Hero picture (wide banner at the top of the page, at least 1600 px wide)</label>
          <SingleImageUploader value={form.heroImage} onChange={update('heroImage')} />
        </div>
        <div>
          <label className={LABEL}>Overview picture (next to the overview text, 4:3)</label>
          <SingleImageUploader value={form.overviewImage} onChange={update('overviewImage')} />
        </div>
        <div>
          <label className={LABEL}>Picture alt text (SEO)</label>
          <input className="finder-input-light" value={form.heroImageAlt} onChange={update('heroImageAlt')} placeholder="Describe the picture in a few words" />
        </div>
      </div>

      {/* Page content */}
      <div className="card space-y-4">
        <h3 className="font-bold text-brand-navy">Page content</h3>
        <div>
          <label className={LABEL}>Overview</label>
          <textarea rows={7} className="finder-input-light" value={form.overview} onChange={update('overview')} />
          <p className="ind-hint">Leave an empty line between paragraphs.</p>
        </div>
        <div>
          <label className={LABEL}>Challenges</label>
          <textarea rows={6} className="finder-input-light" value={form.challenges} onChange={update('challenges')} placeholder="Short title | One sentence about the challenge" />
          <p className="ind-hint">One per line. Format: Title | Description</p>
        </div>
        <div>
          <label className={LABEL}>Our solutions</label>
          <textarea rows={6} className="finder-input-light" value={form.solutions} onChange={update('solutions')} placeholder="Short title | One sentence about the solution" />
          <p className="ind-hint">One per line. Format: Title | Description</p>
        </div>
        <div>
          <label className={LABEL}>Typical applications</label>
          <textarea rows={6} className="finder-input-light" value={form.applications} onChange={update('applications')} />
          <p className="ind-hint">One per line. Shown as small tags.</p>
        </div>
        <div>
          <label className={LABEL}>Why choose Zeemac Filters</label>
          <textarea rows={5} className="finder-input-light" value={form.whyZeemac} onChange={update('whyZeemac')} placeholder="Short title | One sentence" />
          <p className="ind-hint">One per line. Format: Title | Description</p>
        </div>
        <div>
          <label className={LABEL}>FAQ</label>
          <textarea rows={6} className="finder-input-light" value={form.faqs} onChange={update('faqs')} placeholder="Question? | Answer" />
          <p className="ind-hint">One per line. Format: Question | Answer. Also helps Google show your FAQs.</p>
        </div>
      </div>

      {/* Related products */}
      <div className="card space-y-3">
        <h3 className="font-bold text-brand-navy">Recommended product categories</h3>
        <p className="ind-hint">Tick the categories to show on this page. Matching products appear automatically.</p>
        {categories.length === 0 ? (
          <p className="text-sm text-slate-400">No categories yet.</p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-2">
            {categories.map((category) => (
              <label key={category.slug} className="flex items-center gap-2 text-sm text-brand-navy">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category.slug)}
                  onChange={() => toggleCategory(category.slug)}
                />
                {category.name}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* CTA */}
      <div className="card space-y-4">
        <h3 className="font-bold text-brand-navy">Bottom banner (optional)</h3>
        <div>
          <label className={LABEL}>Banner heading</label>
          <input className="finder-input-light" value={form.ctaHeading} onChange={update('ctaHeading')} placeholder="Leave empty for the default heading" />
        </div>
        <div>
          <label className={LABEL}>Banner text</label>
          <textarea rows={3} className="finder-input-light" value={form.ctaText} onChange={update('ctaText')} placeholder="Leave empty for the default text" />
        </div>
      </div>

      {/* SEO */}
      <div className="card space-y-4">
        <h3 className="font-bold text-brand-navy">SEO</h3>
        <div>
          <label className={LABEL}>SEO title ({form.seoTitle.length}/60)</label>
          <input className="finder-input-light" value={form.seoTitle} onChange={update('seoTitle')} />
        </div>
        <div>
          <label className={LABEL}>Meta description ({form.metaDescription.length}/160)</label>
          <textarea rows={3} className="finder-input-light" value={form.metaDescription} onChange={update('metaDescription')} />
        </div>
        <div>
          <label className={LABEL}>Focus keyword</label>
          <input className="finder-input-light" value={form.focusKeyword} onChange={update('focusKeyword')} />
        </div>
      </div>

      <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60">
        {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Create Industry'}
      </button>
    </form>
  );
}
