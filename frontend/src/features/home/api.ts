import { request } from "../../shared/api/client";

export const getHealth = () => request<{ status: string }>("/health");
