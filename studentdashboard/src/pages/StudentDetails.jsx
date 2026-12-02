import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { ArrowLeft, Pencil, Mail, Phone, MapPin, GraduationCap } from "lucide-react";
import useStudents from "../hooks/useStudents";
import { getStudentById } from "../service/studentService";
import Loader from "../components/Loader";

function StudentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { students } = useStudents();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchDetails = async () => {
      try {
        setLoading(true);
        const data = await getStudentById(id);
        if (active) setStudent(data);
      } catch {
        if (active) setError("Unable to load student details.");
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchDetails();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) return <Loader />;

  if (!student) {
    return <p className="text-red-600">{error || "Student not found."}</p>;
  }

  const address = student.address || {};

  return (
    <div>
      <Link
        to="/students"
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600"
      >
        <ArrowLeft size={18} /> Back to Students
      </Link>

      <h1 className="mb-6 text-2xl font-bold text-slate-900">
        Student Details
      </h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="rounded-xl border bg-white p-7 text-center shadow-sm">
          <img
            src={student.image}
            alt={student.firstName}
            className="mx-auto h-36 w-36 rounded-full border-4 border-blue-100 object-cover"
          />

          <h2 className="mt-4 text-xl font-bold">
            {student.firstName} {student.lastName}
          </h2>

          <span className="mt-2 inline-block rounded-full bg-blue-100 px-4 py-1 text-sm capitalize text-blue-700">
            {student.gender}
          </span>

          <button
            onClick={() => navigate(`/edit-student/${student.id}`)}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-white"
          >
            <Pencil size={17} /> Edit Profile
          </button>
        </section>

        <section className="rounded-xl border bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="mb-5 text-lg font-bold">Personal Information</h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Detail icon={Mail} label="Email" value={student.email} />
            <Detail icon={Phone} label="Phone" value={student.phone} />
            <Detail label="Age" value={student.age} />
            <Detail label="Date of Birth" value={student.birthDate || "Not available"} />
            <Detail label="Blood Group" value={student.bloodGroup || "Not available"} />
            <Detail label="University" value={student.university || "Not available"} />
            <Detail label="Company" value={student.company?.name || "Not available"} />
            <Detail
              icon={MapPin}
              label="Address"
              value={`${address.address || ""}, ${address.city || ""}, ${address.state || ""}`}
            />
            <Detail
              icon={GraduationCap}
              label="Department"
              value={student.company?.department || "Not available"}
            />
          </div>
        </section>
      </div>
    </div>
  );
}

function Detail({ icon: Icon, label, value }) {
  return (
    <div className="flex gap-3">
      {Icon && <Icon size={19} className="mt-1 text-blue-600" />}
      <div className="min-w-0">
        <p className="text-xs text-slate-500">{label}</p>
        <p className="break-words font-semibold text-slate-800">{value}</p>
      </div>
    </div>
  );
}

export default StudentDetails;