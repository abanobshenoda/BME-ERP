import { z } from 'zod';

export const serverConfigSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65_535).default(3000),
});

export type ServerConfig = z.infer<typeof serverConfigSchema>;

export function parseServerConfig(input: unknown): ServerConfig {
  return serverConfigSchema.parse(input);
}
