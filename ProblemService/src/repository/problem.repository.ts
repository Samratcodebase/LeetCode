import { IProblemSchema, Problem } from "../models/problem.model";

export interface IProblemRepository {
  createProblem(problem: Partial<IProblemSchema>): Promise<IProblemSchema>;
  getProblemById(id: string): Promise<IProblemSchema | null>;
  getAllProblems(): Promise<{ problems: IProblemSchema[]; totalCount: number }>;
  updateProblem(
    id: string,
    updateData: Partial<IProblemSchema>,
  ): Promise<IProblemSchema | null>;
  deleteProblem(id: string): Promise<IProblemSchema | null>;
  findByDifficulty(
    difficulty: "easy" | "medium" | "hard",
  ): Promise<IProblemSchema[]>;
  searchProblems(title: string): Promise<IProblemSchema[]>;
}

export class ProblemRepository implements IProblemRepository {
  async createProblem(
    problem: Partial<IProblemSchema>,
  ): Promise<IProblemSchema> {
    const newProblem = await Problem.create(problem);

    return newProblem;
  }
  async getProblemById(id: string): Promise<IProblemSchema | null> {
    const problem = await Problem.findById(id);
    return problem;
  }

  async getAllProblems(): Promise<{
    problems: IProblemSchema[];
    totalCount: number;
  }> {
    const problems = await Problem.find();
    const totalCount = await Problem.countDocuments();
    return { problems, totalCount };
  }

  async updateProblem(
    id: string,
    updateData: Partial<IProblemSchema>,
  ): Promise<IProblemSchema | null> {
    const updatedProblem = await Problem.findOneAndUpdate(
      {
        _id: id,
        updateData,
      },
      { new: true },
    );

    return updatedProblem;
  }

  async deleteProblem(id: string): Promise<IProblemSchema | null> {
    const deletedProblem = await Problem.findOneAndDelete({ _id: id });
    return deletedProblem;
  }

  async findByDifficulty(
    difficulty: "easy" | "medium" | "hard",
  ): Promise<IProblemSchema[]> {
    const problems = await Problem.find({ difficulty: difficulty });
    return problems;
  }
  async searchProblems(title: string): Promise<IProblemSchema[]> {
    const regex = new RegExp(title, "i");
    const problems = await Problem.find({
      $or: [{ title: regex }, { description: regex }],
    }).sort({ createdAt: -1 });
    return problems;
  }
}
