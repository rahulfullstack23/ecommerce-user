import { DATABASE_URL, requireFirebaseConfig } from '../config/firebase';

async function request(path, token, method = 'GET', body, query = {}) {
  requireFirebaseConfig();
  const params = new URLSearchParams(query);
  if (token) params.set('auth', token);
  const response = await fetch(`${DATABASE_URL}/${path}.json?${params}`, {
    method, headers: { 'Content-Type': 'application/json' },
    ...(body === undefined ? {} : { body: JSON.stringify(body) })
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data?.error || 'Database request failed');
  return data;
}
const rows = data => Object.entries(data || {}).map(([id, value]) => ({ ...value, id }));
export async function listCollection(path, token) {
  const result = rows(await request(path, token));
  if (path === 'products') return result.map(p => ({ ...p, categoryId: p.categoryId || p.category, image: p.image || p.imageUrl || p.images?.[0] || '' }));
  return result;
}
export async function getDocument(path, token) {
  const value = await request(path, token);
  return value ? { ...value, id: path.split('/').pop(), categoryId: value.categoryId || value.category, image: value.image || value.imageUrl || value.images?.[0] || '' } : null;
}
export async function createDocument(path, values, token, id) {
  if (id) { await request(`${path}/${id}`, token, 'PATCH', values); return { ...values, id }; }
  const result = await request(path, token, 'POST', values);
  return { ...values, id: result.name };
}
export const deleteDocument = (path, token) => request(path, token, 'DELETE');
export const listUserAddresses = (uid, token) => listCollection(`users/${uid}/addresses`, token);
export const saveUserAddress = (uid, address, token) => createDocument(`users/${uid}/addresses`, { ...address, createdAt: new Date().toISOString() }, token);
export const createOrder = (order, token) => createDocument('orders', order, token);
export async function listUserOrders(uid, token) {
  return rows(await request('orders', token, 'GET', undefined, { orderBy: JSON.stringify('userId'), equalTo: JSON.stringify(uid) })).sort((a,b) => String(b.createdAt).localeCompare(String(a.createdAt)));
}
