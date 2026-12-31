import express from "express";
import { validateRequestBody } from "../../validators";
import { createProblemSchema } from "../../validators/problem.validator";
import ProblemController from "../../controllers/problem.controller";
import { problemService } from "../../service/problem.service";
import { ProblemRepository } from "../../repository/problem.repository";

const problemRouter = express.Router();
const problemController = new ProblemController(
  new problemService(new ProblemRepository()),
);
problemRouter.post(
  "/",
  validateRequestBody(createProblemSchema),
  problemController.createProblem.bind(problemController),
);

problemRouter.get(
  "/:id",
  problemController.getProblemById.bind(problemController),
);
problemRouter.get(
  "/",
  problemController.searchProblems.bind(problemController),
);
problemRouter.put(
  "/:id",
  problemController.updateProblem.bind(problemController),
);

problemRouter.delete(
  "/:id",
  problemController.deleteProblem.bind(problemController),
);

problemRouter.get(
  "/difficulty/:difficulty",
  problemController.findByDifficulty.bind(problemController),
);

export default problemRouter;
