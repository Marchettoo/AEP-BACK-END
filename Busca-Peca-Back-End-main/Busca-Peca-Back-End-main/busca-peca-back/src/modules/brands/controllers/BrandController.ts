import { Request, Response } from 'express';
import { BrandService } from '../services/BrandService';
import { asyncHandler } from '../../../shared/middlewares/asyncHandler';
import { z } from 'zod';

const createBrandSchema = z.object({
  name: z.string().min(2).max(100),
});

export class BrandController {
  private brandService: BrandService;

  constructor() {
    this.brandService = new BrandService();
  }

  create = asyncHandler(async (req: Request, res: Response) => {
    const { name } = createBrandSchema.parse(req.body);
    const brand = await this.brandService.create(name);

    return res.status(201).json({
      status: 'success',
      data: { brand },
    });
  });

  findAll = asyncHandler(async (req: Request, res: Response) => {
    const brands = await this.brandService.findAll();

    return res.status(200).json({
      status: 'success',
      data: { brands },
    });
  });

  findById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const brand = await this.brandService.findById(id);

    return res.status(200).json({
      status: 'success',
      data: { brand },
    });
  });
}
