import { Router } from 'express';
import { getProducts, getProductById, createProduct } from '../controllers/productController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/', authenticate, authorize(['ADMIN']), createProduct);

export default router;
