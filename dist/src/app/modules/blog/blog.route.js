"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const blog_controller_1 = require("./blog.controller");
const router = (0, express_1.Router)();
// Public Routes
router.get("/", blog_controller_1.blogController.getAll);
router.get("/:slug", blog_controller_1.blogController.getBySlug);
// Admin Routes
router.post("/", blog_controller_1.blogController.create);
router.put("/:id", blog_controller_1.blogController.update);
router.delete("/:id", blog_controller_1.blogController.remove);
router.get("/admin/drafts", blog_controller_1.blogController.getDrafts);
exports.default = router;
