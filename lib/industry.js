// Helpers shared by the Industries pages, admin form and API.

export function toLines(text) {
  return String(text || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

// "Title | Description" per line  ->  [{ title, text }]
export function toPairs(text) {
  return toLines(text)
    .map((line) => {
      const index = line.indexOf('|');
      if (index === -1) return { title: line, text: '' };
      return { title: line.slice(0, index).trim(), text: line.slice(index + 1).trim() };
    })
    .filter((pair) => pair.title);
}

export function toSlugList(text) {
  return String(text || '')
    .split(',')
    .map((slug) => slug.trim())
    .filter(Boolean);
}

// Only accept real picture paths saved by the admin uploader
export function asImage(value) {
  return typeof value === 'string' && /^(\/|https?:\/\/)/.test(value) ? value : null;
}

const TEXT_FIELDS = [
  'tagline', 'shortDescription', 'cardImage', 'heroImage', 'heroImageAlt', 'overview',
  'overviewImage', 'challenges', 'solutions', 'applications', 'whyZeemac', 'faqs',
  'relatedCategorySlugs', 'ctaHeading', 'ctaText', 'seoTitle', 'metaDescription', 'focusKeyword'
];

// Turns the admin form body into a clean data object for Prisma
export function pickIndustryData(body) {
  const data = {
    name: String(body.name || '').trim(),
    icon: String(body.icon || 'Factory').trim() || 'Factory',
    isActive: body.isActive === undefined ? true : Boolean(body.isActive)
  };
  for (const field of TEXT_FIELDS) {
    const value = typeof body[field] === 'string' ? body[field].trim() : '';
    data[field] = value || null;
  }
  return data;
}
