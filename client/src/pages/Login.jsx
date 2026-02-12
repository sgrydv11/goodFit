import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation, useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { loginRequest } from "../services/authService.js";
import useAuthStore from "../store/authStore.js";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setAuth, hydrate } = useAuthStore();

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    hydrate();
  }, [hydrate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await loginRequest(form);
      setAuth(data.token, data.user);
      toast.success("Logged in successfully");
      const redirectTo = location.state?.from?.pathname || "/dashboard";
      navigate(redirectTo, { replace: true });
    } catch (err) {
      toast.error(err?.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Login - ShreeMatch</title>
      </Helmet>
      <div className="max-w-md mx-auto card p-6 text-sm space-y-4">
        <h1 className="text-xl font-semibold text-slate-900 mb-1">Login</h1>
        <p className="text-xs text-slate-500 mb-3">
          Use the seeded demo accounts: <br />
          <span className="font-mono">
            admin@example.com / Admin1234 (admin) <br />
            user@example.com / User1234 (user)
          </span>
        </p>
        <form className="space-y-3" onSubmit={handleSubmit} data-testid="login-form">
          <div>
            <label className="label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="input"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="label" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className="input"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        <p className="text-xs text-slate-500">
          New to ShreeMatch?{" "}
          <Link to="/register" className="text-primary-600">
            Create an account
          </Link>
        </p>
      </div>
    </>
  );
};

export default Login;

