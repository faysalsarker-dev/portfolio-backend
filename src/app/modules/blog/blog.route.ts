import { Router } from "express";
import { blogController } from "./blog.controller";

const router = Router();

// Public Routes
router.get("/", blogController.getAll);       
router.get("/:slug", blogController.getBySlug); 

// Admin Routes
router.post("/", blogController.create);
router.put("/:id", blogController.update);
router.delete("/:id", blogController.remove);
router.get("/admin/drafts", blogController.getDrafts);

export default router;
