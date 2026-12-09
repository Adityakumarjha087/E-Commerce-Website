// Display metadata for the categories returned by the product API.
export const categories = [
  { id: "men's clothing", slug: 'men', label: 'Men', color: '#C9E4B4', heroId: 1, coverId: 3 },
  { id: "women's clothing", slug: 'women', label: 'Women', color: '#FFC9C2', heroId: 17, coverId: 15 },
  { id: 'electronics', slug: 'electronics', label: 'Electronics', color: '#BCD7FF', heroId: 14, coverId: 12 },
  { id: 'jewelery', slug: 'jewellery', label: 'Jewellery', color: '#FFE08A', heroId: 7, coverId: 5 },
];

const fallback = { slug: '', label: 'Other', color: '#DCFCE7' };

export const categoryOf = (product) => categories.find((c) => c.id === product.category) ?? fallback;
export const categoryBySlug = (slug) => categories.find((c) => c.slug === slug);

export const money = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);

// API titles are long marketplace strings; cards show the first clause.
export const shortTitle = (title) => {
  const first = title.split(/ - |, | \| | \(/)[0].trim();
  return first.length >= 12 ? first : title;
};
