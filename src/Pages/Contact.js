import React from "react";

export default function Contact() {
  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">
            Get in Touch
          </h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            We're here to help you
            Reach out to us with any questions or feedback.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Company Details
            </h3>

            <ul className="space-y-3 text-gray-700 text-sm">
              <li className="flex gap-3">
                <span className="text-purple-500">📍</span>
                115/33, Gobichettipalayam,
                Erode – 638476,
                Tamil Nadu, India
               </li>
              <li className="flex gap-3">
                <span className="text-purple-500">📞</span>
                +91 94454 54943              
                </li>
              <li className="flex gap-3">
                <span className="text-purple-500">✉️</span>
                info@heritowellness.com
              </li>
            </ul>

            <div className="mt-6 h-48 rounded-lg bg-gray-200 flex items-center justify-center text-gray-500 text-sm">
              Map Preview
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Send Us a Message
            </h3>

            <form className="space-y-4">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First Name"
                  className="w-full rounded-md border border-gray-400 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="w-full rounded-md border border-gray-400 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <input
                type="email"
                placeholder="Email"
                className="w-full rounded-md border border-gray-400 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full rounded-md border border-gray-400 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />

              <textarea
                rows="4"
                placeholder="Type your message here..."
                className="w-full rounded-md border border-gray-400 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-500 to-blue-600 hover:bg-purple-400 text-white font-semibold py-2 rounded-md transition"
              >
                Send Message
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}