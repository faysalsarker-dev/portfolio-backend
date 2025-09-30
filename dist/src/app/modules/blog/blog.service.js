"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.blogService = void 0;
const Blog_model_1 = __importDefault(require("./Blog.model"));
exports.blogService = {
    // Create blog
    async createBlog(data) {
        return await Blog_model_1.default.create(data);
    },
    async getAllBlogs(query) {
        const { page = 1, limit = 10, search, category, tag, status } = query;
        const filter = {};
        if (status)
            filter.status = status;
        else
            filter.status = "published";
        if (category)
            filter.categories = category;
        if (tag)
            filter.tags = tag;
        if (search) {
            filter.$text = { $search: search };
        }
        const blogs = await Blog_model_1.default.find(filter)
            .sort({ createdAt: -1 })
            .skip((+page - 1) * +limit)
            .limit(+limit);
        const total = await Blog_model_1.default.countDocuments(filter);
        return {
            data: blogs,
            pagination: {
                total,
                page: +page,
                pages: Math.ceil(total / +limit),
            },
        };
    },
    async getBlogBySlug(slug) {
        const blog = await Blog_model_1.default.findOneAndUpdate({ slug, status: "published" }, { $inc: { "meta.views": 1 } }, { new: true });
        if (!blog)
            return null;
        const blogData = blog;
        const related = await Blog_model_1.default.find({
            _id: { $ne: blog._id },
            status: "published",
            $or: [
                { categories: { $in: blogData.categories || [] } },
                { tags: { $in: blogData.tags || [] } },
            ],
        })
            .limit(3)
            .select("title slug coverImage excerpt createdAt");
        return { blog, related };
    },
    // Update blog
    async updateBlog(id, data) {
        return await Blog_model_1.default.findByIdAndUpdate(id, data, { new: true });
    },
    // Delete blog
    async deleteBlog(id) {
        return await Blog_model_1.default.findByIdAndDelete(id);
    },
    // Get drafts for admin
    async getAllDrafts(query) {
        const { page = 1, limit = 10 } = query;
        const filter = { status: "draft" };
        const drafts = await Blog_model_1.default.find(filter)
            .sort({ createdAt: -1 })
            .skip((+page - 1) * +limit)
            .limit(+limit);
        const total = await Blog_model_1.default.countDocuments(filter);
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
