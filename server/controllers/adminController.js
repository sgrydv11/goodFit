import User from "../models/User.js";
import Profile from "../models/Profile.js";
import Interest from "../models/Interest.js";

// GET /api/admin/profiles - list all profiles (any status) for admin
export const listProfiles = async (req, res) => {
  try {
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 50);
    const skip = (page - 1) * limit;

    const [profiles, total] = await Promise.all([
      Profile.find()
        .populate("user", "name email")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Profile.countDocuments()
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

// GET /api/admin/users - list all users with pagination
export const listUsers = async (req, res) => {
  try {
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 20);
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      User.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
      User.countDocuments()
    ]);

    return res.status(200).json({
      data: users.map((u) => ({
        id: u._id,
        name: u.name,
        email: u.email,
        role: u.role,
        createdAt: u.createdAt
      })),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error("List users error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

// PUT /api/admin/profile/:id/approve
export const approveProfile = async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);
    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    profile.profileStatus = "approved";
    const updated = await profile.save();

    return res.status(200).json(updated);
  } catch (error) {
    console.error("Approve profile error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

// PUT /api/admin/profile/:id/reject
export const rejectProfile = async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);
    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    profile.profileStatus = "rejected";
    const updated = await profile.save();

    return res.status(200).json(updated);
  } catch (error) {
    console.error("Reject profile error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

// DELETE /api/admin/user/:id
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    await Promise.all([
      Profile.deleteMany({ user: user._id }),
      Interest.deleteMany({ fromUser: user._id }),
      Interest.deleteMany({ toUser: user._id }),
      user.deleteOne()
    ]);

    return res.status(204).send();
  } catch (error) {
    console.error("Delete user error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

// GET /api/admin/stats - statistics for dashboard
export const getStats = async (req, res) => {
  try {
    const [userCount, profileCounts, interestCounts] = await Promise.all([
      User.countDocuments(),
      Profile.aggregate([
        { $group: { _id: "$profileStatus", count: { $sum: 1 } } }
      ]),
      Interest.aggregate([
        { $group: { _id: "$status", count: { $sum: 1 } } }
      ])
    ]);

    const profileStats = profileCounts.reduce((acc, cur) => {
      acc[cur._id] = cur.count;
      return acc;
    }, {});

    const interestStats = interestCounts.reduce((acc, cur) => {
      acc[cur._id] = cur.count;
      return acc;
    }, {});

    return res.status(200).json({
      userCount,
      profileStats,
      interestStats
    });
  } catch (error) {
    console.error("Get stats error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

