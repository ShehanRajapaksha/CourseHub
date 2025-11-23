import axios, { isAxiosError } from "axios";

import type { LoginPayload, LoginResponse } from "@/src/types/auth";

const authClient = axios.create({
  baseURL: "https://dummyjson.com",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
  timeout: 10000,
});

const parseErrorMessage = (error: unknown): string => {
  if (isAxiosError(error)) {
    const message = error.response?.data?.message || error.response?.data?.error;
    if (typeof message === "string" && message.length) {
      return message;
    }
    return error.message;
  }
  return error instanceof Error ? error.message : "Unexpected error";
};

export const loginRequest = async (payload: LoginPayload): Promise<LoginResponse> => {
  try {
    const response = await authClient.post<LoginResponse>("/auth/login", payload);
    return response.data;
  } catch (error) {
    throw new Error(parseErrorMessage(error));
  }
};

export const logoutRequest = async (token: string): Promise<void> => {
  try {
    await authClient.post(
      "/auth/logout",
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  } catch (error) {
    console.warn("Failed to revoke session", parseErrorMessage(error));
  }
};

export const fetchCurrentUser = async (token: string): Promise<LoginResponse> => {
  try {
    const response = await authClient.get<LoginResponse>("/auth/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(parseErrorMessage(error));
  }
};
