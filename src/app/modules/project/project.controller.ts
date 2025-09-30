import { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { projectService } from "./project.service";
import sendResponse from "../../utils/sendResponse";


export const projectController = {
  create: catchAsync(async (req: Request, res: Response) => {
    const project = await projectService.createProject(req.body);

    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Project created successfully",
      data: project,
    });
  }),

  getAll: catchAsync(async (req: Request, res) => {
    const projects = await projectService.getAllProjects(req.query);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Projects fetched successfully",
      data: projects,
    });
  }),

  getBySlug: catchAsync(async (req: Request, res) => {
    const project = await projectService.getProjectBySlug(req.params.slug);

    sendResponse(res, {
      statusCode: project ? 200 : 404,
      success: !!project,
      message: project ? "Project fetched successfully" : "Project not found",
      data: project,
    });
  }),

  update: catchAsync(async (req: Request, res) => {
    const project = await projectService.updateProject(req.params.id, req.body);

    sendResponse(res, {
      statusCode: project ? 200 : 404,
      success: !!project,
      message: project ? "Project updated successfully" : "Project not found",
      data: project,
    });
  }),

  remove: catchAsync(async (req: Request, res) => {
    const deleted = await projectService.deleteProject(req.params.id);

    sendResponse(res, {
      statusCode: deleted ? 200 : 404,
      success: !!deleted,
      message: deleted ? "Project deleted successfully" : "Project not found",
      data: deleted,
    });
  }),

  getDrafts: catchAsync(async (req: Request, res) => {
    const drafts = await projectService.getDrafts(req.query);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Draft projects fetched successfully",
      data: drafts,
    });
  }),
};
