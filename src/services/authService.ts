import api, { clearAccessToken, saveAccessToken } from './api';

export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
}

interface AuthPayload {
  user?: User;
  access_token?: string;
  accessToken?: string;
  token?: string;
  message?: string;
}

function unwrap(responseData: unknown): AuthPayload {
  if (!responseData || typeof responseData !== 'object') return {};
  const outer = responseData as Record<string, unknown>;
  const data = outer.data && typeof outer.data === 'object'
    ? outer.data as Record<string, unknown>
    : outer;
  return data as AuthPayload;
}

function getToken(data: AuthPayload): string | undefined {
  return data.access_token ?? data.accessToken ?? data.token;
}

export async function loginUser(email: string, password: string) {
  const response = await api.post('/auth/login', { email, password });
  const data = unwrap(response.data);
  const token = getToken(data);

  if (!token) throw new Error('Login response did not include an access token.');
  await saveAccessToken(token);
  return { user: data.user ?? null, token };
}

export async function registerUser(
  name: string,
  email: string,
  phone: string,
  password: string
) {
  const response = await api.post('/auth/register', {
    name,
    email,
    phone,
    password,
  });
  const data = unwrap(response.data);
  const token = getToken(data);
  if (token) await saveAccessToken(token);
  return { user: data.user ?? null, message: data.message };
}

export async function logoutUser() {
  // The collection defines no JWT revocation endpoint. Remove the client token.
  await clearAccessToken();
}
export async function getCurrentUser() {
  const response = await api.get('/auth/me');
  const data = unwrap(response.data);

  if (!data.user) {
    throw new Error('The current-user response did not include a user.');
  }

  return data.user;
}