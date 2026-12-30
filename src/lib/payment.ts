import type { Order } from "../types/index";

// Money arrived, but less than the order total
export const isShortPayment = (order: Order) =>
  order.paymentStatus !== "paid" && order.amountPaid !== undefined;
