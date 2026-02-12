import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import toast from "react-hot-toast";
import { createOrUpdateProfile, fetchMyProfile } from "../services/profileService.js";

const empty = {
  gender: "",
  dob: "",
  age: "",
  height: "",
  religion: "",
  motherTongue: "",
  caste: "",
  education: "",
  occupation: "",
  income: "",
  city: "",
  state: "",
  country: "",
  about: "",
  interests: "",
  photos: ""
};

const ProfileForm = () => {
  const [form, setForm] = useState(empty);
  const [existingId, setExistingId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchMyProfile();
        setExistingId(data._id);
        setForm({
          gender: data.gender || "",
          dob: data.dob ? data.dob.substring(0, 10) : "",
          age: data.age || "",
          height: data.height || "",
          religion: data.religion || "",
          motherTongue: data.motherTongue || "",
          caste: data.caste || "",
          education: data.education || "",
          occupation: data.occupation || "",
          income: data.income || "",
          city: data.city || "",
          state: data.state || "",
          country: data.country || "",
          about: data.about || "",
          interests: (data.interests || []).join(", "),
          photos: (data.photos || []).join(", ")
        });
      } catch {
        // no profile yet
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      age: form.age ? Number(form.age) : undefined,
      height: form.height ? Number(form.height) : undefined,
      interests: form.interests
        .split(",")
        .map((i) => i.trim())
        .filter(Boolean),
      photos: form.photos
        .split(",")
        .map((p) => p.trim())
        .filter(Boolean)
    };

    try {
      await createOrUpdateProfile(payload, existingId);
      toast.success("Profile saved");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to save profile");
    }
  };

  return (
    <>
      <Helmet>
        <title>Profile - ShreeMatch</title>
      </Helmet>
      <div className="max-w-3xl mx-auto card p-6 text-sm space-y-4">
        <h1 className="text-xl font-semibold text-slate-900 mb-1">
          {existingId ? "Edit your profile" : "Create your profile"}
        </h1>
        {loading ? (
          <p className="text-xs text-slate-500">Loading...</p>
        ) : (
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="label">Gender</label>
                <select
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  className="input"
                  required
                >
                  <option value="">Select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              <div>
                <label className="label">Date of Birth</label>
                <input
                  type="date"
                  name="dob"
                  value={form.dob}
                  onChange={handleChange}
                  className="input"
                  required
                />
              </div>
              <div>
                <label className="label">Age</label>
                <input
                  type="number"
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                  className="input"
                  required
                />
              </div>
              <div>
                <label className="label">Height (cm)</label>
                <input
                  type="number"
                  name="height"
                  value={form.height}
                  onChange={handleChange}
                  className="input"
                />
              </div>
              <div>
                <label className="label">Religion</label>
                <input
                  name="religion"
                  value={form.religion}
                  onChange={handleChange}
                  className="input"
                />
              </div>
              <div>
                <label className="label">Mother Tongue</label>
                <input
                  name="motherTongue"
                  value={form.motherTongue}
                  onChange={handleChange}
                  className="input"
                />
              </div>
              <div>
                <label className="label">Caste</label>
                <input
                  name="caste"
                  value={form.caste}
                  onChange={handleChange}
                  className="input"
                />
              </div>
              <div>
                <label className="label">Education</label>
                <input
                  name="education"
                  value={form.education}
                  onChange={handleChange}
                  className="input"
                />
              </div>
              <div>
                <label className="label">Occupation</label>
                <input
                  name="occupation"
                  value={form.occupation}
                  onChange={handleChange}
                  className="input"
                />
              </div>
              <div>
                <label className="label">Annual Income</label>
                <input
                  name="income"
                  value={form.income}
                  onChange={handleChange}
                  className="input"
                />
              </div>
              <div>
                <label className="label">City</label>
                <input
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  className="input"
                />
              </div>
              <div>
                <label className="label">State</label>
                <input
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  className="input"
                />
              </div>
              <div>
                <label className="label">Country</label>
                <input
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  className="input"
                />
              </div>
            </div>

            <div>
              <label className="label">About You</label>
              <textarea
                name="about"
                value={form.about}
                onChange={handleChange}
                className="input h-24"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="label">Interests (comma-separated)</label>
                <input
                  name="interests"
                  value={form.interests}
                  onChange={handleChange}
                  className="input"
                  placeholder="Travel, Music, Movies"
                />
              </div>
              <div>
                <label className="label">Photo URLs (comma-separated)</label>
                <input
                  name="photos"
                  value={form.photos}
                  onChange={handleChange}
                  className="input"
                  placeholder="https://..."
                />
              </div>
            </div>

            <button type="submit" className="btn-primary">
              Save Profile
            </button>
          </form>
        )}
      </div>
    </>
  );
};

export default ProfileForm;

