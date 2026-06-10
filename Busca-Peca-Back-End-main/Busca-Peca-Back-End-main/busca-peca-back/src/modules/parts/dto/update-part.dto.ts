import { z } from 'zod';

export const updatePartSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters').max(255).optional(),
  code: z.string().min(3, 'Code must be at least 3 characters').max(100).optional(),
  brandId: z.string().uuid('Invalid brand ID').optional(),
  price: z.number().positive('Price must be positive').or(z.string().transform(Number)).optional(),
  stock: z.number().int().min(0, 'Stock cannot be negative').optional(),
  description: z.string().max(2000).optional().nullable(),
  imageUrl: z.string().url().optional().nullable(),
  isActive: z.boolean().optional(),
  compatibleVehicleIds: z.array(z.string().uuid()).optional(),
});

export type UpdatePartDTO = z.infer<typeof updatePartSchema>;
