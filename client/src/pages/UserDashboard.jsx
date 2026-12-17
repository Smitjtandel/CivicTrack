
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  PlusCircle,
  ArrowRight,
  MapPin,
} from "lucide-react";

function UserDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchComplaints() {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:5000/api/complaints/my",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setComplaints(response.data.complaints);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load your complaints."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchComplaints();
  }, []);

  const stats = [
    {
      title: "Total Complaints",
      value: complaints.length,
      icon: FileText,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Pending",
      value: complaints.filter((c) => c.status === "Pending").length,
      icon: AlertCircle,
      color: "bg-amber-100 text-amber-600",
    },
    {
      title: "In Progress",
      value: complaints.filter((c) => c.status === "In Progress").length,
      icon: Clock,
      color: "bg-indigo-100 text-indigo-600",
    },
    {
      title: "Resolved",
      value: complaints.filter((c) => c.status === "Resolved").length,
      icon: CheckCircle,
      color: "bg-green-100 text-green-600",
    },
  ];

  function getStatusStyle(status) {
    if (status === "Resolved") {
      return "bg-green-100 text-green-700";
    }

    if (status === "In Progress") {
      return "bg-blue-100 text-blue-700";
    }

    return "bg-amber-100 text-amber-700";
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Citizen Dashboard
            </h1>
            <p className="mt-2 text-slate-500">
              Monitor your complaints and make your community better.
            </p>
          </div>

          <Link
            to="/report-complaint"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            <PlusCircle size={20} />
            Report New Issue
          </Link>
        </div>

        <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-xl bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {stat.title}
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-slate-900">
                      {loading ? "..." : stat.value}
                    </h2>
                  </div>

                  <div className={`rounded-xl p-3 ${stat.color}`}>
                    <Icon size={25} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="overflow-hidden rounded-xl bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-200 p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Recent Complaints
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Overview of your recently reported issues.
              </p>
            </div>

            <Link
              to="/track-complaint"
              className="inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-700"
            >
              Track Complaint
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-slate-50 text-sm text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-semibold">Complaint ID</th>
                  <th className="px-6 py-4 font-semibold">Issue</th>
                  <th className="px-6 py-4 font-semibold">Location</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-10 text-center text-slate-500">
                      Loading your complaints...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-10 text-center text-red-600">
                      {error}
                    </td>
                  </tr>
                ) : complaints.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-10 text-center text-slate-500">
                      No complaints submitted yet. Report your first issue!
                    </td>
                  </tr>
                ) : (
                  complaints.map((complaint) => (
                    <tr
                      key={complaint._id}
                      className="hover:bg-slate-50"
                    >
                      <td className="px-6 py-5 font-semibold text-blue-600">
                        {complaint.complaintId}
                      </td>

                      <td className="px-6 py-5">
                        <p className="font-medium text-slate-800">
                          {complaint.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {complaint.category}
                        </p>
                      </td>

                      <td className="px-6 py-5 text-sm text-slate-600">
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={14} />
                          {complaint.location}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-sm text-slate-600">
                        {new Date(complaint.createdAt).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </td>

                      <td className="px-6 py-5">
                        <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(complaint.status)}`}>
                          {complaint.status}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <Link
                          to={`/track-complaint?id=${complaint.complaintId}`}
                          className="font-semibold text-blue-600 hover:underline"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 rounded-xl border border-blue-100 bg-blue-50 p-6">
          <h3 className="font-bold text-blue-900">
            Your Voice Makes a Difference!
          </h3>
          <p className="mt-2 text-sm text-blue-800">
            Every complaint you report helps create cleaner, safer and better
            communities.
          </p>
        </div>

      </div>
    </div>
  );
}

export default UserDashboard;
