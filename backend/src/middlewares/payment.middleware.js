import { HTTP_STATUS } from "../constants/httpStatus.js";
import { MESSAGES } from "../constants/messages.js";
import Payment from "../models/payment.model.js"; 

export const paymentCheck = async (req, res, next) => {
  const userId = req.user.id;

  const payment = await Payment.findOne({
    user: userId,
    status: "SUCCESS"
  });

  if (!payment) {
    return res.status(HTTP_STATUS.PAYMENT_REQUIRED).json({
      message: MESSAGES.PAYMENT_REQUIRED
    });
  }

  next();
};
