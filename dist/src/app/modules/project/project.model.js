"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const projectSchema = new mongoose_1.Schema({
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
}, { timestamps: true });
projectSchema.index({ title: "text", description: "text", technologies: 1 });
projectSchema.index({ slug: 1 });
const Project = (0, mongoose_1.model)("Project", projectSchema);
exports.default = Project;
