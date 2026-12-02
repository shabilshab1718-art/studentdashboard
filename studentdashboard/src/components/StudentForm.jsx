import { useState } from "react";

function StudentForm({ initialData = {}, onSubmit, buttonText = "Add Student" }) {
  const [form, setForm] = useState({
    firstName: initialData.firstName || "",
    lastName: initialData.lastName || "",
    email: initialData.email || "",
    phone: initialData.phone || "",
    age: initialData.age || "",
    gender: initialData.gender || "",
    address: initialData.address?.address || "",
    city: initialData.address?.city || "",
    state: initialData.address?.state || "",
    image: initialData.image || "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Object.values(form).slice(0, 9).some((value) => !String(value).trim())) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (Number(form.age) < 1 || Number(form.age) > 120) {
      setError("Please enter a valid age.");
      return;
    }

    setError("");

    onSubmit({
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      age: Number(form.age),
      gender: form.gender,
      image: form.image,
      address: {
        address: form.address,
        city: form.city,
        state: form.state,
      },
    });
  };

  const fields = [
    ["firstName", "First Name", "text"],
    ["lastName", "Last Name", "text"],
    ["email", "Email", "email"],
    ["phone", "Phone Number", "tel"],
    ["age", "Age", "number"],
    ["address", "Address", "text"],
    ["city", "City", "text"],
    ["state", "State", "text"],
    ["image", "Profile Image URL (Optional)", "url"],
  ];

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border bg-white p-5 shadow-sm sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {fields.map(([name, label, type]) => (
          <div key={name}>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              {label}
              {name !== "image" && <span className="text-red-500"> *</span>}
            </label>

            <input
              type={type}
              name={name}
              value={form[name]}
              onChange={handleChange}
              required={name !== "image"}
              min={name === "age" ? 1 : undefined}
              max={name === "age" ? 120 : undefined}
              className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm focus:border-blue-500"
              placeholder={`Enter ${label.toLowerCase()}`}
            />
          </div>
        ))}

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Gender <span className="text-red-500">*</span>
          </label>

          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm"
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
      </div>

      {form.image && (
        <div className="mt-4">
          <p className="mb-2 text-sm font-medium">Profile preview</p>
          <img
            src={form.image}
            alt="Profile preview"
            className="h-20 w-20 rounded-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>
      )}

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="mt-7 flex justify-end">
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          {buttonText}
        </button>
      </div>
    </form>
  );
}

export default StudentForm;