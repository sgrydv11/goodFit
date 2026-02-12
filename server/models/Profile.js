import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    gender: { type: String, required: true },
    dob: { type: Date, required: true },
    age: { type: Number, required: true },
    height: { type: Number },
    religion: { type: String },
    motherTongue: { type: String },
    caste: { type: String },
    education: { type: String },
    occupation: { type: String },
    income: { type: String },
    city: { type: String },
    state: { type: String },
    country: { type: String },
    about: { type: String },
    interests: [{ type: String }],
    photos: [{ type: String }],
    profileStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending"
    }
  },
  {
    timestamps: { createdAt: "createdAt", updatedAt: "updatedAt" }
  }
);

const Profile = mongoose.model("Profile", profileSchema);

export default Profile;

