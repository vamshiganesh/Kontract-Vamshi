import { initTRPC } from '@trpc/server';

const t = initTRPC.create();

export const router = t.router;
export const publicProcedure = t.procedure;

// Define your router here
export const appRouter = router({
  // Add your procedures here
});

export type AppRouter = typeof appRouter;