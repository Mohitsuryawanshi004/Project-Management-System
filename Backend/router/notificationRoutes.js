import express from "express";
import { isAuthenticated, isAuthorized } from "../middlewares/authMiddleware.js";
import {
    deleteNotification, 
    getNotifications, 
    markALLAsRead,
    markAsRead
} from "../controllers/notificationControllers.js";

const router = express.Router();

router.get("/", isAuthenticated, getNotifications);
router.put("/:id/read", isAuthenticated, markAsRead);
router.put("/read-all", isAuthenticated, markALLAsRead);
router.delete("/:id/delete", isAuthenticated, deleteNotification);




export default router;