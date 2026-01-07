import { useSelector } from "react-redux";

export default function CVPreview() {
  const { basic } = useSelector(state => state.editor);

  return (
    <div id="cv-preview" className="p-4 bg-white">
      <h2>{basic.name}</h2>
      <p>{basic.email}</p>
      <p>{basic.summary}</p>
    </div>
  );
}
