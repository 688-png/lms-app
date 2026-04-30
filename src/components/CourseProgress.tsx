export default function CourseProgress() {
  const progress = JSON.parse(localStorage.getItem("frontend_progress") || "[]");

  return (
    <div style={{ padding: "10px", border: "1px solid #ddd", marginTop: "20px" }}>
      <h3>Frontend AI Progress</h3>
      <p>{progress.length} lessons completed</p>
    </div>
  );
}
