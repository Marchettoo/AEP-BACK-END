import { Router } from 'express';
import { VehicleController } from '../controllers/VehicleController';

const vehicleRoutes = Router();
const vehicleController = new VehicleController();

vehicleRoutes.get('/search', vehicleController.search);
vehicleRoutes.get('/', vehicleController.findAll);
vehicleRoutes.get('/brand/:brandId', vehicleController.findByBrand);
vehicleRoutes.get('/:id', vehicleController.findById);
vehicleRoutes.post('/', vehicleController.create);

export { vehicleRoutes };
