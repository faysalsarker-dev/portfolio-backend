import { Router } from "express";
import { projectController } from "./project.controller";

const router = Router();

// Public Routes
router.get("/", projectController.getAll);        
router.get("/:slug", projectController.getBySlug);

router.post("/", projectController.create);
router.put("/:id", projectController.update);
router.delete("/:id", projectController.remove);
router.get("/admin/drafts", projectController.getDrafts);

export default router;
