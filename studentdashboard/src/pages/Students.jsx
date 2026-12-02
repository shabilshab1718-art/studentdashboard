import { useMemo, useState } from "react";
import { Search, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import StudentTable from "../components/ StudentTable";
import DeleteModal from "../components/DeleteModal";
import Loader from "../components/Loader";
import useStudents from "../hooks/useStudents";

function Students() {
  const { students, loading, error, deleteStudent } = useStudents();

  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("all");
  const [perPage, setPerPage] = useState(10);
  const [page, setPage] = useState(1);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState("");

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const fullName =
        `${student.firstName} ${student.lastName}`.toLowerCase();

      const matchesSearch =
        fullName.includes(search.toLowerCase()) ||
        student.email.toLowerCase().includes(search.toLowerCase());

      const matchesGender =
        gender === "all" || student.gender === gender;

      return matchesSearch && matchesGender;
    });
  }, [students, search, gender]);

  const totalPages = Math.ceil(filteredStudents.length / perPage);

  const currentStudents = filteredStudents.slice(
    (page - 1) * perPage,
    page * perPage
  );

  const handleDelete = async () => {
    if (!selectedStudent) return;

    try {
      setDeleting(true);
      await deleteStudent(selectedStudent.id);
      setMessage("Student deleted successfully!");
      setSelectedStudent(null);
      setPage(1);
    } catch {
      setMessage("Unable to delete student.");
    } finally {
      setDeleting(false);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Student List</h1>
          <p className="text-sm text-slate-500">
            Manage all student records here
          </p>
        </div>

        <Link
          to="/add-student"
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <Plus size={18} /> Add Student
        </Link>
      </div>

      {error && (
        <p className="mb-4 rounded-lg bg-red-50 p-3 text-red-600">{error}</p>
      )}

      {message && (
        <p className="mb-4 rounded-lg bg-green-50 p-3 text-green-700">
          {message}
        </p>
      )}

      <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="flex items-center gap-2 rounded-lg border bg-white px-3 py-2">
          <Search size={18} className="text-slate-400" />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search name or email..."
            className="w-full text-sm"
          />
        </div>

        <select
          value={gender}
          onChange={(e) => {
            setGender(e.target.value);
            setPage(1);
          }}
          className="rounded-lg border bg-white px-3 py-2 text-sm"
        >
          <option value="all">All Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>

        <select
          value={perPage}
          onChange={(e) => {
            setPerPage(Number(e.target.value));
            setPage(1);
          }}
          className="rounded-lg border bg-white px-3 py-2 text-sm"
        >
          <option value="5">5 per page</option>
          <option value="10">10 per page</option>
          <option value="20">20 per page</option>
          <option value="50">50 per page</option>
        </select>

        <p className="flex items-center rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700">
          {filteredStudents.length} students found
        </p>
      </div>

      <StudentTable
        students={currentStudents}
        onDelete={setSelectedStudent}
      />

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-500">
          Showing {filteredStudents.length === 0 ? 0 : (page - 1) * perPage + 1}
          {" - "}
          {Math.min(page * perPage, filteredStudents.length)} of{" "}
          {filteredStudents.length} students
        </p>

        <div className="flex items-center gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="rounded-lg border bg-white px-4 py-2 text-sm"
          >
            Previous
          </button>

          <span className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white">
            {page} / {Math.max(totalPages, 1)}
          </span>

          <button
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="rounded-lg border bg-white px-4 py-2 text-sm"
          >
            Next
          </button>
        </div>
      </div>

      <DeleteModal
        student={selectedStudent}
        onCancel={() => setSelectedStudent(null)}
        onConfirm={handleDelete}
        deleting={deleting}
      />
    </div>
  );
}

export default Students;