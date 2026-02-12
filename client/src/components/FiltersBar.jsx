import React from "react";

const FiltersBar = ({ filters, onChange, onApply }) => {
  const handleInput = (e) => {
    const { name, value } = e.target;
    onChange({ ...filters, [name]: value });
  };

  return (
    <div className="card p-4 mb-4 flex flex-col gap-3 text-sm">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div>
          <label className="label">Min Age</label>
          <input
            className="input"
            type="number"
            name="minAge"
            value={filters.minAge || ""}
            onChange={handleInput}
            placeholder="18"
          />
        </div>
        <div>
          <label className="label">Max Age</label>
          <input
            className="input"
            type="number"
            name="maxAge"
            value={filters.maxAge || ""}
            onChange={handleInput}
            placeholder="40"
          />
        </div>
        <div>
          <label className="label">Religion</label>
          <input
            className="input"
            type="text"
            name="religion"
            value={filters.religion || ""}
            onChange={handleInput}
            placeholder="Hindu"
          />
        </div>
        <div>
          <label className="label">City</label>
          <input
            className="input"
            type="text"
            name="city"
            value={filters.city || ""}
            onChange={handleInput}
            placeholder="Delhi"
          />
        </div>
        <div>
          <label className="label">Gender</label>
          <select
            className="input"
            name="gender"
            value={filters.gender || ""}
            onChange={handleInput}
          >
            <option value="">Any</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
      </div>
      <div className="flex items-center justify-between mt-1">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span>Sort by:</span>
          <select
            className="input !w-auto text-xs py-1"
            name="sortBy"
            value={filters.sortBy || "age"}
            onChange={handleInput}
          >
            <option value="age">Age</option>
            <option value="createdAt">Newest</option>
          </select>
          <select
            className="input !w-auto text-xs py-1"
            name="sortOrder"
            value={filters.sortOrder || "asc"}
            onChange={handleInput}
          >
            <option value="asc">Asc</option>
            <option value="desc">Desc</option>
          </select>
        </div>
        <button type="button" onClick={onApply} className="btn-primary text-xs px-4 py-1.5">
          Apply Filters
        </button>
      </div>
    </div>
  );
};

export default FiltersBar;

