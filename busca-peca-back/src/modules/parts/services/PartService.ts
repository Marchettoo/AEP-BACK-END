import { PartRepository } from '../repositories/PartRepository';
import { CreatePartDTO } from '../dto/create-part.dto';
import { UpdatePartDTO } from '../dto/update-part.dto';
import { QueryPartsDTO } from '../dto/query-parts.dto';
import { AppError } from '../../../shared/utils/AppError';

export class PartService {
  private partRepository: PartRepository;

  constructor() {
    this.partRepository = new PartRepository();
  }

  async create(data: CreatePartDTO, supplierId: string) {
    const existingPart = await this.partRepository.findByCode(data.code);
    if (existingPart) {
      throw new AppError('A part with this code already exists', 409);
    }

    const part = await this.partRepository.create(data, supplierId);
    return this.formatPartResponse(part);
  }

  async findById(id: string) {
    const part = await this.partRepository.findById(id);
    if (!part) {
      throw new AppError('Part not found', 404);
    }
    return this.formatPartResponse(part);
  }

  async findAll(query: QueryPartsDTO) {
    const result = await this.partRepository.findAll(query);
    return {
      parts: result.parts.map((part) => this.formatPartResponse(part)),
      pagination: result.pagination,
    };
  }

  async findBySupplierId(supplierId: string) {
    const parts = await this.partRepository.findBySupplierId(supplierId);
    return parts.map((part) => this.formatPartResponse(part));
  }

  async update(id: string, data: UpdatePartDTO, supplierId: string) {
    const existingPart = await this.partRepository.findById(id);
    if (!existingPart) {
      throw new AppError('Part not found', 404);
    }

    if (existingPart.supplierId !== supplierId) {
      throw new AppError('You do not have permission to update this part', 403);
    }

    if (data.code && data.code !== existingPart.code) {
      const partWithCode = await this.partRepository.findByCode(data.code);
      if (partWithCode) {
        throw new AppError('A part with this code already exists', 409);
      }
    }

    const updatedPart = await this.partRepository.update(id, data);
    return this.formatPartResponse(updatedPart);
  }

  async delete(id: string, supplierId: string) {
    const existingPart = await this.partRepository.findById(id);
    if (!existingPart) {
      throw new AppError('Part not found', 404);
    }

    if (existingPart.supplierId !== supplierId) {
      throw new AppError('You do not have permission to delete this part', 403);
    }

    await this.partRepository.delete(id);
  }

  async updateStock(id: string, quantity: number, supplierId: string) {
    const existingPart = await this.partRepository.findById(id);
    if (!existingPart) {
      throw new AppError('Part not found', 404);
    }

    if (existingPart.supplierId !== supplierId) {
      throw new AppError('You do not have permission to update this part', 403);
    }

    if (quantity < 0) {
      throw new AppError('Stock quantity cannot be negative', 400);
    }

    const updatedPart = await this.partRepository.updateStock(id, quantity);
    return this.formatPartResponse(updatedPart);
  }

  private formatPartResponse(part: any) {
    return {
      id: part.id,
      name: part.name,
      code: part.code,
      price: parseFloat(part.price.toString()),
      stock: part.stock,
      description: part.description,
      imageUrl: part.imageUrl,
      isActive: part.isActive,
      brand: part.brand ? {
        id: part.brand.id,
        name: part.brand.name,
        slug: part.brand.slug,
      } : undefined,
      supplier: part.supplier ? {
        id: part.supplier.id,
        name: part.supplier.name,
        email: part.supplier.email,
        city: part.supplier.city,
        state: part.supplier.state,
      } : undefined,
      compatibleVehicles: part.compatibleVehicles?.map((pv: any) => ({
        id: pv.vehicle.id,
        model: pv.vehicle.model,
        year: pv.vehicle.year,
        brand: {
          id: pv.vehicle.brand.id,
          name: pv.vehicle.brand.name,
        },
      })) || [],
      createdAt: part.createdAt,
      updatedAt: part.updatedAt,
    };
  }
}
