import { IProblemService } from "../service/problem.service";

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
  // implement other methods like getProblemById, updateProblem, deleteProblem, findByDifficulty, and searchProblems similarly
  getProblemById(req: any, res: any, next: any): Promise<void> {
    throw new Error("Method not implemented.");
  } 
  
}
