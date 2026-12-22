import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY = 'accessToken';
const apiBaseUrl = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, '');

if (!apiBaseUrl) {
  console.warn('EXPO_PUBLIC_API_URL is not configured.');
}

const api = axios.create({
  baseURL: apiBaseUrl ? `${apiBaseUrl}/api` : undefined,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync(TOKEN_KEY);
  if (token) config.headers.set('Authorization', `Bearer ${token}`);
  return config;
});

export async function saveAccessToken(token: string) {
  await SecureStore.setItemAsync(TOKEN_KEY, token);
}

export async function getAccessToken() {
  return SecureStore.getItemAsync(TOKEN_KEY);
}

export async function clearAccessToken() {
  await SecureStore.deleteItemAsync(TOKEN_KEY);
}

export default api;
