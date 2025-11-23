export interface LoginPayload {
  username: string;
  password: string;
  expiresInMins?: number;
}

export interface LoginResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  token: string;
  refreshToken?: string;
}

export type AuthUser = Pick<
  LoginResponse,
  "id" | "username" | "email" | "firstName" | "lastName" | "image"
>;
