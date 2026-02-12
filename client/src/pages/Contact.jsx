import React from "react";
import { Helmet } from "react-helmet-async";

const Contact = () => {
  return (
    <>
      <Helmet>
        <title>Contact - ShreeMatch</title>
      </Helmet>
      <div className="max-w-2xl mx-auto card p-6 text-sm space-y-4">
        <h1 className="text-xl font-semibold text-slate-900 mb-2">Contact Us</h1>
        <p className="text-slate-600">
          This is a demo project. For real deployments, you would configure support email, phone
          numbers, and WhatsApp support channels here.
        </p>
        <form className="space-y-3">
          <div>
            <label className="label">Name</label>
            <input className="input" placeholder="Your name" />
          </div>
          <div>
            <label className="label">Email</label>
            <input type="email" className="input" placeholder="you@example.com" />
          </div>
          <div>
            <label className="label">Message</label>
            <textarea className="input h-24" placeholder="How can we help you?" />
          </div>
          <button type="button" className="btn-primary">
            Submit (demo)
          </button>
        </form>
      </div>
    </>
  );
};

export default Contact;

