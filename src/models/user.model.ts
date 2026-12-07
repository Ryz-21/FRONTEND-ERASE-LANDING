export type Role = 'USER' | 'ADMIN';

export interface AuthUser {
  id: number;
  email: string;
  name: string;
  role: Role;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}
