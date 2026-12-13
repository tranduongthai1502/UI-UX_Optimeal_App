import { Batch, Ticket } from "./data";

export type ReceivedFood = {
  id: string;
  title: string;
  description: string;
  quantity: number;
  unit: string;
  receivedAt: number;
};

const RECENT_WINDOW_MS = 30 * 24 * 60 * 60 * 1000;

export function getRecentlyReceived(tickets: Ticket[], batches: Batch[], now = Date.now()): ReceivedFood[] {
  const byId = new Map(batches.map((batch) => [batch.id, batch]));
  return tickets
    .filter((ticket) => ticket.status === "done")
    .map((ticket) => {
      const batch = byId.get(ticket.batchId);
      const receivedAt = ticket.receivedAt ?? ticket.expires - 40 * 60 * 1000;
      if (!batch || !Number.isFinite(receivedAt) || receivedAt < now - RECENT_WINDOW_MS || receivedAt > now + 5 * 60 * 1000) return null;
      return { id: ticket.id, title: batch.title, description: batch.description, quantity: ticket.quantity, unit: batch.unit, receivedAt };
    })
    .filter((item): item is ReceivedFood => item !== null)
    .sort((a, b) => b.receivedAt - a.receivedAt)
    .slice(0, 8);
}
