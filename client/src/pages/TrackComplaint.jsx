
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import {
  Search,
  ClipboardList,
  Clock,
  CheckCircle,
  AlertCircle,
  Image as ImageIcon,
} from "lucide-react";

function TrackComplaint() {
  const [searchParams] = useSearchParams();

  const [complaintId, setComplaintId] = useState(
    searchParams.get("id") || ""
  );
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch(event) {
    event.preventDefault();

    if (!complaintId.trim()) return;

    setLoading(true);
    setError("");
    setComplaint(null);

    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        `http://localhost:5000/api/complaints/${encodeURIComponent(complaintId.trim())}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setComplaint(response.data.complaint);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to find your complaint."
      );
    } finally {
      setLoading(false);
    }
  }

  function getStatusStyle(status) {
    if (status === "Resolved") {
      return "bg-green-100 text-green-700";
    }

    if (status === "In Progress") {
      return "bg-blue-100 text-blue-700";
    }

    return "bg-amber-100 text-amber-700";
  }

  const inProgress = ["In Progress", "Resolved"].includes(complaint?.status);
  const resolved = complaint?.status === "Resolved";

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-3xl">

        <div className="mb-10 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-600">
            <ClipboardList size={32} />
          </div>

          <h1 className="text-3xl font-bold text-slate-900">
            Track Your Complaint
          </h1>

          <p className="mt-3 text-slate-500">
            Enter your complaint ID to check its current status.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-8">

          <form onSubmit={handleSearch}>
            <label className="mb-2 block font-semibold text-slate-700">
              Complaint ID
            </label>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={complaintId}
                onChange={(event) => setComplaintId(event.target.value)}
                placeholder="Example: CT-1001"
                required
                className="min-w-0 flex-1 rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
              >
                <Search size={18} />
                {loading ? "Searching..." : "Track"}
              </button>
            </div>
          </form>

          {error && (
            <p className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {complaint && (
            <div className="mt-8 border-t border-slate-200 pt-6">

              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-slate-500">
                    Complaint Reference
                  </p>
                  <h2 className="text-xl font-bold text-slate-900">
                    {complaint.complaintId}
                  </h2>
                </div>

                <span className={`rounded-full px-4 py-2 text-sm font-semibold ${getStatusStyle(complaint.status)}`}>
                  {complaint.status}
                </span>
              </div>

              <h3 className="mb-2 text-lg font-bold text-slate-800">
                {complaint.title}
              </h3>

              <p className="mb-5 text-sm text-slate-600">
                {complaint.description}
              </p>

              {complaint.image && (
                <div className="mb-6">
                  <div className="mb-3 flex items-center gap-2 font-semibold text-slate-800">
                    <ImageIcon size={20} className="text-blue-600" />
                    Complaint Photo
                  </div>

                  <img
                    src={complaint.image}
                    alt="Uploaded complaint"
                    className="max-h-96 w-full rounded-xl border border-slate-200 object-contain"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              )}

              <div className="grid gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-slate-500">Category</p>
                  <p className="font-medium text-slate-800">
                    {complaint.category}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">Location</p>
                  <p className="font-medium text-slate-800">
                    {complaint.location}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">Submitted Date</p>
                  <p className="font-medium text-slate-800">
                    {new Date(complaint.createdAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="mb-5 font-bold text-slate-800">
                  Complaint Progress
                </h3>

                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="mt-1 text-green-600" />
                    <div>
                      <p className="font-semibold text-slate-800">
                        Complaint Submitted
                      </p>
                      <p className="text-sm text-slate-500">
                        Your complaint has been received.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    {inProgress ? (
                      <CheckCircle className="mt-1 text-green-600" />
                    ) : (
                      <Clock className="mt-1 text-slate-400" />
                    )}
                    <div>
                      <p className={`font-semibold ${inProgress ? "text-slate-800" : "text-slate-400"}`}>
                        In Progress
                      </p>
                      <p className="text-sm text-slate-500">
                        {inProgress
                          ? "The complaint is being addressed."
                          : "Awaiting action from the concerned department."}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    {resolved ? (
                      <CheckCircle className="mt-1 text-green-600" />
                    ) : (
                      <AlertCircle className="mt-1 text-slate-400" />
                    )}
                    <div>
                      <p className={`font-semibold ${resolved ? "text-green-700" : "text-slate-400"}`}>
                        Resolved
                      </p>
                      <p className="text-sm text-slate-500">
                        {resolved
                          ? "Your complaint has been resolved."
                          : "Awaiting resolution."}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default TrackComplaint;


