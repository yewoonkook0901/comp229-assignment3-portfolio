import express from "express";
import authCtrl from "../controllers/auth.controller.js";
import projectCtrl from "../controllers/project.controller.js";

const router = express.Router();

router
  .route("/api/projects")
  .post(authCtrl.requireSignin, projectCtrl.create)
  .get(authCtrl.requireSignin, projectCtrl.list);

export default router;
