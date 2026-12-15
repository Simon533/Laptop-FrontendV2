import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createOrder,
  type CreateOrderPayload,
  type OrderResponse,
} from "../Api/orders";

export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation<OrderResponse, Error, CreateOrderPayload>({
    mutationFn: (payload) => createOrder(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}