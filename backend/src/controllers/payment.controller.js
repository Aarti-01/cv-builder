import Stripe from "stripe";
import Payment from "../models/payment.model.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createCheckoutSession = async (req, res) => {
  try {
    const { cvId } = req.body;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "CV Download / Share",
            },
            unit_amount: 500,
          },
          quantity: 1,
        },
      ],
      success_url: `${process.env.CLIENT_URL}/payment-success?cvId=${cvId}`,
      cancel_url: `${process.env.CLIENT_URL}/editor/${cvId}`,
    });

    res.json({ url: session.url });
  } catch (err) {
    res.status(500).json({ message: "Payment session failed" });
  }
};

export const confirmPayment = async (req, res) => {
  try {
    const { cvId } = req.body;
    const userId = req.user.id;

    const alreadyPaid = await Payment.findOne({
      user: userId,
      cvId,
      status: "SUCCESS",
    });

    if (!alreadyPaid) {
      await Payment.create({
        user: userId,
        cvId,
        status: "SUCCESS",
        amount: 500,
      });
    }

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: "Payment confirmation failed" });
  }
};
