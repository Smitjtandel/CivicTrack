
import { useEffect, useState } from "react";
import axios from "axios";

import {
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  Search,
  MapPin,
  Eye,
  ClipboardList,
} from "lucide-react";

function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingIds, setUpdatingIds] = useState([]);
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  // Fetch all complaints
  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:5000/api/complaints/admin/all",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setComplaints(response.data.complaints || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load complaints. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, []);

  // Dashboard statistics
  const stats = [
    {
      title: "Total Complaints",
      value: complaints.length,
      icon: FileText,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Pending",
      value: complaints.filter((item) => item.status === "Pending").length,
      icon: AlertCircle,
      color: "bg-amber-100 text-amber-600",
    },
    {
      title: "In Progress",
      value: complaints.filter((item) => item.status === "In Progress").length,
      icon: Clock,
      color: "bg-indigo-100 text-indigo-600",
    },
    {
      title: "Resolved",
      value: complaints.filter((item) => item.status === "Resolved").length,
      icon: CheckCircle,
      color: "bg-green-100 text-green-600",
    },
  ];

  // Search and filter
  const filteredComplaints = complaints.filter((item) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      item.complaintId?.toLowerCase().includes(searchText) ||
      item.title?.toLowerCase().includes(searchText) ||
      item.location?.toLowerCase().includes(searchText) ||
      item.category?.toLowerCase().includes(searchText) ||
      item.reportedBy?.name?.toLowerCase().includes(searchText);

    const matchesFilter = filter === "All" || item.status === filter;

    return matchesSearch && matchesFilter;
  });

  // Update complaint status
  async function updateStatus(complaintId, newStatus) {
    try {
      setError("");
      setUpdatingIds((previous) => [...previous, complaintId]);

      const token = localStorage.getItem("token");

      const response = await axios.patch(
        `http://localhost:5000/api/complaints/admin/${encodeURIComponent(
          complaintId
        )}/status`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const updatedComplaint = response.data.complaint;

      setComplaints((previous) =>
        previous.map((item) =>
          item.complaintId === complaintId
            ? { ...item, status: updatedComplaint.status }
            : item
        )
      );

      setSelectedComplaint((previous) =>
        previous?.complaintId === complaintId
          ? { ...previous, status: updatedComplaint.status }
          : previous
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to update complaint status."
      );
    } finally {
      setUpdatingIds((previous) =>
        previous.filter((id) => id !== complaintId)
      );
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

  // Open complaint details modal
  function viewComplaint(item) {
    setSelectedComplaint(item);
  }

  function formatDate(date) {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
              <ClipboardList size={28} />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                Admin Dashboard
              </h1>

              <p className="mt-1 text-slate-500">
                Manage and monitor citizen complaints.
              </p>
            </div>
          </div>
        </div>

        {/* Statistics */}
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
                      {stat.value}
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

        {/* Complaint Management */}
        <div className="overflow-hidden rounded-xl bg-white shadow-sm">
          <div className="border-b border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-900">
              Complaint Management
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Review citizen complaints and update their status.
            </p>

            {/* Search and Filter */}
            <div className="mt-6 flex flex-col gap-4 md:flex-row">
              <div className="relative flex-1">
                <Search
                  size={19}
                  className="absolute left-3 top-3.5 text-slate-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search by complaint ID, issue or location..."
                  className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 outline-none focus:border-blue-500"
                />
              </div>

              <select
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="All">All Complaints</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
          </div>

          {/* Complaints Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left">
              <thead className="bg-slate-50 text-sm text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-semibold">Complaint ID</th>
                  <th className="px-6 py-4 font-semibold">Issue Details</th>
                  <th className="px-6 py-4 font-semibold">Citizen</th>
                  <th className="px-6 py-4 font-semibold">Location</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-6 py-10 text-center text-slate-500"
                    >
                      Loading complaints...
                    </td>
                  </tr>
                ) : (
                  <>
                    {filteredComplaints.map((item) => (
                      <tr
                        key={item._id}
                        className="hover:bg-slate-50"
                      >
                        <td className="px-6 py-5 font-semibold text-blue-600">
                          {item.complaintId}
                        </td>

                        <td className="px-6 py-5">
                          <p className="font-medium text-slate-800">
                            {item.title}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            {item.category}
                          </p>
                        </td>

                        <td className="px-6 py-5 text-sm text-slate-600">
                          {item.reportedBy?.name || "Unknown"}
                        </td>

                        <td className="px-6 py-5 text-sm text-slate-600">
                          <span className="inline-flex items-center gap-1">
                            <MapPin size={14} />
                            {item.location}
                          </span>
                        </td>

                        <td className="px-6 py-5 text-sm text-slate-600">
                          {formatDate(item.createdAt)}
                        </td>

                        <td className="px-6 py-5">
                          <span
                            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(
                              item.status
                            )}`}
                          >
                            {item.status}
                          </span>
                        </td>

                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => viewComplaint(item)}
                              title="View complaint details"
                              aria-label={`View complaint ${item.complaintId}`}
                              className="text-blue-600 hover:text-blue-800"
                            >
                              <Eye size={19} />
                            </button>

                            <select
                              value={item.status}
                              disabled={updatingIds.includes(item.complaintId)}
                              onChange={(event) =>
                                updateStatus(
                                  item.complaintId,
                                  event.target.value
                                )
                              }
                              aria-label={`Update status for ${item.complaintId}`}
                              className="rounded-md border border-slate-300 bg-white px-2 py-2 text-xs outline-none focus:border-blue-500 disabled:opacity-50"
                            >
                              <option value="Pending">Pending</option>
                              <option value="In Progress">In Progress</option>
                              <option value="Resolved">Resolved</option>
                            </select>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {filteredComplaints.length === 0 && (
                      <tr>
                        <td
                          colSpan="7"
                          className="px-6 py-10 text-center text-slate-500"
                        >
                          No complaints found.
                        </td>
                      </tr>
                    )}
                  </>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-100 px-6 py-4 text-sm text-slate-500">
            Showing {filteredComplaints.length} of {complaints.length} complaints
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mt-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Complaint Details Modal */}
        {selectedComplaint && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={() => setSelectedComplaint(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="complaint-modal-title"
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-5 flex items-center justify-between">
                <h2
                  id="complaint-modal-title"
                  className="text-xl font-bold text-slate-900"
                >
                  Complaint Details
                </h2>

                <button
                  type="button"
                  onClick={() => setSelectedComplaint(null)}
                  aria-label="Close complaint details"
                  className="rounded-lg px-3 py-1 text-2xl text-slate-500 hover:bg-slate-100"
                >
                  ×
                </button>
              </div>

              <p className="mb-2 text-sm text-slate-500">
                Complaint ID
              </p>

              <p className="mb-4 font-semibold text-blue-600">
                {selectedComplaint.complaintId}
              </p>

              <h3 className="mb-2 text-lg font-bold text-slate-800">
                {selectedComplaint.title}
              </h3>

              <p className="mb-5 whitespace-pre-wrap text-sm text-slate-600">
                {selectedComplaint.description}
              </p>

              <div className="mb-5 grid gap-4 rounded-lg bg-slate-50 p-4 sm:grid-cols-2">
                <p>
                  <strong>Category:</strong>{" "}
                  {selectedComplaint.category}
                </p>

                <p>
                  <strong>Location:</strong>{" "}
                  {selectedComplaint.location}
                </p>

                <p>
                  <strong>Citizen:</strong>{" "}
                  {selectedComplaint.reportedBy?.name || "Unknown"}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  <span
                    className={`rounded-full px-2 py-1 text-xs font-semibold ${getStatusStyle(
                      selectedComplaint.status
                    )}`}
                  >
                    {selectedComplaint.status}
                  </span>
                </p>

                <p className="sm:col-span-2">
                  <strong>Submitted Date:</strong>{" "}
                  {formatDate(selectedComplaint.createdAt)}
                </p>
              </div>

              {/* Uploaded Complaint Photo */}
              <div>
                <h3 className="mb-3 font-semibold text-slate-800">
                  Uploaded Complaint Photo
                </h3>

                {selectedComplaint.image ? (
                  <img
                    src={selectedComplaint.image}
                    alt={`Photo evidence for ${selectedComplaint.complaintId}`}
                    className="max-h-96 w-full rounded-xl border border-slate-200 bg-slate-50 object-contain"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-500">
                    No photo was uploaded for this complaint.
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelectedComplaint(null)}
                className="mt-6 w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* Information */}
        <div className="mt-8 rounded-xl border border-blue-100 bg-blue-50 p-6">
          <h3 className="font-bold text-blue-900">
            Administration Portal
          </h3>

          <p className="mt-2 text-sm text-blue-800">
            Review reported civic issues, monitor their progress and update
            complaint statuses to support timely resolution.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;



