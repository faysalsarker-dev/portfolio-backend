"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const project_controller_1 = require("./project.controller");
const router = (0, express_1.Router)();
// Public Routes
router.get("/", project_controller_1.projectController.getAll);
router.get("/:slug", project_controller_1.projectController.getBySlug);
router.post("/", project_controller_1.projectController.create);
router.put("/:id", project_controller_1.projectController.update);
router.delete("/:id", project_controller_1.projectController.remove);
router.get("/admin/drafts", project_controller_1.projectController.getDrafts);
exports.default = router;
