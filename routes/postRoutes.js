import express from "express";
import {
    getPosts,
    getPost,
    createPost,
    updatePost,
    deletePost,
} from "../controller/postController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();
// Public routes
router.get("/", getPosts);
router.get("/:id", getPost);
// Protected routes
router.post("/", protect, createPost);
router.put("/:id", protect, updatePost);
router.delete("/:id", protect, deletePost);

export default router;