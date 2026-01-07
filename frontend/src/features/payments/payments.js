import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "../../api/axiosInstance";
import { downloadCvPdf } from "../../utils/downloadPdf";

export default function PaymentSuccess() {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const cvId = params.get("cvId");
  const action = localStorage.getItem("cv_action");

  useEffect(() => {
    const confirmAndExecute = async () => {
      try {
        await axios.post("/payment/confirm", { cvId });

        if (action === "download") {
          await axios.get(`/cv/${cvId}/download`, {
            headers: { "x-payment-status": "success" },
          });

          downloadCvPdf("My_CV");
        }

        if (action === "share") {
          await axios.post(
            `/cv/${cvId}/share`,
            {},
            {
              headers: { "x-payment-status": "success" },
            }
          );

          alert("CV shared successfully!");
        }

        localStorage.removeItem("cv_action");

        navigate(`/editor/${cvId}`);
      } catch (err) {
        alert("Something went wrong after payment");
        navigate("/dashboard");
      }
    };

    confirmAndExecute();
  }, []);

  return (
    <div className="text-center mt-5">
      <h4>Payment Successful 🎉</h4>
      <p>Processing your request...</p>
    </div>
  );
}
