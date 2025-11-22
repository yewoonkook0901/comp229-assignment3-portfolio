// server/routes/education.routes.js
import express from "express";
import authCtrl from "../controllers/auth.controller.js";
import eduCtrl from "../controllers/education.controller.js";

const router = express.Router();

// /api/education → 需要登入
router
  .route("/api/education")
  .post(authCtrl.requireSignin, eduCtrl.create)
  .get(authCtrl.requireSignin, eduCtrl.list);

export default router;
