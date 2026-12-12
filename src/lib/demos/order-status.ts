// src/lib/demos/order-status.ts
// The order rules from the AnnyBest store, copied from
// src/lib/order-transitions.ts in that project. The demo runs this table and
// this function unchanged, so clicking through it shows exactly what the
// real admin allows.
//
// THE IDEA: an order can't jump to any status. From each status there is a
// short list of next moves (ADMIN_MOVES), and on top of that a few rules
// that depend on facts about the order: was it paid, was the amount exact,
// how long ago was it delivered. The server refuses anything else, and the
// admin screen only offers buttons for allowed moves.

export type OrderStatus =
  | 'pending_payment'
  | 'paid'
  | 'delivery_fee_quoted'
  | 'packed'
  | 'out_for_delivery'
  | 'delivered'
  | 'needs_attention'
  | 'cancelled'
  | 'refund_pending'
  | 'refunded';

/** Every move the owner can make from the admin screen, before the conditions below. */
export const ADMIN_MOVES: Record<OrderStatus, readonly OrderStatus[]> = {
  pending_payment: ['cancelled'],
  paid: ['delivery_fee_quoted', 'packed', 'refund_pending', 'needs_attention'],
  delivery_fee_quoted: ['packed', 'refund_pending', 'needs_attention'],
  packed: ['out_for_delivery', 'refund_pending', 'needs_attention'],
  out_for_delivery: ['delivered', 'needs_attention'],
  delivered: ['refund_pending'],
  needs_attention: ['paid', 'delivery_fee_quoted', 'packed', 'out_for_delivery', 'refund_pending', 'cancelled'],
  cancelled: [],
  refund_pending: [],
  refunded: []
};

/** A faulty item can be refunded within this long after delivery. */
export const RETURN_WINDOW_SECONDS = 7 * 24 * 60 * 60;

/** Statuses that mean the order goes ahead to the customer. */
export const GOING_AHEAD: readonly OrderStatus[] = ['paid', 'delivery_fee_quoted', 'packed', 'out_for_delivery', 'delivered'];

export type OrderFacts = {
  status: OrderStatus;
  paymentConfirmed: boolean;
  paymentMatches: boolean;
  deliveredAt: number | null;
  now: number;
};

/**
 * The statuses the owner may move this order to now. On top of the table:
 * a paid order is never cancelled (it goes through refund_pending, so
 * nobody's money is left without a refund), an unpaid one is never
 * refunded, an order goes ahead only with a payment of exactly its total,
 * and a delivered order can be refunded only within 7 days.
 */
export function allowedNextStatuses(order: OrderFacts): OrderStatus[] {
  return ADMIN_MOVES[order.status].filter((next) => {
    if (next === 'cancelled' && order.paymentConfirmed) return false;
    if (GOING_AHEAD.includes(next) && !(order.paymentConfirmed && order.paymentMatches)) return false;
    if (next === 'refund_pending' && !order.paymentConfirmed) return false;
    if (order.status === 'delivered' && next === 'refund_pending') {
      return order.deliveredAt !== null && order.now - order.deliveredAt <= RETURN_WINDOW_SECONDS;
    }
    return true;
  });
}

/** Plain words for each status, as the owner sees them. */
export const LABELS: Record<OrderStatus, string> = {
  pending_payment: 'Waiting for payment',
  paid: 'Paid',
  delivery_fee_quoted: 'Delivery fee quoted',
  packed: 'Packed',
  out_for_delivery: 'Out for delivery',
  delivered: 'Delivered',
  needs_attention: 'Needs attention',
  cancelled: 'Cancelled',
  refund_pending: 'Refund pending',
  refunded: 'Refunded'
};
