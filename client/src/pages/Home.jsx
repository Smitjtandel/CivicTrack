import { Link } from "react-router-dom";

import {
  Construction,
  Trash2,
  Lightbulb,
  Droplets,
  ArrowRight,
  MapPin,
} from "lucide-react";

const categories = [
  {
    name: "Road & Potholes",
    description: "Report damaged roads and potholes.",
    icon: Construction,
  },
  {
    name: "Garbage & Waste",
    description: "Report overflowing bins and waste.",
    icon: Trash2,
  },
  {
    name: "Streetlights",
    description: "Report broken or non-working lights.",
    icon: Lightbulb,
  },
  {
    name: "Water Issues",
    description: "Report water leakage and supply issues.",
    icon: Droplets,
  },
];

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-blue-50 px-6 py-24 text-center">
        <div className="mx-auto max-w-3xl">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-blue-700 shadow-sm">
            <MapPin size={16} />
            Making communities better
          </span>

          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">
            Your City, Your Voice,
            <span className="text-blue-600"> Your Impact.</span>
          </h1>

          <p className="mb-8 text-lg text-slate-600">
            Report civic issues, track complaints, and work together
            to create cleaner, safer and better communities.
          </p>

          <Link
  to="/report-complaint"
  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700"
>
  Report an Issue
  <ArrowRight size={20} />
</Link>

        </div>
      </section>

      {/* Issue Categories */}
      <section id="issues" className="px-8 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <h2 className="mb-3 text-3xl font-bold">
              What would you like to report?
            </h2>
            <p className="text-slate-600">
              Choose a category to identify the civic issue.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <div
                  key={category.name}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-5 inline-flex rounded-lg bg-blue-50 p-3 text-blue-600">
                    <Icon size={28} />
                  </div>

                  <h3 className="mb-2 text-lg font-semibold">
                    {category.name}
                  </h3>

                  <p className="text-sm text-slate-600">
                    {category.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-white px-8 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="mb-4 text-3xl font-bold">
            How CivicTrack Works
          </h2>

          <p className="text-slate-600">
            Three simple steps towards a better community.
          </p>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            <div>
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                1
              </div>
              <h3 className="mb-2 font-semibold">Report an Issue</h3>
              <p className="text-sm text-slate-600">
                Submit a complaint with details and location.
              </p>
            </div>

            <div>
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                2
              </div>
              <h3 className="mb-2 font-semibold">Get Updates</h3>
              <p className="text-sm text-slate-600">
                Follow the progress of your complaint.
              </p>
            </div>

            <div>
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                3
              </div>
              <h3 className="mb-2 font-semibold">See the Change</h3>
              <p className="text-sm text-slate-600">
                Stay informed as civic issues get resolved.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
