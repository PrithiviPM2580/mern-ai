import { Router } from "express";
import {
  createChatController,
  getMessagesController,
} from "@/controllers/message.controller";

const chatRouter = Router();

chatRouter.post("/", createChatController);

chatRouter.get("/", getMessagesController);

export default chatRouter;
