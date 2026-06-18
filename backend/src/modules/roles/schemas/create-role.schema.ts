import { z } from 'zod';

export const createRoleSchema = z.object({
  body: z.object({
    name: z.string().min(3).max(50),
    description: z.string().optional(),
    permissionIds: z.array(z.string()).min(1),
  })
});
