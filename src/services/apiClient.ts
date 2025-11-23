import { MOCKAROO_BASE_URL } from "@/src/constants/env";
import axios from "axios";

export const apiClient = axios.create({
  baseURL: MOCKAROO_BASE_URL,
  headers: {
    Accept: "application/json",
  },
  timeout: 10000,
});
