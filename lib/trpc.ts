import { createTRPCReact } from "@trpc/react-query";
import { createTRPCClient, httpBatchLink } from "@trpc/client";
import type { AppRouter } from "@/backend/trpc/routes/app-router";
import SuperJSON from "superjson";

export const trpc = createTRPCReact<AppRouter>();

const getBaseUrl = () => "http://10.106.175.33:3000"; // your local IP

export const trpcClient = createTRPCClient<AppRouter>({
  links: [
    httpBatchLink({
      url: `${getBaseUrl()}/api/trpc`,
      transformer: SuperJSON,
    }),
  ],
});

export type { AppRouter };
