import { FilterQuery } from "mongoose";
import Project from "./project.model";
import { IProject } from "./project.interface";

export const projectService = {
  async createProject(data: Partial<IProject>) {
    return await Project.create(data);
  },

  async getAllProjects(query: any) {
    const { page = 1, limit = 10, search, technology, status } = query;

    const filter: FilterQuery<any> = {};

    if (status) filter.status = status;
    else filter.status = "published";

    if (technology) filter.technologies = technology;

    if (search) {
      filter.$text = { $search: search };
    }

    const projects = await Project.find(filter)
      .sort({ createdAt: -1 })
      .skip((+page - 1) * +limit)
      .limit(+limit);

    const total = await Project.countDocuments(filter);

    return {
      data: projects,
      pagination: {
        total,
        page: +page,
        pages: Math.ceil(total / +limit),
      },
    };
  },

  async getProjectBySlug(slug: string) {
    return await Project.findOne({ slug, status: "published" });
  },

  async updateProject(id: string, data: any) {
    return await Project.findByIdAndUpdate(id, data, { new: true });
  },

  async deleteProject(id: string) {
    return await Project.findByIdAndDelete(id);
  },

  async getDrafts(query: any) {
    const { page = 1, limit = 10 } = query;

    const filter = { status: "draft" };

    const drafts = await Project.find(filter)
      .sort({ createdAt: -1 })
      .skip((+page - 1) * +limit)
      .limit(+limit);

    const total = await Project.countDocuments(filter);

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
