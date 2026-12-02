import { BrowserRouter, Routes, Route } from "react-router-dom";

import { StudentsProvider } from "./hooks/StudentsContext";
import DashboardLayout from "./layouts/DashboardLayout";

import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import AddStudent from "./pages/AddStudent";
import EditStudent from "./pages/EditStudent";
import StudentDetails from "./pages/StudentDetails";
import Weather from "./pages/ Weather";

function App() {
  return (
    <BrowserRouter>
      <StudentsProvider>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/students" element={<Students />} />
            <Route path="/add-student" element={<AddStudent />} />
            <Route path="/edit-student/:id" element={<EditStudent />} />
            <Route path="/students/:id" element={<StudentDetails />} />
            <Route path="/weather" element={<Weather />} />

            <Route
              path="/settings"
              element={
                <div className="rounded-xl bg-white p-8 shadow-sm">
                  <h1 className="text-2xl font-bold">Settings</h1>
                  <p className="mt-2 text-slate-500">
                    StudentHub application settings.
                  </p>
                </div>
              }
            />

            <Route
              path="*"
              element={
                <div className="rounded-xl bg-white p-8">
                  <h1 className="text-2xl font-bold">404 - Page Not Found</h1>
                </div>
              }
            />
          </Route>
        </Routes>
      </StudentsProvider>
    </BrowserRouter>
  );
}

export default App;