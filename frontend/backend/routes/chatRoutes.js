import express from "express";

import {
  sendMessage,
  getUserChats,
  getSingleChat,
  deleteChat,
} from "../controllers/chatController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/send",
  protect,
  sendMessage
);

router.get(
  "/history",
  protect,
  getUserChats
);

router.get(
  "/:id",
  protect,
  getSingleChat
);

router.delete(
  "/:id",
  protect,
  deleteChat
);

export default router;