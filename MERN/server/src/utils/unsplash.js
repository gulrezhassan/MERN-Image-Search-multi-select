import axios from 'axios';

export async function searchUnsplash(term) {
  const key = process.env.UNSPLASH_ACCESS_KEY;
  if (!key) return [];
  const url = 'https://api.unsplash.com/search/photos';
  const { data } = await axios.get(url, {
    params: { query: term, per_page: 30 },
    headers: { Authorization: `Client-ID ${key}` }
  });
  const results = Array.isArray(data.results) ? data.results : [];
  return results.map(r => ({
    id: r.id,
    description: r.description || r.alt_description || '',
    thumb: r.urls && r.urls.small ? r.urls.small : '',
    full: r.urls && r.urls.full ? r.urls.full : '',
    author: r.user && r.user.name ? r.user.name : ''
  }));
}
