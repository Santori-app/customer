import { api } from "../api/api";

export interface Company {
  id: string;
  name: string;
  slug: string;
}

export async function getBySlug(slug: string): Promise<Company> {
  const response = await api.get(`/companies/public/slug/${slug}`);

  return response.data;
}