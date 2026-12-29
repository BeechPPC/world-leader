import { routes, type VercelConfig } from "@vercel/config/v1";

export const config: VercelConfig = {
  framework: "nextjs",
  headers: [
    routes.cacheControl("/fonts/(.*)", {
      public: true,
      maxAge: "1 year",
      immutable: true,
    }),
  ],
};
