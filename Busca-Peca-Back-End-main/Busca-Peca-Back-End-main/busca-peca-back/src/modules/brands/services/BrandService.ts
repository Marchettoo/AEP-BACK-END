import { BrandRepository } from '../repositories/BrandRepository';
import { AppError } from '../../../shared/utils/AppError';

export class BrandService {
  private brandRepository: BrandRepository;

  constructor() {
    this.brandRepository = new BrandRepository();
  }

  async create(name: string) {
    const slug = this.generateSlug(name);
    
    const existingBrand = await this.brandRepository.findBySlug(slug);
    if (existingBrand) {
      throw new AppError('Brand already exists', 409);
    }

    return await this.brandRepository.create(name, slug);
  }

  async findAll() {
    return await this.brandRepository.findAll();
  }

  async findById(id: string) {
    const brand = await this.brandRepository.findById(id);
    if (!brand) {
      throw new AppError('Brand not found', 404);
    }
    return brand;
  }

  private generateSlug(name: string): string {
    return name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
}
