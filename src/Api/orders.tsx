import apiClient from "./client";

export interface OrderItemInput {
  id?: string | number;
  serialNumber: string;
  quantity: number;
}

export interface CreateOrderPayload {
  customerName: string;
  phone: string;
  address: string;
  items: OrderItemInput[];
}

export interface OrderResponse {
  id?: string | number;
  orderNumber?: string;
  status?: string;
}

export async function createOrder(payload: CreateOrderPayload): Promise<OrderResponse> {
  const { data } = await apiClient.post<OrderResponse>("/orders", payload);
  return data;
}