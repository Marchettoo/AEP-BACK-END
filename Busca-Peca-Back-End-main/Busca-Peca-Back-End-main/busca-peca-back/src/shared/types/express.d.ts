import { Supplier } from '@prisma/client';

declare global {
  namespace Express {
    interface Request {
      supplier?: Supplier;
    }
  }
}
