import html2pdf from "html2pdf.js";

export const downloadCvPdf = (name = "My_CV") => {
  const element = document.querySelector(".cv-paper");
  if (!element) return;

  html2pdf()
    .set({
      margin: 0,
      filename: `${name}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 1},
      jsPDF: {
        unit: "mm",
        format: "a4",
        orientation: "portrait",
      },
    })
    .from(element)
    .save();
};
