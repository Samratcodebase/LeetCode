import { z } from "zod";

export const createProblemSchema = z.object({
  title: z
    .string()
    .min(2, { message: "Title must be at least 2 characters long" })
    .max(100, { message: "Title must be at most 100 characters long" }),
  description: z
    .string()
    .min(10, { message: "Description must be at least 10 characters long" })
    .max(500, { message: "Description must be at most 500 characters long" }),
  difficulty: z.enum(["easy", "medium", "hard"]),
  editorial: z.string().optional(),
  testCase: z.array(
    z.object({
      input: z.string().min(1, { message: "Input is required" }),
      output: z.string().min(1, { message: "Output is required" }),
    }),
  ),
});
