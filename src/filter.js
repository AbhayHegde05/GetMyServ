export function filterProviders(providers, search = '', category = '') {
  const term = String(search ?? '').trim().toLowerCase();
  const selectedCategory = String(category ?? '');

  return providers.filter((provider) => {
    if (selectedCategory && provider.category !== selectedCategory) return false;
    if (!term) return true;
    return [provider.name, provider.city, provider.category].some((value) =>
      String(value).toLowerCase().includes(term)
    );
  });
}

export function sortProviders(providers, sort = 'default') {
  const copy = [...providers];
  if (sort === 'rating') {
    copy.sort((a, b) => b.rating - a.rating || a.id - b.id);
  } else if (sort === 'price') {
    copy.sort((a, b) => a.price - b.price || a.id - b.id);
  }
  return copy;
}
