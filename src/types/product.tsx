export interface Product {
  id?: string | number;
  name: string;
  description: string;
  price: number;
  brand: string;
  model: string;
  processor: string;
  ram: number;
  storage: number;
  storageType: string;
  screenSize: string;
  color: string;
  warrantyMonths: number;
  isAvailable: boolean;
  stockQuantity: number;
  discountPrice?: number | null;
  graphicsCard: string;
  operatingSystem: string;
  serialNumber: string;
}

export type ProductSort = "price_asc" | "price_desc" | "newest";

export interface ProductFilters {
  page: number;
  pageSize: number;
  search?: string;
  brand?: string;
  ram?: number;
  inStock?: boolean;
  sort?: ProductSort;
}

export interface PaginatedResponse<T> {
  items: T[];
  totalCount: number;
  totalPages: number;
}