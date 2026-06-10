import { Request, Response } from 'express';
import { VehicleService } from '../services/VehicleService';
import { asyncHandler } from '../../../shared/middlewares/asyncHandler';
import { z } from 'zod';

const createVehicleSchema = z.object({
  brandId: z.string().uuid(),
  model: z.string().min(2).max(100),
  year: z.number().int().min(1900).max(new Date().getFullYear() + 1),
});

export class VehicleController {
  private vehicleService: VehicleService;

  constructor() {
    this.vehicleService = new VehicleService();
  }

  create = asyncHandler(async (req: Request, res: Response) => {
    const data = createVehicleSchema.parse(req.body);
    const vehicle = await this.vehicleService.create(data);

    return res.status(201).json({
      status: 'success',
      data: { vehicle },
    });
  });

  findAll = asyncHandler(async (req: Request, res: Response) => {
    const vehicles = await this.vehicleService.findAll();

    return res.status(200).json({
      status: 'success',
      data: { vehicles },
    });
  });

  findById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const vehicle = await this.vehicleService.findById(id);

    return res.status(200).json({
      status: 'success',
      data: { vehicle },
    });
  });

  findByBrand = asyncHandler(async (req: Request, res: Response) => {
    const { brandId } = req.params;
    const vehicles = await this.vehicleService.findByBrandId(brandId);

    return res.status(200).json({
      status: 'success',
      data: { vehicles },
    });
  });

  search = asyncHandler(async (req: Request, res: Response) => {
    const { q } = req.query;
    
    if (!q || typeof q !== 'string') {
      return res.status(400).json({
        status: 'error',
        message: 'Search query is required',
      });
    }

    const vehicles = await this.vehicleService.search(q);

    return res.status(200).json({
      status: 'success',
      data: { vehicles },
    });
  });
}
