import { Router } from 'express';
import { PartController } from '../controllers/PartController';

const partRoutes = Router();
const partController = new PartController();

partRoutes.get('/search', partController.findAll);
partRoutes.get('/my-parts', partController.findMyParts);
partRoutes.get('/:id', partController.findById);
partRoutes.post('/', partController.create);
partRoutes.put('/:id', partController.update);
partRoutes.patch('/:id/stock', partController.updateStock);
partRoutes.delete('/:id', partController.delete);

export { partRoutes };
