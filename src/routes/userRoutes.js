import express from "express";
import {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  getUserStats,
} from "../controllers/userController.js";

import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

// All routes require admin authorization
router.use(protect);
router.use(authorize("admin"));

router.get("/stats", getUserStats);
router.get("/", getUsers);
router.get("/:id", getUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;
