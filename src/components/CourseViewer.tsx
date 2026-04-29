import { Course } from '../mock/courses';

interface Props {
  course: Course;
}

export default function CourseViewer({ course }: Props) {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">{course.title}</h1>
        <p className="text-gray-600 mt-1">{course.description}</p>
      </div>
      {course.modules.map((mod) => (
        <div key={mod.id} className="bg-white rounded-lg shadow p-5 mb-5">
          <h2 className="text-xl font-semibold mb-3">{mod.title}</h2>
          {mod.lessons.map((lesson) => (
            <div key={lesson.id} className="ml-4 pl-4 border-l-4 border-blue-500 mt-4">
              <h3 className="text-lg font-medium">{lesson.title}</h3>
              <p className="text-gray-700 mt-1">{lesson.content}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
