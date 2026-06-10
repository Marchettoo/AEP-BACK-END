import { z } from 'zod';

export const createPartSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters').max(255),
  code: z.string().min(3, 'Code must be at least 3 characters').max(100),
  brandId: z.string().uuid('Invalid brand ID'),
  price: z.number().positive('Price must be positive').or(z.string().transform(Number)),
  stock: z.number().int().min(0, 'Stock cannot be negative').default(0),
  description: z.string().max(2000).optional(),
  imageUrl: z.string().url().optional(),
  compatibleVehicleIds: z.array(z.string().uuid()).min(1, 'At least one compatible vehicle is required'),
});

export type CreatePartDTO = z.infer<typeof createPartSchema>;
