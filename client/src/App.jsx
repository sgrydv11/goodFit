import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import AppRoutes from "./routes/AppRoutes.jsx";
import Navbar from "./components/Navbar.jsx";
import useAuthStore from "./store/authStore.js";

const App = () => {
  const hydrate = useAuthStore((s) => s.hydrate);
  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-slate-100">
      <Helmet>
        <title>ShreeMatch - Premium Matrimonial</title>
        <meta
          name="description"
          content="ShreeMatch is a premium matrimonial platform for serious relationships, inspired by leading Indian matrimonial sites."
        />
      </Helmet>
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-6">
        <AppRoutes />
      </main>
      <footer className="border-t border-slate-200 bg-white">
        <div className="container mx-auto px-4 py-4 text-xs text-slate-500 flex justify-between">
          <span>© {new Date().getFullYear()} ShreeMatch. All rights reserved.</span>
          <span>Built with React, Tailwind &amp; Express</span>
        </div>
      </footer>
    </div>
  );
};

export default App;

