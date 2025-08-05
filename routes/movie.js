import express from "express";
import {
  addMovie,
  getAllMovie,
  getMovieById,
  updateMovie,
  deleteMovie,
} from "../controllers/movieController.js";

const router = express.Router();

router.get("/", getAllMovie);
router.get("/:id", getMovieById);

router.post("/", addMovie);
router.put("/:id", updateMovie);
router.delete("/:id", deleteMovie);

export default router;
