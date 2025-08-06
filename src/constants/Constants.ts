import { z } from "zod"

export const schema = z.object({
  id: z.number(),
  header: z.string(),
  type: z.string(),
  status: z.string(),
  target: z.string(),
  limit: z.string(),
  reviewer: z.string(),
})

export const teamSchema = z.object({
  id: z.number(),
  name: z.string(),
  type: z.enum(["user", "team"]),
  role: z.string(),
  status: z.enum(["active", "inactive", "pending"]),
  members: z.number(),
  lastActive: z.string(),
  avatarUrl: z.url
});