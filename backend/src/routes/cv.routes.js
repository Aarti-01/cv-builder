import express from 'express';
import {
  createCv,
  getMyCvs,
  getCvDetails,
  updateCv,
  deleteCv,
  downloadCv,
  shareCv,
} from '../controllers/cv.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { paymentCheck } from '../middlewares/payment.middleware.js';


const router = express.Router();

router.post('/', authenticate, createCv);
router.get('/', authenticate, getMyCvs);
router.get('/:id', authenticate, getCvDetails);
router.put('/:id', authenticate, updateCv);
router.delete('/:id', authenticate, deleteCv);

router.get('/:id/download', authenticate, paymentCheck, downloadCv);
router.post('/:id/share', authenticate, paymentCheck, shareCv);

export default router;
