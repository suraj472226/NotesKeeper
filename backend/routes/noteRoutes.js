import express from "express";
import {createNote, getNote, deleteNote} from "../controllers/noteController.js"
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post('/',authMiddleware,createNote);
router.get('/',authMiddleware,getNote);
router.delete('/:id',authMiddleware,deleteNote);
router.get("/:id", authMiddleware, getSingleNote);
router.patch("/:id", authMiddleware, updateNote);

export default router;