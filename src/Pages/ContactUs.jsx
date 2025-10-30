import React, { useState } from "react";
import { Input, Button } from "../components";

const Contact = () => {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setResult("");
    setError("");

    const formData = new FormData(event.target);
    formData.append("access_key", "f0831ba6-8898-40e2-a6d2-e34124e9c4d9");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Failed to submit.");
      } else {
        setResult("✅ Form Submitted Successfully");
        event.target.reset();
      }
    } catch (err) {
      setError("❌ Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-white py-12 px-4 min-h-screen flex justify-center items-center">
      <div className="w-full max-w-2xl bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-blue-600 mb-2">
          Submit a Ticket
        </h2>
        <p className="text-gray-600 mb-6">
          Having trouble or need assistance? Submit a support ticket and our
          team will respond within 24 hours.
        </p>

        <div className="mb-6 text-gray-700 bg-blue-50 p-4 rounded-md border border-blue-200">
          <p className="font-semibold">📧 Support Email:</p>
          <a
            href="mailto:hosurVijayendra@gmail.com"
            className="text-blue-500 underline"
          >
            shirisha.0802@gmail.com
          </a>
        </div>

        <form onSubmit={onSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              name="name"
              type="text"
              placeholder="Enter your full name"
              required
              className="w-full px-4 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              required
              className="w-full px-4 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Phone Number
            </label>
            <input
              name="phone"
              type="tel"
              placeholder="Enter your phone number"
              required
              className="w-full px-4 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Issue Type
            </label>
            <select
              name="issue"
              required
              className="w-full px-4 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Select issue type</option>
              <option value="Technical">Technical Issue</option>
              <option value="Account">Account Related</option>
              <option value="Feedback">Feedback / Suggestion</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Describe Your Issue
            </label>
            <textarea
              name="message"
              rows="5"
              placeholder="Provide detailed information about your issue..."
              required
              className="w-full px-4 py-2 border rounded-md shadow-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            {loading ? "Submitting Ticket..." : "Submit Ticket"}
          </Button>

          {result && <p className="text-green-600 font-medium">{result}</p>}
          {error && <p className="text-red-500 font-medium">{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default Contact;
