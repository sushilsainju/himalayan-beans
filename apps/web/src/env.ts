import { z } from "zod";

export const envSchema = z.object({
  SHOPIFY_STOREFRONT_ACCESS_TOKEN: z.string().min(1, { message: "Required" }),
  SHOPIFY_STORE_DOMAIN: z.string().min(1, { message: "Required" }),
  SHOPIFY_ADMIN_API_ACCESS_TOKEN: z.string().min(1, { message: "Required" }),
  SHOPIFY_API_KEY: z.string().min(1, { message: "Required" }),
  SHOPIFY_API_SECRET: z.string().min(1, { message: "Required" }),
  HEADLESSCMS_API_URL: z.string().url().min(1, { message: "Required" }),
  HEADLESSCMS_API_KEY: z.string().min(1, { message: "Required" }),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
  console.error("❌ Invalid environment variables:", _env.error.format());
  throw new Error("Invalid environment variables");
}

export const env = _env.data;
