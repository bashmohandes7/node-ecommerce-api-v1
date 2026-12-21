import express from 'express';
import { index,create,show,update,destroy } from '../controllers/CategoryController.js';
const router = express.Router();
router.route('/').post(create).get(index);
router.route('/:id').get(show).put(update).delete(destroy);

export default router;