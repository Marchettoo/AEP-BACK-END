import { VehicleRepository } from '../repositories/VehicleRepository';
import { AppError } from '../../../shared/utils/AppError';

interface CreateVehicleDTO {
  brandId: string;
  model: string;
  year: number;
}

export class VehicleService {
  private vehicleRepository: VehicleRepository;

  constructor() {
    this.vehicleRepository = new VehicleRepository();
  }

  async create(data: CreateVehicleDTO) {
    const slug = this.generateSlug(data.model, data.year);

    const existingVehicle = await this.vehicleRepository.findBySlug(slug);
    if (existingVehicle) {
      throw new AppError('Vehicle already exists', 409);
    }

    return await this.vehicleRepository.create({ ...data, slug });
  }

  async findAll() {
    return await this.vehicleRepository.findAll();
  }

  async findById(id: string) {
    const vehicle = await this.vehicleRepository.findById(id);
    if (!vehicle) {
      throw new AppError('Vehicle not found', 404);
    }
    return vehicle;
  }

  async findByBrandId(brandId: string) {
    return await this.vehicleRepository.findByBrandId(brandId);
  }

  async search(query: string) {
    if (!query || query.length < 2) {
      throw new AppError('Search query must be at least 2 characters', 400);
    }
    return await this.vehicleRepository.search(query);
  }

  private generateSlug(model: string, year: number): string {
    const modelSlug = model
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    
    return `${modelSlug}-${year}`;
  }
}
