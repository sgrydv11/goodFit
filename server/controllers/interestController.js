import Interest from "../models/Interest.js";
import User from "../models/User.js";

// POST /api/interest/send
export const sendInterest = async (req, res) => {
  try {
    const fromUserId = req.user.id;
    const { toUserId } = req.body;

    if (fromUserId === toUserId) {
      return res.status(400).json({ message: "Cannot send interest to yourself" });
    }

    const toUser = await User.findById(toUserId);
    if (!toUser) {
      return res.status(404).json({ message: "Recipient user not found" });
    }

    try {
      const interest = await Interest.create({
        fromUser: fromUserId,
        toUser: toUserId,
        status: "sent"
      });
      return res.status(201).json(interest);
    } catch (err) {
      if (err.code === 11000) {
        return res.status(400).json({ message: "Interest already sent" });
      }
      throw err;
    }
  } catch (error) {
    console.error("Send interest error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

// PUT /api/interest/:id/accept
export const acceptInterest = async (req, res) => {
  try {
    const interest = await Interest.findById(req.params.id);
    if (!interest) {
      return res.status(404).json({ message: "Interest not found" });
    }

    if (interest.toUser.toString() !== req.user.id) {
      return res.status(403).json({ message: "Only recipient can accept" });
    }

    interest.status = "accepted";
    const updated = await interest.save();

    return res.status(200).json(updated);
  } catch (error) {
    console.error("Accept interest error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

// PUT /api/interest/:id/reject
export const rejectInterest = async (req, res) => {
  try {
    const interest = await Interest.findById(req.params.id);
    if (!interest) {
      return res.status(404).json({ message: "Interest not found" });
    }

    if (interest.toUser.toString() !== req.user.id) {
      return res.status(403).json({ message: "Only recipient can reject" });
    }

    interest.status = "rejected";
    const updated = await interest.save();

    return res.status(200).json(updated);
  } catch (error) {
    console.error("Reject interest error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

// GET /api/interest/received
export const getReceivedInterests = async (req, res) => {
  try {
    const interests = await Interest.find({ toUser: req.user.id })
      .populate("fromUser", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json(interests);
  } catch (error) {
    console.error("Get received interests error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

// GET /api/interest/sent
export const getSentInterests = async (req, res) => {
  try {
    const interests = await Interest.find({ fromUser: req.user.id })
      .populate("toUser", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json(interests);
  } catch (error) {
    console.error("Get sent interests error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

// GET /api/interest/matches - accepted interests where current user is either sender or receiver
export const getMatches = async (req, res) => {
  try {
    const userId = req.user.id;

    const interests = await Interest.find({
      status: "accepted",
      $or: [{ fromUser: userId }, { toUser: userId }]
    })
      .populate("fromUser", "name email")
      .populate("toUser", "name email")
      .sort({ updatedAt: -1 });

    return res.status(200).json(interests);
  } catch (error) {
    console.error("Get matches error:", error.message);
    return res.status(500).json({ message: "Server error" });
  }
};

