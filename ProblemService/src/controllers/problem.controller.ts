import { IProblemService } from "../service/problem.service";
import { NotFoundError } from "../utils/errors/app.error";

export interface IProblemController {
  createProblem(req: any, res: any, next: any): Promise<void>;
  getProblemById(req: any, res: any, next: any): Promise<void>;
  updateProblem(req: any, res: any, next: any): Promise<void>;
  deleteProblem(req: any, res: any, next: any): Promise<void>;
  findByDifficulty(req: any, res: any, next: any): Promise<void>;
  searchProblems(req: any, res: any, next: any): Promise<void>;
}

export default class ProblemController implements IProblemController {
  private problemService: IProblemService;

  constructor(problemService: IProblemService) {
    this.problemService = problemService;
  }
  async createProblem(req: any, res: any, next: any): Promise<void> {
    try {
      const problem = await this.problemService.createProblem(req.body);
      res.status(201).json(problem);
    } catch (error) {
      next(error);
    }
  }
  async getProblemById(req: any, res: any, next: any): Promise<void> {
    try {
      const problem = await this.problemService.getProblemById(req.params.id);
      if (!problem) {
        throw new NotFoundError("Problem not Found");
      }
      res.status(200).json(problem);
    } catch (error) {
      next(error);
    }
  }

  async updateProblem(req: any, res: any, next: any): Promise<void> {
    try {
      const problem = await this.problemService.updateProblem(
        req.params.id,
        req.body,
      );
      if (!problem) {
        throw new NotFoundError("Problem not Found");
      }
      res.status(200).json(problem);
    } catch (error) {
      next(error);
    }
  }

  async deleteProblem(req: any, res: any, next: any): Promise<void> {
    try {
      const problem = await this.problemService.deleteProblem(req.params.id);
      if (!problem) {
        throw new NotFoundError("Problem not Found");
      }
      res.status(200).json(problem);
    } catch (error) {
      next(error);
    }
  }

  async findByDifficulty(req: any, res: any, next: any): Promise<void> {
    try {
      const problems = await this.problemService.findByDifficulty(
        req.params.difficulty,
      );
      res.status(200).json(problems);
    } catch (error) {
      next(error);
    }
  }

  async searchProblems(req: any, res: any, next: any): Promise<void> {
    try {
      const problems = await this.problemService.searchProblems(
        req.query.title,
      );
      res.status(200).json(problems);
    } catch (error) {
      next(error);
    }
  }
}
