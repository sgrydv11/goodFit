import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Login from "../pages/Login.jsx";

jest.mock("../services/authService.js", () => ({
  loginRequest: jest.fn(() =>
    Promise.resolve({
      token: "test",
      user: { id: "1", name: "Test", email: "test@example.com", role: "user" }
    })
  )
}));

jest.mock("../store/authStore.js", () => {
  const actual = jest.requireActual("../store/authStore.js");
  return {
    __esModule: true,
    default: () => ({
      setAuth: jest.fn(),
      hydrate: jest.fn()
    })
  };
});

const renderWithRouter = (ui) =>
  render(
    <BrowserRouter>
      {ui}
    </BrowserRouter>
  );

test("renders login form and allows typing", () => {
  renderWithRouter(<Login />);
  const emailInput = screen.getByLabelText(/email/i);
  const passwordInput = screen.getByLabelText(/password/i);

  fireEvent.change(emailInput, { target: { value: "user@example.com" } });
  fireEvent.change(passwordInput, { target: { value: "Password123" } });

  expect(emailInput).toHaveValue("user@example.com");
  expect(passwordInput).toHaveValue("Password123");
});

