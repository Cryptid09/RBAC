import { z } from 'zod';

export const assignRoleSchema = z.object({
  body: z.object({
    roleId: z.string(),
  })
});
