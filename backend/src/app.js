import express from 'express';
import cors from 'cors';
import passport from 'passport';
import './config/passport.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(passport.initialize());

import authRoutes from './routes/auth.routes.js';
import cvRoutes from './routes/cv.routes.js';
import paymentRoutes from './routes/payment.routes.js';


app.use('/api/auth', authRoutes);
app.use('/api/cv', cvRoutes);
app.use("/api/payment", paymentRoutes);


export default app;
