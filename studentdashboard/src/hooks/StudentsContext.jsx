import { createContext, useEffect, useState } from "react";
import {
  getStudents,
  addStudent as addStudentAPI,
  updateStudent as updateStudentAPI,
  deleteStudent as deleteStudentAPI,
} from "../service/studentService";

export const StudentsContext = createContext();

export function StudentsProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError("Unable to load students. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const addStudent = async (data) => {
    const result = await addStudentAPI(data);
    setStudents((prev) => [result, ...prev]);
    return result;
  };

  const updateStudent = async (id, data) => {
    const result = await updateStudentAPI(id, data);

    setStudents((prev) =>
      prev.map((student) =>
        student.id === Number(id)
          ? { ...student, ...data, ...result }
          : student
      )
    );

    return result;
  };

  const deleteStudent = async (id) => {
    await deleteStudentAPI(id);
    setStudents((prev) =>
      prev.filter((student) => student.id !== Number(id))
    );
  };

  return (
    <StudentsContext.Provider
      value={{
        students,
        loading,
        error,
        fetchStudents,
        addStudent,
        updateStudent,
        deleteStudent,
      }}
    >
      {children}
    </StudentsContext.Provider>
  );
}