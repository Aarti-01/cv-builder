
import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteCv, fetchMyCvs } from "./dashboardSlice";
import { useNavigate } from "react-router-dom";
import CVCard from "./CVCard";
import LayoutCard from "../../components/cv/LayoutCard";
import Footer from "../../components/layout/Footer";
import { fetchCvById } from "../editor/editorSlice";
import axios from "../../api/axiosInstance";


export default function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cvs, loading } = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchMyCvs(1));
  }, [dispatch]);

  const observerRef = useRef();
  const page = useSelector((state) => state.dashboard.page);
  const hasMore = useSelector((state) => state.dashboard.hasMore);

  useEffect(() => {
    const sentinel = document.getElementById("cv-sentinel");
    if (!sentinel) return;

    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !loading && hasMore) {
          dispatch(fetchMyCvs(page + 1));
        }
      });
    }, {
      root: null,
      rootMargin: "200px",
      threshold: 0.1,
    });

    observerRef.current.observe(sentinel);

    return () => {
      observerRef.current && observerRef.current.disconnect();
    };
  }, [dispatch, loading, page, hasMore]);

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
        layoutKey: layoutId,
      });

      navigate(`/editor/${res.data.cv._id}`);
    } catch (err) {
      console.error("CV creation failed", err);
    }
  };
  

  return (
    <>
      <div className="dashboard-hero">
        <div className="container text-center">
          <h2 className="fw-bold text-white">
            Build a professional CV in minutes
          </h2>

          <button
            className="btn btn-light fw-semibold mt-3"
            onClick={() => navigate("/layouts")}
          >
            + Create New CV
          </button>
        </div>
      </div>

      <div className="container dashboard-content mt-4">
        {loading && <p>Loading...</p>}

        {!loading && (
          <>
            {cvs.length > 0 && (
              <>
                <div className="row mb-5">
                  {cvs.map((cv) => (
                    <CVCard
                      key={cv._id}
                      cv={cv}

                      onEdit={() => {
                        dispatch(fetchCvById(cv._id)).then(() => {
                          navigate(`/editor/${cv._id}`);
                        });
                      }}

                      onPreview={() => {
                        dispatch(fetchCvById(cv._id)).then(() => {
                          navigate(`/editor/${cv._id}`);
                        });
                      }}


                      onDelete={() => {
                        if (window.confirm("Are you sure you want to delete this CV?")) {
                          dispatch(deleteCv(cv._id));
                        }
                      }}

                      onDownload={() => {
                        window.open(`/api/cv/${cv._id}/download`, "_blank");
                      }}
                    />

                  ))}
                </div>

                <div id="cv-sentinel" className="text-center my-3">
                  {loading && <div>Loading more...</div>}
                  {!hasMore && <div className="text-muted small">No more CVs</div>}
                </div>
              </>
            )}

            {cvs.length === 0 && (
              <div className="text-center mb-5">
                <h4 className="fw-bold mb-2">No CV created yet</h4>
                <p className="text-muted">
                  Explore layouts and create your first CV
                </p>
              </div>
            )}

            <h4 className="fw-bold text-center mb-3">
              {cvs.length > 0 ? "Create another CV" : "Choose a layout"}
            </h4>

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
          </>
        )}
      </div>

      <Footer />
    </>
  );
}

