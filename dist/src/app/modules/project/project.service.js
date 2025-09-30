"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectService = void 0;
const project_model_1 = __importDefault(require("./project.model"));
exports.projectService = {
    async createProject(data) {
        return await project_model_1.default.create(data);
    },
    async getAllProjects(query) {
        const { page = 1, limit = 10, search, technology, status } = query;
        const filter = {};
        if (status)
            filter.status = status;
        else
            filter.status = "published";
        if (technology)
            filter.technologies = technology;
        if (search) {
            filter.$text = { $search: search };
        }
        const projects = await project_model_1.default.find(filter)
            .sort({ createdAt: -1 })
            .skip((+page - 1) * +limit)
            .limit(+limit);
        const total = await project_model_1.default.countDocuments(filter);
        return {
            data: projects,
            pagination: {
                total,
                page: +page,
                pages: Math.ceil(total / +limit),
            },
        };
    },
    async getProjectBySlug(slug) {
        return await project_model_1.default.findOne({ slug, status: "published" });
    },
    async updateProject(id, data) {
        return await project_model_1.default.findByIdAndUpdate(id, data, { new: true });
    },
    async deleteProject(id) {
        return await project_model_1.default.findByIdAndDelete(id);
    },
    async getDrafts(query) {
        const { page = 1, limit = 10 } = query;
        const filter = { status: "draft" };
        const drafts = await project_model_1.default.find(filter)
            .sort({ createdAt: -1 })
            .skip((+page - 1) * +limit)
            .limit(+limit);
        const total = await project_model_1.default.countDocuments(filter);
        return {
            data: drafts,
            pagination: {
                total,
                page: +page,
                pages: Math.ceil(total / +limit),
            },
        };
    },
};
