import { FilterQuery } from "mongoose";
import Blog from "./Blog.model";
import { IBlog } from "./blog.interface";

export const blogService = {
  // Create blog
  async createBlog(data: Partial<IBlog>) {
    return await Blog.create(data);
  },

  async getAllBlogs(query: any) {
    const { page = 1, limit = 10, search, category, tag, status } = query;

    const filter: FilterQuery<any> = {};

    if (status) filter.status = status;
    else filter.status = "published";

    if (category) filter.categories = category;
    if (tag) filter.tags = tag;

    if (search) {
      filter.$text = { $search: search };
    }

    const blogs = await Blog.find(filter)
      .sort({ createdAt: -1 })
      .skip((+page - 1) * +limit)
      .limit(+limit);

    const total = await Blog.countDocuments(filter);

    return {
      data: blogs,
      pagination: {
        total,
        page: +page,
        pages: Math.ceil(total / +limit),
      },
    };
  },

  async getBlogBySlug(slug: string) {
    const blog = await Blog.findOneAndUpdate(
      { slug, status: "published" },
      { $inc: { "meta.views": 1 } },
      { new: true }
    );

    if (!blog) return null;

    const blogData = blog as IBlog; 
    const related = await Blog.find({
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
  async updateBlog(id: string, data: any) {
    return await Blog.findByIdAndUpdate(id, data, { new: true });
  },

  // Delete blog
  async deleteBlog(id: string) {
    return await Blog.findByIdAndDelete(id);
  },

  // Get drafts for admin
  async getAllDrafts(query: any) {
    const { page = 1, limit = 10 } = query;

    const filter = { status: "draft" };

    const drafts = await Blog.find(filter)
      .sort({ createdAt: -1 })
      .skip((+page - 1) * +limit)
      .limit(+limit);

    const total = await Blog.countDocuments(filter);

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
