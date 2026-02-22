import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  scripts: defineTable({
    userId: v.string(),     // Clerk User ID
    prompt: v.string(),     // What the user asked the AI
    code: v.string(),       // The Luau code generated
    type: v.string(),       // "architect" or "auditor"
  }).index("by_userId", ["userId"]), 
});