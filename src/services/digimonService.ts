import type { Digimon } from "../types/Digimon";

export async function fetchDigimons(): Promise<Digimon[]> {
  try {
    const response = await fetch(import.meta.env.VITE_API_URL);
    if (!response.ok) return [];
    const data: Digimon[] = await response.json();
    return data;
  } catch (error) {
    console.log(error);
    return [];
  }
}