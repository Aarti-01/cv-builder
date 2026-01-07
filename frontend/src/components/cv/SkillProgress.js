export default function SkillProgress({ skill, level }) {
  return (
    <div className="mb-2">
      <small>{skill}</small>
      <div className="progress">
        <div className="progress-bar" style={{ width: `${level}%` }}>
          {level}%
        </div>
      </div>
    </div>
  );
}
