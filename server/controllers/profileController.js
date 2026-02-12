import Profile from "../models/Profile.js";
import User from "../models/User.js";

// Helper to build sanitized filters for profile search
const buildProfileFilters = (query) => {
  const filters = { profileStatus: "approved" };

  if (query.gender) filters.gender = query.gender;
  if (query.religion) filters.religion = query.religion;
  if (query.city) filters.city = query.city;

  if (query.minAge || query.maxAge) {
    filters.age = {};
    if (query.minAge) filters.age.$gte = Number(query.minAge);
    if (query.maxAge) filters.age.$lte = Number(query.maxAge);
  }

  return filters;
};

// POST /api/profile - create profile for logged-in user
export const createProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const existing = await Profile.findOne({ user: userId });
    if (existing) {
      return res.status(400).json({ message: "Profile already exists" });
    }

    const payload = { ...req.body };
    // Normalize DOB if string passed
    if (typeof payload.dob === "string") {
      payload.dob = new Date(payload.dob);
    }

    const profile = await Profile.create({
      ...payload,
      user: userId,
      profileStatus: "pending"
    });

    return res.status(201).json(profile);
  } catch (error) {
    console.error("Create profile error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

// GET /api/profile - browse profiles with filters, pagination, sorting
export const listProfiles = async (req, res) => {
  try {
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 10);
    const sortBy = req.query.sortBy || "age";
    const sortOrder = req.query.sortOrder === "desc" ? -1 : 1;

    const filters = buildProfileFilters(req.query);

    const skip = (page - 1) * limit;

    const [profiles, total] = await Promise.all([
      Profile.find(filters)
        .populate("user", "name email")
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(limit),
      Profile.countDocuments(filters)
    ]);

    return res.status(200).json({
      data: profiles,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error("List profiles error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

// GET /api/profile/me - get logged-in user's profile
export const getMyProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user.id }).populate("user", "name email role");
    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }
    return res.status(200).json(profile);
  } catch (error) {
    console.error("Get my profile error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

// GET /api/profile/:id - get profile by id
export const getProfileById = async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id).populate("user", "name email role");
    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }
    return res.status(200).json(profile);
  } catch (error) {
    console.error("Get profile error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

// PUT /api/profile/:id - update profile (owner or admin)
export const updateProfile = async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);
    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    // Only profile owner or admin can update
    if (profile.user.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Forbidden" });
    }

    const payload = { ...req.body };
    if (typeof payload.dob === "string") {
      payload.dob = new Date(payload.dob);
    }

    // If user updates their profile, set status back to pending for re-approval
    if (req.user.role !== "admin") {
      payload.profileStatus = "pending";
    }

    Object.assign(profile, payload);
    const updated = await profile.save();

    return res.status(200).json(updated);
  } catch (error) {
    console.error("Update profile error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

// DELETE /api/profile/:id - admin only (route-level middleware restricts)
export const deleteProfile = async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);
    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    await profile.deleteOne();
    return res.status(204).send();
  } catch (error) {
    console.error("Delete profile error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

