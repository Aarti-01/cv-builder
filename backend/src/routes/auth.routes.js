import express from 'express';
import passport from 'passport';
import {
  register,
  login,
  getUsers,
  updateUser,
  deleteUser,
  oauthSuccess,
  getProfile
} from '../controllers/auth.controller.js';

import { authenticate } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);

router.get('/users', authenticate, getUsers);
router.put('/:id', authenticate, updateUser);
router.delete('/:id', authenticate, deleteUser);
router.get('/profile', authenticate, getProfile);

router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  oauthSuccess
);

router.get(
  "/facebook",
  passport.authenticate("facebook", { scope: ["email"] })
);

router.get(
  "/facebook/callback",
  passport.authenticate("facebook", { session: false }),
  oauthSuccess
);


export default router;
