import { VacanciesResponse, ProvincesResponse, Vacancy } from './types';

// API Configuration
const API_BASE_URL = 'https://maganghub.kemnaker.go.id/be/v1/api/list/vacancies-aktif';
const PROVINCES_API_URL = 'https://maganghub.kemnaker.go.id/be/v1/api/list/provinces';
const VACANCY_DETAIL_API_URL = 'https://maganghub.kemnaker.go.id/be/v1/api/read/vacancies-aktif';

// Types
export type OrderDirection = 'ASC' | 'DESC';

export type OrderByField = 'jumlah_terdaftar' | 'created_at' | 'updated_at' | string;

export interface FetchVacanciesParams {
  page?: number;
  limit?: number;
  per_page?: number;
  order_by?: OrderByField;
  order_direction?: OrderDirection;
  keyword?: string;
  kode_provinsi?: string;
}

export interface ApiError extends Error {
  status?: number;
  statusText?: string;
}

export interface ProgramStudi {
  id: string;
  title: string;
}

/**
 * Fetches vacancies from the API with optional filtering and pagination
 * @param params - Query parameters for filtering and pagination
 * @returns Promise resolving to VacanciesResponse
 * @throws ApiError if the request fails
 */
export async function fetchVacancies(
  params: FetchVacanciesParams = {}
): Promise<VacanciesResponse> {
  const {
    page = 1,
    limit = 20,
    per_page = 20,
    order_by = 'jumlah_terdaftar',
    order_direction = 'ASC',
    keyword,
    kode_provinsi,
  } = params;

  // Build search parameters
  const searchParams = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
    per_page: per_page.toString(),
    order_by,
    order_direction,
  });

  // Add optional parameters
  if (keyword?.trim()) {
    searchParams.append('keyword', keyword.trim());
  }

  if (kode_provinsi?.trim()) {
    searchParams.append('kode_provinsi', kode_provinsi.trim());
  }

  const url = `${API_BASE_URL}?${searchParams.toString()}`;

  try {
    const response = await fetch(url, {
      next: { revalidate: 300 }, // Revalidate every 5 minutes
    });

    if (!response.ok) {
      const error: ApiError = new Error(`Failed to fetch vacancies: ${response.statusText}`);
      error.status = response.status;
      error.statusText = response.statusText;
      throw error;
    }

    const data: VacanciesResponse = await response.json();
    return data;
  } catch (error) {
    if (error instanceof Error && 'status' in error) {
      throw error as ApiError;
    }
    const apiError: ApiError = new Error('Failed to fetch vacancies');
    apiError.cause = error;
    console.error('Error fetching vacancies:', error);
    throw apiError;
  }
}

/**
 * Parses program studi JSON string into typed array
 * @param programStudiJson - JSON string containing program studi data
 * @returns Array of ProgramStudi objects, empty array if parsing fails
 */
export function parseProgramStudi(programStudiJson: string): ProgramStudi[] {
  if (!programStudiJson || typeof programStudiJson !== 'string') {
    return [];
  }

  try {
    const parsed = JSON.parse(programStudiJson);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (item): item is ProgramStudi =>
          typeof item === 'object' &&
          item !== null &&
          typeof item.id === 'string' &&
          typeof item.title === 'string'
      );
    }
    return [];
  } catch {
    return [];
  }
}

/**
 * Parses jenjang JSON string into string array
 * @param jenjangJson - JSON string containing jenjang data
 * @returns Array of strings, empty array if parsing fails
 */
export function parseJenjang(jenjangJson: string): string[] {
  if (!jenjangJson || typeof jenjangJson !== 'string') {
    return [];
  }

  try {
    const parsed = JSON.parse(jenjangJson);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === 'string');
    }
    return [];
  } catch {
    return [];
  }
}

/**
 * Fetches a single vacancy by ID
 * @param id - The vacancy ID to fetch
 * @returns Promise resolving to Vacancy or null if not found
 * @throws ApiError if the request fails (except 404)
 */
export async function fetchVacancyById(id: string): Promise<Vacancy | null> {
  if (!id || typeof id !== 'string' || id.trim() === '') {
    throw new Error('Invalid vacancy ID');
  }

  const searchParams = new URLSearchParams({
    order_direction: 'ASC',
    page: '1',
    limit: '10',
    per_page: '10',
  });

  const url = `${VACANCY_DETAIL_API_URL}/${id.trim()}?${searchParams.toString()}`;

  try {
    const response = await fetch(url, {
      next: { revalidate: 300 }, // Revalidate every 5 minutes
    });

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      const error: ApiError = new Error(`Failed to fetch vacancy: ${response.statusText}`);
      error.status = response.status;
      error.statusText = response.statusText;
      throw error;
    }

    const data: VacanciesResponse = await response.json();
    
    if (data.data && Array.isArray(data.data) && data.data.length > 0) {
      return data.data[0];
    }
    
    return null;
  } catch (error) {
    if (error instanceof Error && 'status' in error) {
      throw error as ApiError;
    }
    const apiError: ApiError = new Error('Failed to fetch vacancy detail');
    apiError.cause = error;
    console.error('Error fetching vacancy detail:', error);
    throw apiError;
  }
}

/**
 * Fetches all provinces from the API
 * @returns Promise resolving to ProvincesResponse
 * @throws ApiError if the request fails
 */
export async function fetchProvinces(): Promise<ProvincesResponse> {
  const searchParams = new URLSearchParams({
    order_by: 'nama_propinsi',
    order_direction: 'ASC',
    page: '1',
    limit: '40',
    per_page: '40',
  });

  const url = `${PROVINCES_API_URL}?${searchParams.toString()}`;

  try {
    const response = await fetch(url, {
      next: { revalidate: 3600 }, // Revalidate every hour
    });

    if (!response.ok) {
      const error: ApiError = new Error(`Failed to fetch provinces: ${response.statusText}`);
      error.status = response.status;
      error.statusText = response.statusText;
      throw error;
    }

    const data: ProvincesResponse = await response.json();
    return data;
  } catch (error) {
    if (error instanceof Error && 'status' in error) {
      throw error as ApiError;
    }
    const apiError: ApiError = new Error('Failed to fetch provinces');
    apiError.cause = error;
    console.error('Error fetching provinces:', error);
    throw apiError;
  }
}

