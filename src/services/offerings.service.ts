import { api } from "../api/api";

export interface Offering {
    id: string;
    companyId: string;
    name: string;
    description: string;
    type: string;
    price: number;
    timeToExecute: number;
    commissionPercent: number;
    active: boolean;
}

export async function getOfferings(companyId: string): Promise<Offering> {
  const response = await api.get(`/offerings/public/${companyId}`);

  return response.data;
}