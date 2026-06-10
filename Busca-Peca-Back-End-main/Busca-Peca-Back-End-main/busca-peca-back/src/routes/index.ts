import { Router } from 'express';
import { partRoutes } from '../modules/parts/routes/part.routes';
import { brandRoutes } from '../modules/brands/routes/brand.routes';
import { vehicleRoutes } from '../modules/vehicles/routes/vehicle.routes';

const router = Router();

router.get('/health', (req, res) => {
  res.json({
    status: 'success',
    message: 'Busca Peça API is running',
    timestamp: new Date().toISOString(),
  });
});

router.use('/parts', partRoutes);
router.use('/brands', brandRoutes);
router.use('/vehicles', vehicleRoutes);

export { router };
