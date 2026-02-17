import { DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE } from "@repo/shared";

export function getPagination(query: { page?: string; limit?: string }) {
  const page = Math.max(1, parseInt(query.page || "1", 10));
  const limit = Math.min(
    MAX_PAGE_SIZE,
    Math.max(1, parseInt(query.limit || String(DEFAULT_PAGE_SIZE), 10)),
  );
  const skip = (page - 1) * limit;
  return { page, limit, skip };
}
