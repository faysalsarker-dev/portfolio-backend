"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectController = void 0;
const catchAsync_1 = require("../../utils/catchAsync");
const project_service_1 = require("./project.service");
const sendResponse_1 = __importDefault(require("../../utils/sendResponse"));
exports.projectController = {
    create: (0, catchAsync_1.catchAsync)(async (req, res) => {
        const project = await project_service_1.projectService.createProject(req.body);
        (0, sendResponse_1.default)(res, {
            statusCode: 201,
            success: true,
            message: "Project created successfully",
            data: project,
        });
    }),
    getAll: (0, catchAsync_1.catchAsync)(async (req, res) => {
        const projects = await project_service_1.projectService.getAllProjects(req.query);
        (0, sendResponse_1.default)(res, {
            statusCode: 200,
            success: true,
            message: "Projects fetched successfully",
            data: projects,
        });
    }),
    getBySlug: (0, catchAsync_1.catchAsync)(async (req, res) => {
        const project = await project_service_1.projectService.getProjectBySlug(req.params.slug);
        (0, sendResponse_1.default)(res, {
            statusCode: project ? 200 : 404,
            success: !!project,
            message: project ? "Project fetched successfully" : "Project not found",
            data: project,
        });
    }),
    update: (0, catchAsync_1.catchAsync)(async (req, res) => {
        const project = await project_service_1.projectService.updateProject(req.params.id, req.body);
        (0, sendResponse_1.default)(res, {
            statusCode: project ? 200 : 404,
            success: !!project,
            message: project ? "Project updated successfully" : "Project not found",
            data: project,
        });
    }),
    remove: (0, catchAsync_1.catchAsync)(async (req, res) => {
        const deleted = await project_service_1.projectService.deleteProject(req.params.id);
        (0, sendResponse_1.default)(res, {
            statusCode: deleted ? 200 : 404,
            success: !!deleted,
            message: deleted ? "Project deleted successfully" : "Project not found",
            data: deleted,
        });
    }),
    getDrafts: (0, catchAsync_1.catchAsync)(async (req, res) => {
        const drafts = await project_service_1.projectService.getDrafts(req.query);
        (0, sendResponse_1.default)(res, {
            statusCode: 200,
            success: true,
            message: "Draft projects fetched successfully",
            data: drafts,
        });
    }),
};
