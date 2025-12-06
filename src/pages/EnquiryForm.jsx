import React, { useState } from "react";

export default function EnquiryForm({ onBack }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!fullName || !email || !phone || !message) {
      alert("Please fill all fields");
      return;
    }

    const list = JSON.parse(localStorage.getItem("schoolEnquiries") || "[]");

    list.push({
      id: Date.now(),
      fullName,
      email,
      phone,
      message,
      createdAt: new Date().toISOString(),
    });

    localStorage.setItem("schoolEnquiries", JSON.stringify(list));

    alert("Enquiry submitted successfully!");

    setFullName("");
    setEmail("");
    setPhone("");
    setMessage("");

    onBack(); // go back to role page
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md p-6 space-y-4 rounded-2xl bg-slate-900 border border-slate-700"
      >
        <h2 className="text-xl font-semibold text-white text-center">
          Enquiry Form
        </h2>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full bg-slate-800 rounded-lg p-2 text-sm text-white"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full bg-slate-800 rounded-lg p-2 text-sm text-white"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Phone Number"
          className="w-full bg-slate-800 rounded-lg p-2 text-sm text-white"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <textarea
          placeholder="Enter your message"
          rows={3}
          className="w-full bg-slate-800 rounded-lg p-2 text-sm text-white"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-sky-600 py-2 rounded-lg text-white font-medium"
        >
          Submit Enquiry
        </button>

        <button
          type="button"
          onClick={onBack}
          className="w-full bg-slate-700 py-2 rounded-lg text-slate-300 mt-2"
        >
          Back
        </button>
      </form>
    </div>
  );
}
