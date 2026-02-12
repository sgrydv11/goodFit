import mongoose from "mongoose";

const interestSchema = new mongoose.Schema(
  {
    fromUser: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    toUser: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    status: {
      type: String,
      enum: ["sent", "accepted", "rejected"],
      default: "sent"
    }
  },
  {
    timestamps: { createdAt: "createdAt", updatedAt: "updatedAt" }
  }
);

// Prevent duplicate active interests from same user to same user
interestSchema.index({ fromUser: 1, toUser: 1 }, { unique: true });

const Interest = mongoose.model("Interest", interestSchema);

export default Interest;

