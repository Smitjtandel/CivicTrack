
import { useState } from "react";
import axios from "axios";
import { MapPin, Upload, Send } from "lucide-react";

function ReportComplaint() {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    location: "",
  });

  const [photo, setPhoto] = useState(null);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handlePhotoChange(event) {
    const selectedFile = event.target.files[0];

    if (!selectedFile) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(selectedFile.type)) {
      setMessage("Please select a JPG, PNG or WEBP image.");
      setPhoto(null);
      event.target.value = "";
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setMessage("Image size must be less than 5 MB.");
      setPhoto(null);
      event.target.value = "";
      return;
    }

    setMessage("");
    setPhoto(selectedFile);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setMessage("");
    setSuccess(false);

    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please log in before submitting a complaint.");
      return;
    }

    const data = new FormData();

    data.append("title", formData.title);
    data.append("category", formData.category);
    data.append("description", formData.description);
    data.append("location", formData.location);

    if (photo) {
      data.append("image", photo);
    }

    setIsLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/complaints",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuccess(true);
      setMessage(
        `Complaint submitted successfully! Your Complaint ID is ${response.data.complaint.complaintId}`
      );

      setFormData({
        title: "",
        category: "",
        description: "",
        location: "",
      });

      setPhoto(null);
      event.target.reset();

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to submit complaint. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-3xl">

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            Report a Civic Issue
          </h1>

          <p className="mt-3 text-slate-500">
            Help improve your community by reporting a public issue.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-10">

          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Complaint Title
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Example: Large pothole near main road"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Issue Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="">Select a category</option>
                <option value="Roads and Potholes">Roads and Potholes</option>
                <option value="Garbage and Waste">Garbage and Waste</option>
                <option value="Streetlights">Streetlights</option>
                <option value="Water Issues">Water Issues</option>
                <option value="Drainage">Drainage</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="5"
                placeholder="Describe the issue and how it affects the area..."
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Location
              </label>

              <div className="relative">
                <MapPin
                  size={20}
                  className="absolute left-3 top-3.5 text-slate-400"
                />

                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Enter area, street or landmark"
                  required
                  className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Upload Photo (Optional)
              </label>

              <label className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-slate-300 p-8 text-center transition hover:border-blue-500">
                <Upload size={30} className="mb-3 text-blue-600" />

                <span className="font-medium text-slate-700">
                  Click to upload an image
                </span>

                <span className="mt-1 text-sm text-slate-400">
                  PNG, JPG or WEBP (Maximum 5 MB)
                </span>

                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </label>

              {photo && (
                <p className="mt-2 text-sm text-green-700">
                  Selected: {photo.name}
                </p>
              )}
            </div>

            {message && (
              <div
                className={`rounded-lg p-3 text-sm ${
                  success
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={18} />
              {isLoading ? "Submitting..." : "Submit Complaint"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

export default ReportComplaint;

