import { useParams, Navigate } from "react-router-dom";
import { courses } from "../mock/courses";

export default function Course() {
  const { courseId } = useParams();

  const course = courses.find((c) => c.id === courseId);

  if (!course) return <Navigate to="/dashboard" />;

  return (
    <div>
      <h1 className="text-2xl font-bold">{course.title}</h1>

      {course.modules.map((m) => (
        <div key={m.id} className="mt-4 bg-white p-4 rounded shadow">
          <h2 className="font-semibold">{m.title}</h2>

          {m.lessons.map((l) => (
            <div key={l.id} className="ml-4 mt-2 text-gray-700">
              • {l.title}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
