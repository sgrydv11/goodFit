import { z } from "zod";

// Shared base schema for profile
const baseProfile = {
  gender: z.string().min(1),
  dob: z.string().or(z.date()), // will normalize to Date in controller
  age: z.number().int().min(18).max(80),
  height: z.number().int().min(100).max(250).optional(),
  religion: z.string().optional(),
  motherTongue: z.string().optional(),
  caste: z.string().optional(),
  education: z.string().optional(),
  occupation: z.string().optional(),
  income: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  about: z.string().max(1000).optional(),
  interests: z.array(z.string()).optional(),
  photos: z.array(z.string().url()).optional()
};

export const createProfileSchema = z.object(baseProfile);

export const updateProfileSchema = z.object({
  ...Object.fromEntries(
    Object.entries(baseProfile).map(([key, value]) => [key, value.optional()])
  )
});

// Query validation for browsing/searching profiles
export const profileQuerySchema = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
  sortBy: z.enum(["age", "createdAt"]).optional(),
  sortOrder: z.enum(["asc", "desc"]).optional(),
  minAge: z.string().optional(),
  maxAge: z.string().optional(),
  religion: z.string().optional(),
  city: z.string().optional(),
  gender: z.string().optional()
});

export const validateProfileBody = (schema) => (req, res, next) => {
  try {
    const parsed = schema.parse(req.body);
    req.body = parsed;
    next();
  } catch (error) {
    return res.status(400).json({
      message: "Validation error",
      errors: error.errors?.map((e) => ({ field: e.path.join("."), message: e.message }))
    });
  }
};

export const validateProfileQuery = (req, res, next) => {
  try {
    const parsed = profileQuerySchema.parse(req.query);
    req.query = parsed;
    next();
  } catch (error) {
    return res.status(400).json({
      message: "Invalid query parameters",
      errors: error.errors?.map((e) => ({ field: e.path.join("."), message: e.message }))
    });
  }
};

