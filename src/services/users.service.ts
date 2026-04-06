import { api } from "../api/api";

export interface Barbers {
  id: string;
  name: string;
}

export async function getBarbers(companyId: string): Promise<Barbers> {
  const response = await api.get(`/users/public/barbers/${companyId}`);

  return response.data;
}