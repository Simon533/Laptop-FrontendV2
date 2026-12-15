import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchProductById, fetchProducts } from "../Api/products";
import type { PaginatedResponse, Product, ProductFilters } from "../types/product";

export function useProductsCatalog(filters: ProductFilters) {
  return useQuery<PaginatedResponse<Product>>({
    queryKey: ["products", filters],
    queryFn: ({ signal }) => fetchProducts(filters, signal),
    placeholderData: keepPreviousData,
    staleTime: 60_000,
  });
}

export function useProductDetail(productId?: string) {
  return useQuery<Product>({
    queryKey: ["product", productId],
    queryFn: ({ signal }) => fetchProductById(productId!, signal),
    enabled: Boolean(productId),
    staleTime: 60_000,
  });
}