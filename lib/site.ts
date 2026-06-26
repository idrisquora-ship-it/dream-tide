import "server-only";

import { siteConfig as baseConfig } from "./site-config";
import { serverEnv } from "./env";

export const siteConfig = {
  ...baseConfig,
  contact: {
    email: serverEnv.contactEmail() ?? "hello@dreamtide.dev",
    phone: serverEnv.contactPhone(),
  },
} as const;
