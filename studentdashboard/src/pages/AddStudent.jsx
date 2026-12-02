import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import StudentForm from "../components/StudentForm";
import useStudents from "../hooks/useStudents";
import { ArrowLeft } from "lucide-react";

function AddStudent() {
  const { addStudent } = useStudents();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleAdd = async (data) => {
    try {
      setSaving(true);
      setError("");
      await addStudent(data);
      navigate("/students", {
        state: { message: "Student added successfully!" },
      });
    } catch {
      setError("Unable to add student. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <Link
        to="/students"
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600"
      >
        <ArrowLeft size={18} /> Back to Students
      </Link>

      <h1 className="text-2xl font-bold text-slate-900">Add Student</h1>
      <p className="mb-6 mt-1 text-sm text-slate-500">
        Fill in the details to add a new student.
      </p>

      {error && (
        <p className="mb-4 rounded-lg bg-red-50 p-3 text-red-600">{error}</p>
      )}

      {saving ? (
        <p className="mb-4 text-blue-600">Saving student...</p>
      ) : (
        <StudentForm onSubmit={handleAdd} buttonText="Add Student" />
      )}
    </div>
  );
}

export default AddStudent;