import type { IProblemSchema } from "../models/problem.model";

export type CreateProblemDto = Pick<
  IProblemSchema,
  "title" | "description" | "difficulty" | "editorial" | "testCase"
>;

export type UpdateProblemDto = Partial<CreateProblemDto>;

export type ProblemResponseDto = IProblemSchema;
