import { Router } from 'express';
import { BrandController } from '../controllers/BrandController';

const brandRoutes = Router();
const brandController = new BrandController();

brandRoutes.get('/', brandController.findAll);
brandRoutes.get('/:id', brandController.findById);
brandRoutes.post('/', brandController.create);

export { brandRoutes };
