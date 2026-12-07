import type { AuthUser, LoginPayload, RegisterPayload } from '../models/user.model';
import { apiRequest } from './api.service';

interface AuthResponse {
  user: AuthUser;
}

interface MeResponse {
  user: AuthUser | null;
}

interface OkResponse {
  ok: boolean;
  message?: string;
}

export const authService = {
  login: (payload: LoginPayload) =>
    apiRequest<AuthResponse>('/auth/login', { method: 'POST', body: payload }),

  register: (payload: RegisterPayload) =>
    apiRequest<AuthResponse>('/auth/register', { method: 'POST', body: payload }),

  me: () => apiRequest<MeResponse>('/auth/me'),

  logout: () => apiRequest<OkResponse>('/auth/logout', { method: 'POST' }),

  forgotPassword: (email: string) =>
    apiRequest<OkResponse>('/auth/forgot-password', { method: 'POST', body: { email } }),
};
