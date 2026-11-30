import { z } from "zod";

export const searchQuerySchema = z.object({
  query: z.string().trim(),
});

export type SearchQueryValues = z.infer<typeof searchQuerySchema>;
