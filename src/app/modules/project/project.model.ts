import { Schema, model } from "mongoose";
import { IProject } from "./project.interface";


const projectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },

    thumbnail: { type: String, required: true }, 
    description: { type: String, required: true, trim: true },

    features: [{ type: String, trim: true }], 
    technologies: [{ type: String, trim: true, lowercase: true }], 

    githubLink: { type: String, trim: true },
    liveSite: { type: String, trim: true },

    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },
  },
  { timestamps: true }
);

projectSchema.index({ title: "text", description: "text", technologies: 1 });
projectSchema.index({ slug: 1 });

const Project = model<IProject>("Project", projectSchema);
export default Project;