import React from "react";

// Three-column course layout
// Center: Course Description
// Left: Courses list
// Right: Download Brochure

export default function AICourses() {
  const courses = [
    { id: 1, name: "AI in Industries" },
    { id: 2, name: "IOT//IIOT" },
    { id: 3, name: "Cloud and Edge Computing" },
    { id: 4, name: "Cyber Security and Digital Forensics" },
  ];

  return (
    
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <h2><strong >AI Driven Humanoid Robot</strong></h2>
        <header className="mb-6">
          <h1 className="text-3xl md:text-4xl font-bold">Courses</h1>
          <p className="text-gray-600">Browse the list, read the description, and grab the brochure.</p>
        </header>

        <div className="grid gap-6 md:grid-cols-12">
          {/* Left: Courses column */}
          <aside className="md:col-span-3 order-2 md:order-1">
            <div className="sticky top-6">
              <div className="bg-white rounded-2xl shadow p-4 md:p-5">
                <h2 className="text-xl font-semibold mb-4">All Courses</h2>
                <ul className="space-y-2">
                  {courses.map((c) => (
                    <li key={c.id}>
                      <a
                        href={`#course-${c.id}`}
                        className="block w-full rounded-xl border border-gray-200 hover:border-gray-300 hover:bg-gray-50 px-3 py-2"
                      >
                        {c.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          {/* Center: Course description */}
          <main className="md:col-span-6 order-1 md:order-2">
            <article className="bg-white rounded-2xl shadow p-5 md:p-7">
              <h2 className="text-2xl md:text-3xl font-bold mb-3">Course Description</h2>
              <p className="text-gray-700 mb-4">
                Welcome! This is the main course description area. Place your detailed content here—overview,
                learning outcomes, prerequisites, and syllabus highlights.
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                  <h3 className="font-semibold mb-2">What you'll learn</h3>
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    <li>Core concepts explained simply</li>
                    <li>Hands-on exercises</li>
                    <li>Real-world mini projects</li>
                    <li>Best practices & tips</li>
                  </ul>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                  <h3 className="font-semibold mb-2">Course details</h3>
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    <li>Duration: 6 weeks</li>
                    <li>Mode: Online / In-person</li>
                    <li>Level: Beginner to Intermediate</li>
                    <li>Language: English</li>
                  </ul>
                </div>
              </div>

              <section className="mt-6 space-y-4">
                {courses.map((c) => (
                  <div key={c.id} id={`course-${c.id}`} className="border border-gray-200 rounded-xl p-4">
                    <h4 className="font-semibold mb-1">{c.name}</h4>
                    <p className="text-gray-600">
                      Short description for {c.name}. Replace this with specific syllabus points and outcomes.
                    </p>
                  </div>
                ))}
              </section>
            </article>
          </main>

          {/* Right: Download brochure */}
          <aside className="md:col-span-3 order-3">
            <div className="sticky top-6">
              <div className="bg-white rounded-2xl shadow p-5">
                <h2 className="text-xl font-semibold mb-2">Download Brochure</h2>
                <p className="text-gray-600 mb-4">Get the full curriculum, fees, and schedule.</p>

                <a
                  href="/brochure.pdf" // replace with your actual PDF path
                  download
                  className="inline-flex items-center justify-center w-full rounded-xl px-4 py-3 font-semibold border border-gray-200 hover:bg-gray-50"
                >
                  Download PDF
                </a>

                <div className="mt-4 text-sm text-gray-500">
                  <p>Need a printed copy? Email us at <span className="font-medium text-gray-700">hello@example.com</span>.</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
