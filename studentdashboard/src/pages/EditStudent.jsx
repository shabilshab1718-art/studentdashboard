import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import StudentForm from "../components/StudentForm";
import Loader from "../components/Loader";
import useStudents from "../hooks/useStudents";
import { getStudentById } from "../service/studentService";
import { ArrowLeft } from "lucide-react";

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { students, updateStudent } = useStudents();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchStudent = async () => {
      try {
        setLoading(true);
        const existing =
          students.find((s) => s.id === Number(id)) ||
          await getStudentById(id);

        if (active) setStudent(existing);
      } catch {
        if (active) setError("Unable to load student details.");
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchStudent();

    return () => {
      active = false;
    };
  }, [id, students]);

  const handleUpdate = async (data) => {
    try {
      setSaving(true);
      setError("");
      await updateStudent(id, data);
      navigate("/students", {
        state: { message: "Student updated successfully!" },
      });
    } catch {
      setError("Unable to update student.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;

  if (!student) {
    return <p className="text-red-600">{error || "Student not found."}</p>;
  }

  return (
    <div>
      <Link
        to="/students"
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600"
      >
        <ArrowLeft size={18} /> Back to Students
      </Link>

      <h1 className="text-2xl font-bold text-slate-900">Edit Student</h1>
      <p className="mb-6 mt-1 text-sm text-slate-500">
        Update student information.
      </p>

      {error && (
        <p className="mb-4 rounded-lg bg-red-50 p-3 text-red-600">{error}</p>
      )}

      {saving ? (
        <p className="text-blue-600">Updating student...</p>
      ) : (
        <StudentForm
          key={student.id}
          initialData={student}
          onSubmit={handleUpdate}
          buttonText="Update Student"
        />
      )}
    </div>
  );
}

export default EditStudent;