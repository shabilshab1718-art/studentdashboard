
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Users,
  UserRound,
  UserRoundCheck,
  UserPlus,
  GraduationCap,
  ArrowUpRight,
  ArrowRight,
  CloudSun,
  Droplets,
  Wind,
  MapPin,
  Plus,
  LoaderCircle,
  RefreshCw,
  BookOpen,
  ClipboardList,
  Settings,
  CalendarDays,
  TrendingUp,
} from "lucide-react";

import useStudents from "../hooks/useStudents";
import { getWeatherByCity } from "../service/weatherService";

function Dashboard() {
  const navigate = useNavigate();

  const {
    students = [],
    loading,
    error,
  } = useStudents();

  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [weatherError, setWeatherError] = useState("");

  // Weather API
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setWeatherLoading(true);
        setWeatherError("");

        const result = await getWeatherByCity("Kozhikode");
        setWeather(result);
      } catch (err) {
        setWeatherError(
          err.response?.data?.message || "Weather unavailable"
        );
      } finally {
        setWeatherLoading(false);
      }
    };

    fetchWeather();
  }, []);

  // Statistics from API
  const stats = useMemo(() => {
    const male = students.filter(
      (s) => s.gender?.toLowerCase() === "male"
    ).length;

    const female = students.filter(
      (s) => s.gender?.toLowerCase() === "female"
    ).length;

    const averageAge = students.length
      ? Math.round(
          students.reduce((sum, s) => sum + (Number(s.age) || 0), 0) /
          students.length
        )
      : 0;

    return {
      total: students.length,
      male,
      female,
      averageAge,
      recent: Math.min(students.length, 5),
    };
  }, [students]);

  // Dynamic age distribution
  const ageGroups = useMemo(() => {
    const groups = [
      { label: "Under 18", min: 0, max: 17 },
      { label: "18–21", min: 18, max: 21 },
      { label: "22–25", min: 22, max: 25 },
      { label: "26+", min: 26, max: Infinity },
    ];

    return groups.map((group) => ({
      ...group,
      count: students.filter(
        (s) => Number(s.age) >= group.min && Number(s.age) <= group.max
      ).length,
    }));
  }, [students]);

  const maxAgeCount = Math.max(
    ...ageGroups.map((g) => g.count),
    1
  );

  const statCards = [
    {
      title: "Total Students",
      value: stats.total.toLocaleString(),
      subtitle: "Total registered students",
      icon: Users,
      color: "blue",
    },
    {
      title: "Male Students",
      value: stats.male,
      subtitle: "Male student records",
      icon: UserRound,
      color: "green",
    },
    {
      title: "Female Students",
      value: stats.female,
      subtitle: "Female student records",
      icon: UserRoundCheck,
      color: "purple",
    },
    {
      title: "Average Age",
      value: stats.averageAge,
      subtitle: "Average student age",
      icon: GraduationCap,
      color: "orange",
    },
    {
      title: "Recent Students",
      value: stats.recent,
      subtitle: "Latest five records",
      icon: UserPlus,
      color: "pink",
    },
  ];

  const styles = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    purple: "bg-purple-50 text-purple-600",
    orange: "bg-orange-50 text-orange-600",
    pink: "bg-pink-50 text-pink-600",
  };

  const recentStudents = students.slice(0, 5);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <LoaderCircle className="mx-auto animate-spin text-blue-600" size={38} />
          <p className="mt-3 text-sm text-slate-500">
            Loading student dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-600">
        Unable to load students: {String(error)}
      </div>
    );
  }

  return (
    <div className="min-h-screen space-y-5 bg-[#f7f8fc] p-4 sm:p-6">

      {/* Dashboard heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#14213d]">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Welcome back, Admin! 👋
          </p>
        </div>

        <button
          onClick={() => navigate("/add-student")}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Add New Student
        </button>
      </div>

      {/* Five statistic cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-lg p-3 ${styles[card.color]}`}>
                  <Icon size={21} />
                </div>

                <TrendingUp size={17} className="text-green-500" />
              </div>

              <p className="mt-4 text-sm text-slate-500">
                {card.title}
              </p>

              <h2 className="mt-1 text-2xl font-bold text-[#14213d]">
                {card.value}
              </h2>

              <p className="mt-2 text-xs text-slate-400">
                {card.subtitle}
              </p>
            </div>
          );
        })}
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* Student age chart */}
        <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-bold text-[#14213d]">
                Student Overview
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Student distribution by age group
              </p>
            </div>

            <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600">
              API Statistics
            </span>
          </div>

          <div className="mt-8 flex h-48 items-end justify-around gap-3 border-b border-slate-200 px-2">
            {ageGroups.map((group) => (
              <div
                key={group.label}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <span className="text-xs font-bold text-slate-600">
                  {group.count}
                </span>

                <div
                  className="w-full max-w-16 rounded-t-lg bg-blue-500 transition-all duration-700 hover:bg-blue-700"
                  style={{
                    height: `${Math.max(
                      (group.count / maxAgeCount) * 75,
                      3
                    )}%`,
                  }}
                />

                <span className="pb-2 text-center text-xs text-slate-500">
                  {group.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between text-xs text-slate-400">
            <span>Age distribution</span>
            <span>{stats.total} student records</span>
          </div>
        </div>

        {/* Recent students */}
        <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-[#14213d]">
                Recent Students
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Latest student records
              </p>
            </div>

            <Link
              to="/students"
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="mt-5 space-y-4">
            {recentStudents.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-400">
                No students available
              </p>
            ) : (
              recentStudents.map((student) => (
                <div
                  key={student.id}
                  className="flex items-center gap-3"
                >
                  <img
                    src={student.image}
                    alt={student.firstName}
                    className="h-10 w-10 rounded-full border border-slate-100 object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-semibold text-slate-700">
                      {student.firstName} {student.lastName}
                    </h3>
                    <p className="truncate text-xs text-slate-400">
                      {student.email}
                    </p>
                  </div>

                  <button
                    onClick={() => navigate(`/students/${student.id}`)}
                    className="rounded-md bg-blue-50 p-2 text-blue-600 hover:bg-blue-600 hover:text-white"
                    title="View details"
                  >
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Bottom content */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">

        {/* Quick actions */}
        <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm lg:col-span-2">
          <h2 className="font-bold text-[#14213d]">
            Quick Actions
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Frequently used student management tools
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              {
                name: "Add Student",
                icon: UserPlus,
                color: "blue",
                path: "/add-student",
              },
              {
                name: "Students",
                icon: Users,
                color: "green",
                path: "/students",
              },
              {
                name: "Weather",
                icon: CloudSun,
                color: "purple",
                path: "/weather",
              },
              {
                name: "Settings",
                icon: Settings,
                color: "orange",
                path: "/settings",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className="flex flex-col items-center justify-center rounded-xl border border-slate-100 p-4 transition hover:border-blue-200 hover:bg-blue-50"
                >
                  <div className={`rounded-xl p-4 ${styles[item.color]}`}>
                    <Icon size={24} />
                  </div>

                  <span className="mt-3 text-center text-xs font-semibold text-slate-600">
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Weather */}
        <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-[#14213d]">
                Weather
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Live weather information
              </p>
            </div>

            <CloudSun size={25} className="text-blue-500" />
          </div>

          {weatherLoading ? (
            <div className="flex h-36 items-center justify-center">
              <LoaderCircle className="animate-spin text-blue-600" />
            </div>
          ) : weather ? (
            <>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <MapPin size={13} />
                    {weather.name}, {weather.sys?.country}
                  </div>

                  <h3 className="mt-2 text-4xl font-bold text-[#14213d]">
                    {Math.round(weather.main.temp)}°C
                  </h3>

                  <p className="mt-1 text-sm capitalize text-slate-500">
                    {weather.weather?.[0]?.description}
                  </p>
                </div>

                <img
                  src={`https://openweathermap.org/img/wn/${weather.weather?.[0]?.icon}@2x.png`}
                  alt="Weather"
                  className="h-20 w-20"
                />
              </div>

              <div className="mt-4 flex justify-between border-t border-slate-100 pt-4">
                <div>
                  <div className="flex items-center gap-1 text-xs text-slate-400">
                    <Droplets size={14} />
                    Humidity
                  </div>
                  <p className="mt-1 font-bold text-slate-700">
                    {weather.main.humidity}%
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-1 text-xs text-slate-400">
                    <Wind size={14} />
                    Wind
                  </div>
                  <p className="mt-1 font-bold text-slate-700">
                    {weather.wind.speed} m/s
                  </p>
                </div>
              </div>
            </>
          ) : (
            <div className="py-8 text-center">
              <p className="text-sm text-red-500">{weatherError}</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-3 inline-flex items-center gap-2 text-sm text-blue-600"
              >
                <RefreshCw size={14} /> Retry
              </button>
            </div>
          )}

          <Link
            to="/weather"
            className="mt-4 block rounded-lg bg-blue-600 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            View Weather
          </Link>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-slate-200 pt-4 text-center text-xs text-slate-400">
        © 2026 StudentHub | Student Management System
      </div>
    </div>
  );
}

export default Dashboard;
