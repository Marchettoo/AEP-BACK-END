import { Request, Response } from 'express';
import { PartService } from '../services/PartService';
import { createPartSchema } from '../dto/create-part.dto';
import { updatePartSchema } from '../dto/update-part.dto';
import { queryPartsSchema } from '../dto/query-parts.dto';
import { asyncHandler } from '../../../shared/middlewares/asyncHandler';

export class PartController {
  private partService: PartService;

  constructor() {
    this.partService = new PartService();
  }

  create = asyncHandler(async (req: Request, res: Response) => {
    const supplierId = req.supplier?.id;
    if (!supplierId) {
      return res.status(401).json({
        status: 'error',
        message: 'Authentication required',
      });
    }

    const validatedData = createPartSchema.parse(req.body);
    const part = await this.partService.create(validatedData, supplierId);

    return res.status(201).json({
      status: 'success',
      data: { part },
    });
  });

  findAll = asyncHandler(async (req: Request, res: Response) => {
    const query = queryPartsSchema.parse(req.query);
    const result = await this.partService.findAll(query);

    return res.status(200).json({
      status: 'success',
      data: result,
    });
  });

  findById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const part = await this.partService.findById(id);

    return res.status(200).json({
      status: 'success',
      data: { part },
    });
  });

  findMyParts = asyncHandler(async (req: Request, res: Response) => {
    const supplierId = req.supplier?.id;
    if (!supplierId) {
      return res.status(401).json({
        status: 'error',
        message: 'Authentication required',
      });
    }

    const parts = await this.partService.findBySupplierId(supplierId);

    return res.status(200).json({
      status: 'success',
      data: { parts },
    });
  });

  update = asyncHandler(async (req: Request, res: Response) => {
    const supplierId = req.supplier?.id;
    if (!supplierId) {
      return res.status(401).json({
        status: 'error',
        message: 'Authentication required',
      });
    }

    const { id } = req.params;
    const validatedData = updatePartSchema.parse(req.body);
    const part = await this.partService.update(id, validatedData, supplierId);

    return res.status(200).json({
      status: 'success',
      data: { part },
    });
  });

  delete = asyncHandler(async (req: Request, res: Response) => {
    const supplierId = req.supplier?.id;
    if (!supplierId) {
      return res.status(401).json({
        status: 'error',
        message: 'Authentication required',
      });
    }

    const { id } = req.params;
    await this.partService.delete(id, supplierId);

    return res.status(204).send();
  });

  updateStock = asyncHandler(async (req: Request, res: Response) => {
    const supplierId = req.supplier?.id;
    if (!supplierId) {
      return res.status(401).json({
        status: 'error',
        message: 'Authentication required',
      });
    }

    const { id } = req.params;
    const { stock } = req.body;

    if (typeof stock !== 'number') {
      return res.status(400).json({
        status: 'error',
        message: 'Stock must be a number',
      });
    }

    const part = await this.partService.updateStock(id, stock, supplierId);

    return res.status(200).json({
      status: 'success',
      data: { part },
    });
  });
}
