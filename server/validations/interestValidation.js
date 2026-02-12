import { z } from "zod";

export const sendInterestSchema = z.object({
  toUserId: z.string().min(1)
});

export const validateInterestBody = (schema) => (req, res, next) => {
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

