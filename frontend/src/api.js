// All data access. Uses the backend when EXPO_PUBLIC_API_URL is set, otherwise device storage.
import AsyncStorage from '@react-native-async-storage/async-storage';

const API = (process.env.EXPO_PUBLIC_API_URL || '').replace(/\/$/, '');
const KEY = 'fit-activities';

async function deviceId() {
  let id = await AsyncStorage.getItem('fit-device');
  if (!id) {
    const part = () => Math.random().toString(36).slice(2, 12);
    id = `${part()}-${part()}`;
    await AsyncStorage.setItem('fit-device', id);
  }
  return id;
}

async function request(path = '', options = {}) {
  const res = await fetch(`${API}/api/activities/${await deviceId()}${path}`, {
    ...options, headers: { 'Content-Type': 'application/json' },
  });
  if (!res.ok) throw new Error(`Server error ${res.status}`);
  return res.status === 204 ? null : res.json();
}

const readLocal = async () => JSON.parse((await AsyncStorage.getItem(KEY)) || '[]');
const writeLocal = (list) => AsyncStorage.setItem(KEY, JSON.stringify(list));

export const getActivities = () => (API ? request() : readLocal());

export async function addActivity(item) {
  if (API) return request('', { method: 'POST', body: JSON.stringify(item) });
  const saved = { ...item, id: Date.now() };
  await writeLocal([saved, ...(await readLocal())]);
  return saved;
}

export async function removeActivity(id) {
  if (API) return request(`/${id}`, { method: 'DELETE' });
  return writeLocal((await readLocal()).filter((a) => a.id !== id));
}
