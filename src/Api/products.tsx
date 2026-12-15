import apiClient from "./client";
import type {
  PaginatedResponse,
  Product,
  ProductFilters,
} from "../types/product";

function isPaginatedProductResponse(
  value: unknown
): value is PaginatedResponse<Product> {
  return (
    typeof value === "object" &&
    value !== null &&
    "items" in value &&
    Array.isArray(value.items) &&
    "totalCount" in value &&
    typeof value.totalCount === "number" &&
    "totalPages" in value &&
    typeof value.totalPages === "number"
  );
}

function paginateProducts(
  products: Product[],
  filters: ProductFilters
): PaginatedResponse<Product> {
  const search = filters.search?.trim().toLowerCase();
  const filtered = products.filter((product) => {
    if (
      search &&
      ![
        product.name,
        product.brand,
        product.model,
        product.processor,
        product.serialNumber,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search)
    ) {
      return false;
    }

    if (filters.brand && product.brand !== filters.brand) return false;
    if (filters.ram !== undefined && product.ram !== filters.ram) return false;
    if (filters.inStock && (!product.isAvailable || product.stockQuantity <= 0)) {
      return false;
    }
    return true;
  });

  if (filters.sort === "price_asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (filters.sort === "price_desc") {
    filtered.sort((a, b) => b.price - a.price);
  }

  const totalCount = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / filters.pageSize));
  const start = (filters.page - 1) * filters.pageSize;

  return {
    items: filtered.slice(start, start + filters.pageSize),
    totalCount,
    totalPages,
  };
}

export async function fetchProducts(
  filters: ProductFilters,
  signal?: AbortSignal
): Promise<PaginatedResponse<Product>> {
  const { data } = await apiClient.get<
    Product[] | PaginatedResponse<Product>
  >("/LaptopProducts", { signal });

  if (Array.isArray(data)) {
    return paginateProducts(data, filters);
  }

  if (isPaginatedProductResponse(data)) {
    return data;
  }

  throw new Error("The products API returned an unsupported response.");
}

export async function fetchProductById(
  productId: string,
  signal?: AbortSignal
): Promise<Product> {
  const { data } = await apiClient.get<Product>(
    `/LaptopProducts/${encodeURIComponent(productId)}`,
    { signal }
  );
  return data;
}