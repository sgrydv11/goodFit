import jwt from "jsonwebtoken";

// Helper to generate JWT tokens with expiry
export const generateToken = (userId, role) => {
  const secret = process.env.JWT_SECRET || "devsecret";
  const expiresIn = process.env.JWT_EXPIRES_IN || "7d";

  return jwt.sign({ id: userId, role }, secret, { expiresIn });
};

