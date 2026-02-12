import React from "react";
import { Helmet } from "react-helmet-async";

const About = () => {
  return (
    <>
      <Helmet>
        <title>About - ShreeMatch</title>
      </Helmet>
      <div className="max-w-3xl mx-auto card p-6 text-sm space-y-3">
        <h1 className="text-xl font-semibold text-slate-900 mb-2">About ShreeMatch</h1>
        <p className="text-slate-600">
          ShreeMatch is a demo matrimonial platform inspired by premium Indian matrimonial
          experiences like EternalStrings and Sangam. It showcases a modern full-stack architecture
          built with React, Tailwind CSS, Express, and MongoDB.
        </p>
        <p className="text-slate-600">
          The product focuses on serious matchmaking for professionals and families who value
          transparency, verified profiles, and respectful communication. Admins can review and
          approve profiles, while users can create rich profiles, browse matches, and express
          interest in compatible partners.
        </p>
        <p className="text-slate-600">
          This implementation demonstrates production-ready concerns like role-based access, input
          validation, JWT authentication, server-side pagination, and a responsive, mobile-friendly
          UI.
        </p>
      </div>
    </>
  );
};

export default About;

