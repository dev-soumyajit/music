import { notFound } from "next/navigation";

/**
 * Catch-all for unknown URLs so the custom 404 renders inside the public
 * layout (header, player, footer) instead of the bare root not-found.
 */
export default function CatchAll() {
  notFound();
}
