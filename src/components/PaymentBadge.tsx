import type { Order } from "../types/index";
import { isShortPayment } from "../lib/payment";

function PaymentBadge({ order }: { order: Order }) {
  const [label, color] = isShortPayment(order)
    ? ["wrong amount", "bg-red-100 text-red-700"]
    : order.paymentStatus === "paid"
      ? ["paid", "bg-green-100 text-green-700"]
      : order.paymentStatus === "failed"
        ? ["failed", "bg-red-100 text-red-700"]
        : ["not paid", "bg-neutral-200 text-neutral-600"];

  return (
    <span
      className={`uppercase tracking-widest text-xs px-3 py-1 whitespace-nowrap ${color}`}
    >
      {label}
    </span>
  );
}

export default PaymentBadge;
