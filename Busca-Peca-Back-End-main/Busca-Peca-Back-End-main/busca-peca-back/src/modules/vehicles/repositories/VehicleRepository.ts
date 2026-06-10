import prisma from '../../../config/database';
import { Vehicle } from '@prisma/client';

interface CreateVehicleData {
  brandId: string;
  model: string;
  year: number;
  slug: string;
}

export class VehicleRepository {
  async create(data: CreateVehicleData): Promise<Vehicle> {
    return await prisma.vehicle.create({
      data,
      include: {
        brand: true,
      },
    });
  }

  async findAll() {
    return await prisma.vehicle.findMany({
      include: {
        brand: true,
      },
      orderBy: [
        { brand: { name: 'asc' } },
        { model: 'asc' },
        { year: 'desc' },
      ],
    });
  }

  async findById(id: string) {
    return await prisma.vehicle.findUnique({
      where: { id },
      include: {
        brand: true,
      },
    });
  }

  async findByBrandId(brandId: string) {
    return await prisma.vehicle.findMany({
      where: { brandId },
      include: {
        brand: true,
      },
      orderBy: [
        { model: 'asc' },
        { year: 'desc' },
      ],
    });
  }

  async findBySlug(slug: string) {
    return await prisma.vehicle.findUnique({
      where: { slug },
      include: {
        brand: true,
      },
    });
  }

  async search(query: string) {
    return await prisma.vehicle.findMany({
      where: {
        OR: [
          { model: { contains: query, mode: 'insensitive' } },
          { brand: { name: { contains: query, mode: 'insensitive' } } },
        ],
      },
      include: {
        brand: true,
      },
      orderBy: [
        { brand: { name: 'asc' } },
        { model: 'asc' },
        { year: 'desc' },
      ],
      take: 50,
    });
  }
}
