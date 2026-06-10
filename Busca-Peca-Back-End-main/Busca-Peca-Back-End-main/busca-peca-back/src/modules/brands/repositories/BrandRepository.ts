import prisma from '../../../config/database';
import { Brand } from '@prisma/client';

export class BrandRepository {
  async create(name: string, slug: string): Promise<Brand> {
    return await prisma.brand.create({
      data: { name, slug },
    });
  }

  async findAll(): Promise<Brand[]> {
    return await prisma.brand.findMany({
      orderBy: { name: 'asc' },
    });
  }

  async findById(id: string): Promise<Brand | null> {
    return await prisma.brand.findUnique({
      where: { id },
    });
  }

  async findBySlug(slug: string): Promise<Brand | null> {
    return await prisma.brand.findUnique({
      where: { slug },
    });
  }
}
