import prisma from '../../../config/database';
import { Part, Prisma } from '@prisma/client';
import { CreatePartDTO } from '../dto/create-part.dto';
import { UpdatePartDTO } from '../dto/update-part.dto';
import { QueryPartsDTO } from '../dto/query-parts.dto';

export class PartRepository {
  async create(data: CreatePartDTO, supplierId: string): Promise<Part> {
    const { compatibleVehicleIds, ...partData } = data;

    return await prisma.part.create({
      data: {
        ...partData,
        supplierId,
        compatibleVehicles: {
          create: compatibleVehicleIds.map((vehicleId) => ({
            vehicleId,
          })),
        },
      },
      include: {
        brand: true,
        supplier: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        compatibleVehicles: {
          include: {
            vehicle: {
              include: {
                brand: true,
              },
            },
          },
        },
      },
    });
  }

  async findById(id: string): Promise<Part | null> {
    return await prisma.part.findUnique({
      where: { id },
      include: {
        brand: true,
        supplier: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            city: true,
            state: true,
          },
        },
        compatibleVehicles: {
          include: {
            vehicle: {
              include: {
                brand: true,
              },
            },
          },
        },
      },
    });
  }

  async findByCode(code: string): Promise<Part | null> {
    return await prisma.part.findUnique({
      where: { code },
    });
  }

  async findAll(query: QueryPartsDTO) {
    const {
      page = 1,
      limit = 20,
      search,
      brandId,
      vehicleId,
      minPrice,
      maxPrice,
      inStock,
      isActive,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = query;

    const skip = (page - 1) * limit;

    const where: Prisma.PartWhereInput = {
      isActive,
      ...(search && {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { code: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } },
        ],
      }),
      ...(brandId && { brandId }),
      ...(vehicleId && {
        compatibleVehicles: {
          some: {
            vehicleId,
          },
        },
      }),
      ...(minPrice !== undefined && { price: { gte: minPrice } }),
      ...(maxPrice !== undefined && { price: { lte: maxPrice } }),
      ...(inStock && { stock: { gt: 0 } }),
    };

    const [parts, total] = await Promise.all([
      prisma.part.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
        include: {
          brand: true,
          supplier: {
            select: {
              id: true,
              name: true,
              city: true,
              state: true,
            },
          },
          compatibleVehicles: {
            include: {
              vehicle: {
                include: {
                  brand: true,
                },
              },
            },
          },
        },
      }),
      prisma.part.count({ where }),
    ]);

    return {
      parts,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findBySupplierId(supplierId: string): Promise<Part[]> {
    return await prisma.part.findMany({
      where: { supplierId },
      include: {
        brand: true,
        compatibleVehicles: {
          include: {
            vehicle: {
              include: {
                brand: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async update(id: string, data: UpdatePartDTO): Promise<Part> {
    const { compatibleVehicleIds, ...partData } = data;

    if (compatibleVehicleIds) {
      await prisma.partVehicle.deleteMany({
        where: { partId: id },
      });
    }

    return await prisma.part.update({
      where: { id },
      data: {
        ...partData,
        ...(compatibleVehicleIds && {
          compatibleVehicles: {
            create: compatibleVehicleIds.map((vehicleId) => ({
              vehicleId,
            })),
          },
        }),
      },
      include: {
        brand: true,
        supplier: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        compatibleVehicles: {
          include: {
            vehicle: {
              include: {
                brand: true,
              },
            },
          },
        },
      },
    });
  }

  async delete(id: string): Promise<void> {
    await prisma.part.delete({
      where: { id },
    });
  }

  async updateStock(id: string, quantity: number): Promise<Part> {
    return await prisma.part.update({
      where: { id },
      data: { stock: quantity },
    });
  }
}
