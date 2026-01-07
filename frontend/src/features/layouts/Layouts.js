import { useNavigate } from "react-router-dom";
import axios from "../../api/axiosInstance";
import LayoutCard from "../../components/cv/LayoutCard";

export default function Layouts() {
  const navigate = useNavigate();

  const layouts = [
    {
      id: "classic",
      name: "Classic CV",
      preview: "/images/cv3.jpg"
    },
    {
      id: "modern",
      name: "Modern CV",
      preview: "/images/cv4.png"
    },
    {
      id: "professional",
      name: "Professional CV",
      preview: "/images/cv1.jpg"
    }
  ];

const handleUseLayout = async (layoutId) => {
  try {
    const res = await axios.post("/api/cv", {
      layoutKey: layoutId
    });

    navigate(`/editor/${res.data.cv._id}`);
  } catch (err) {
    console.error("CV creation failed", err);
  }
};


  return (
    <div className="container mt-5">
      <h3 className="fw-bold mb-4 text-center">
        Choose a CV layout
      </h3>

      <div className="row justify-content-center g-4">
        {layouts.map((layout) => (
          <div key={layout.id} className="col-md-4">
            <LayoutCard
              title={layout.name}
              preview={layout.preview}
              layoutId={layout.id}
              onSelect={handleUseLayout}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
