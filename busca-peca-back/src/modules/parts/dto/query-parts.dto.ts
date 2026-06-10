import { z } from 'zod';

export const queryPartsSchema = z.object({
  page: z.string().optional().transform((val) => (val ? parseInt(val, 10) : 1)),
  limit: z.string().optional().transform((val) => (val ? parseInt(val, 10) : 20)),
  search: z.string().optional(),
  brandId: z.string().uuid().optional(),
  vehicleId: z.string().uuid().optional(),
  minPrice: z.string().optional().transform((val) => (val ? parseFloat(val) : undefined)),
  maxPrice: z.string().optional().transform((val) => (val ? parseFloat(val) : undefined)),
  inStock: z.string().optional().transform((val) => val === 'true'),
  isActive: z.string().optional().transform((val) => (val === undefined ? true : val === 'true')),
  sortBy: z.enum(['name', 'price', 'createdAt', 'stock']).optional().default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
});

export type QueryPartsDTO = z.infer<typeof queryPartsSchema>;
