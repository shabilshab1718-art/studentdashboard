import { Eye, Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

function StudentTable({ students, onDelete }) {
  if (!students.length) {
    return (
      <div className="rounded-xl bg-white p-10 text-center text-slate-500">
        No students found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
      <table className="w-full min-w-[850px] text-left text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            {["Profile", "Name", "Email", "Phone", "Age", "Gender", "Actions"].map(
              (heading) => (
                <th key={heading} className="px-4 py-4 font-semibold">
                  {heading}
                </th>
              )
            )}
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {students.map((student) => (
            <tr key={student.id} className="hover:bg-blue-50/50">
              <td className="px-4 py-3">
                <img
                  src={student.image}
                  alt={student.firstName}
                  className="h-10 w-10 rounded-full object-cover"
                />
              </td>

              <td className="px-4 py-3 font-semibold">
                {student.firstName} {student.lastName}
              </td>

              <td className="px-4 py-3">{student.email}</td>
              <td className="px-4 py-3">{student.phone}</td>
              <td className="px-4 py-3">{student.age}</td>

              <td className="px-4 py-3 capitalize">{student.gender}</td>

              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <Link
                    to={`/students/${student.id}`}
                    title="View"
                    className="rounded-md bg-blue-100 p-2 text-blue-700"
                  >
                    <Eye size={16} />
                  </Link>

                  <Link
                    to={`/edit-student/${student.id}`}
                    title="Edit"
                    className="rounded-md bg-slate-100 p-2 text-slate-700"
                  >
                    <Pencil size={16} />
                  </Link>

                  <button
                    onClick={() => onDelete(student)}
                    title="Delete"
                    className="rounded-md bg-red-100 p-2 text-red-600"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;