import axios from "../api/axiosInstance";

export const createPaymentSession = async () => {
  const { data } = await axios.post("/api/payment/create-session");
  return data;
};
