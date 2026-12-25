import { Router } from "express";
// import { validateMemberForm } from "../../middlewares/user.form.middlewares.js";
import upload from "../../middlewares/uploads.js";
import { requireAuth } from "../../middlewares/require-auth.js";
import { addTeamMemberController, getAllTeamMembersController } from "./teamMember.controller.js";
// import { validateTeamMemberPatch } from "../../middlewares/user.form.middlewares.js";

const router = Router();

router.get("/all-members", requireAuth, getAllTeamMembersController);
router.post("/add-member", requireAuth, upload.single("photo"),  addTeamMemberController);
// router.patch("/edit-member/:memberId", requireAuth, upload.single("photo"),  editTeamMemberController);

export default router;
