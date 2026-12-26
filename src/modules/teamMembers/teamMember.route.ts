import { Router } from "express";
import upload from "../../middlewares/uploads.js";
import { requireAuth } from "../../middlewares/require-auth.js";
import {
  addTeamMemberController,
  editTeamMemberController,
  getAllTeamMembersController,
} from "./teamMember.controller.js";
import { validateTeamMemberForm } from "../../middlewares/user.form.middlewares.js";

const router = Router();

router.get("/all-members", requireAuth, getAllTeamMembersController);
router.post(
  "/add-member",
  requireAuth,
  upload.single("photo"),
  validateTeamMemberForm,
  addTeamMemberController,
);
router.patch(
  "/edit-member/:managerId",
  requireAuth,
  upload.single("photo"),
  validateTeamMemberForm,
  editTeamMemberController,
);

export default router;
