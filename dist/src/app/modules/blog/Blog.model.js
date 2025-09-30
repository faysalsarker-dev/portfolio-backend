"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const blogSchema = new mongoose_1.Schema({
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    content: { type: String, required: true },
    thumbnail: { type: String },
    tags: [{ type: String, trim: true, lowercase: true }],
    categories: [{ type: String, trim: true, lowercase: true }],
    status: {
        type: String,
        enum: ["draft", "published"],
        default: "draft",
    },
    meta: {
        views: { type: Number, default: 0 },
        readTime: { type: Number, default: 0 },
        seoTitle: { type: String, trim: true, maxlength: 60 },
        seoDescription: { type: String, trim: true, maxlength: 160 },
        seoKeywords: [{ type: String, trim: true, lowercase: true }],
    },
}, { timestamps: true });
// Indexes for performance & SEO
blogSchema.index({ title: "text", content: "text", tags: 1 });
blogSchema.index({ slug: 1 });
const Blog = (0, mongoose_1.model)("Blog", blogSchema);
exports.default = Blog;
