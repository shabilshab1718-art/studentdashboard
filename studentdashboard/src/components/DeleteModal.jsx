import { AlertTriangle, X } from "lucide-react";

function DeleteModal({ student, onCancel, onConfirm, deleting }) {
  if (!student) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <AlertTriangle size={35} className="text-red-500" />

          <button onClick={onCancel} aria-label="Close">
            <X />
          </button>
        </div>

        <h2 className="mt-4 text-xl font-bold">Delete Student?</h2>

        <p className="mt-2 text-sm text-slate-500">
          Are you sure you want to delete{" "}
          <strong>
            {student.firstName} {student.lastName}
          </strong>
          ?
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="rounded-lg border px-4 py-2"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            disabled={deleting}
            className="rounded-lg bg-red-600 px-4 py-2 text-white"
          >
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteModal;