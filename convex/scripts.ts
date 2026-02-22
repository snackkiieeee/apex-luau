import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// This function saves a script to the database
export const saveScript = mutation({
  args: { 
    userId: v.string(), 
    prompt: v.string(), 
    code: v.string(), 
    type: v.string() 
  },
  handler: async (ctx, args) => {
    const id = await ctx.db.insert("scripts", { 
      userId: args.userId, 
      prompt: args.prompt, 
      code: args.code, 
      type: args.type 
    });
    return id;
  },
});

// This function fetches all scripts for a specific user
export const getMyScripts = query({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("scripts")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .order("desc")
      .collect();
  },
});