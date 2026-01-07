import axiosInstance from '../api/axiosInstance';

const usePDF = () => {
  const downloadCV = async (cvId) => {
    await axiosInstance.get(`/cv/${cvId}/download`, {
      requiresPayment: true 
    });
  };

  return { downloadCV };
};

export default usePDF;
