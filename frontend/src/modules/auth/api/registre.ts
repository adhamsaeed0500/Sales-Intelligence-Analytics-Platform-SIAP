import { api } from "../../../shared/api/axios";
import { registerDto } from "../types/register";

export const register = async (data: registerDto) => {
  const response = await api.post("/auth/register", data);

  return response.data;
};
