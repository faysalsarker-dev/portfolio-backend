import { Request } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { blogService } from "./blog.service";
import sendResponse from './../../utils/sendResponse';


export const blogController = {
  create: catchAsync(async (req: Request, res) => {
    const blog = await blogService.createBlog(req.body);

    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Blog created successfully",
      data: blog,
    });
  }),

  getAll: catchAsync(async (req: Request, res) => {
    const blogs = await blogService.getAllBlogs(req.query);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Blogs fetched successfully",
      data: blogs,
    });
  }),

  getBySlug: catchAsync(async (req: Request, res) => {
    const result = await blogService.getBlogBySlug(req.params.slug);

    sendResponse(res, {
      statusCode: result ? 200 : 404,
      success: !!result,
      message: result ? "Blog fetched successfully" : "Blog not found",
      data: result,
    });
  }),

  update: catchAsync(async (req: Request, res) => {
    const blog = await blogService.updateBlog(req.params.id, req.body);

    sendResponse(res, {
      statusCode: blog ? 200 : 404,
      success: !!blog,
      message: blog ? "Blog updated successfully" : "Blog not found",
      data: blog,
    });
  }),

  remove: catchAsync(async (req: Request, res) => {
    const deleted = await blogService.deleteBlog(req.params.id);

    sendResponse(res, {
      statusCode: deleted ? 200 : 404,
      success: !!deleted,
      message: deleted ? "Blog deleted successfully" : "Blog not found",
      data: deleted,
    });
  }),

  getDrafts: catchAsync(async (req: Request, res) => {
    const drafts = await blogService.getAllDrafts(req.query);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Draft blogs fetched successfully",
      data: drafts,
    });
  }),
};
