import { cacheLife } from "next/cache";

/** Cached so the timestamp can be part of the prerendered shell. */
export async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
