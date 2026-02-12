import React from "react";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import BrowseProfiles from "../pages/BrowseProfiles.jsx";

jest.mock("../store/profileStore.js", () => ({
  __esModule: true,
  default: () => ({
    profiles: [],
    pagination: { page: 1, totalPages: 1 },
    filters: {},
    setFilters: jest.fn(),
    loadProfiles: jest.fn(),
    listLoading: false
  })
}));

jest.mock("../store/interestStore.js", () => ({
  __esModule: true,
  default: () => ({
    sendInterest: jest.fn()
  })
}));

test("renders browse profiles filters", () => {
  render(
    <BrowserRouter>
      <BrowseProfiles />
    </BrowserRouter>
  );

  expect(screen.getByText(/browse profiles/i)).toBeInTheDocument();
  expect(screen.getByText(/apply filters/i)).toBeInTheDocument();
});

