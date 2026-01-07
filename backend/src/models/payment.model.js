import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    cvId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    },

    amount: {
      type: Number,
      required: true
    },

    status: {
      type: String,
      enum: ["PENDING", "SUCCESS", "FAILED"],
      default: "PENDING"
    },

    transactionId: {
      type: String,
      unique: true,
      sparse: true
    },
  },
  { timestamps: true }
);
const Payment = mongoose.model("Payment", paymentSchema);

export default Payment;