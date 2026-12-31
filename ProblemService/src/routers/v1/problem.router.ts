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
