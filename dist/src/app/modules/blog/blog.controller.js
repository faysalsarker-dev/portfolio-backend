"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.blogController = void 0;
const catchAsync_1 = require("../../utils/catchAsync");
const blog_service_1 = require("./blog.service");
const sendResponse_1 = __importDefault(require("./../../utils/sendResponse"));
exports.blogController = {
    create: (0, catchAsync_1.catchAsync)(async (req, res) => {
        const blog = await blog_service_1.blogService.createBlog(req.body);
        (0, sendResponse_1.default)(res, {
            statusCode: 201,
            success: true,
            message: "Blog created successfully",
            data: blog,
        });
    }),
    getAll: (0, catchAsync_1.catchAsync)(async (req, res) => {
        const blogs = await blog_service_1.blogService.getAllBlogs(req.query);
        (0, sendResponse_1.default)(res, {
            statusCode: 200,
            success: true,
            message: "Blogs fetched successfully",
            data: blogs,
        });
    }),
    getBySlug: (0, catchAsync_1.catchAsync)(async (req, res) => {
        const result = await blog_service_1.blogService.getBlogBySlug(req.params.slug);
        (0, sendResponse_1.default)(res, {
            statusCode: result ? 200 : 404,
            success: !!result,
            message: result ? "Blog fetched successfully" : "Blog not found",
            data: result,
        });
    }),
    update: (0, catchAsync_1.catchAsync)(async (req, res) => {
        const blog = await blog_service_1.blogService.updateBlog(req.params.id, req.body);
        (0, sendResponse_1.default)(res, {
            statusCode: blog ? 200 : 404,
            success: !!blog,
            message: blog ? "Blog updated successfully" : "Blog not found",
            data: blog,
        });
    }),
    remove: (0, catchAsync_1.catchAsync)(async (req, res) => {
        const deleted = await blog_service_1.blogService.deleteBlog(req.params.id);
        (0, sendResponse_1.default)(res, {
            statusCode: deleted ? 200 : 404,
            success: !!deleted,
            message: deleted ? "Blog deleted successfully" : "Blog not found",
            data: deleted,
        });
    }),
    getDrafts: (0, catchAsync_1.catchAsync)(async (req, res) => {
        const drafts = await blog_service_1.blogService.getAllDrafts(req.query);
        (0, sendResponse_1.default)(res, {
            statusCode: 200,
            success: true,
            message: "Draft blogs fetched successfully",
            data: drafts,
        });
    }),
};
