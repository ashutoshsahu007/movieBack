import Movie from "../models/Movie.js";

export const addMovie = async (req, res) => {
  try {
    const { title, type, director, budget, location, duration, year, notes } =
      req.body;

    if (
      !title ||
      !type ||
      !director ||
      !budget ||
      !location ||
      !duration ||
      !year ||
      !notes
    ) {
      return res.status(400).json({
        error:
          "All fields are required: title, type, director, budget, location, duration, year, and notes.",
      });
    }

    const movie = new Movie({
      title,
      type,
      director,
      budget,
      location,
      duration,
      year,
      notes,
    });

    await movie.save();

    return res.status(201).json({
      success: true,
      message: "Movie created successfully.",
      data: movie,
    });
  } catch (error) {
    console.error("API Error:", error);

    return res.status(500).json({ error: "Internal Server Error." });
  }
};

export const getAllMovie = async (req, res) => {
  try {
    const movies = await Movie.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Movies retrieved successfully.",
      total: movies.length,
      data: movies,
    });
  } catch (error) {
    console.error("Error fetching movies:", error);
    return res.status(500).json({ error: "Internal Server Error." });
  }
};

export const getMovieById = async (req, res) => {
  try {
    const { id } = req.params;

    const movie = await Movie.findById(id);

    if (!movie) {
      return res.status(404).json({ error: "Movie not found." });
    }

    return res.status(200).json({
      success: true,
      message: "Movie retrieved successfully.",
      data: movie,
    });
  } catch (error) {
    console.error("Error fetching movie:", error);
    return res.status(500).json({ error: "Internal Server Error." });
  }
};

export const updateMovie = async (req, res) => {
  const { id } = req.params;
  try {
    const { title, type, director, budget, location, duration, year, notes } =
      req.body;

    const updatedMovie = await Movie.findByIdAndUpdate(
      id,
      { title, type, director, budget, location, duration, year, notes },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedMovie) {
      return res.status(404).json({ error: "Movie not found." });
    }

    return res.status(200).json({
      success: true,
      message: "Movie updated successfully.",
      data: updatedMovie,
    });
  } catch (error) {
    console.error("API Error:", error);

    return res.status(500).json({ error: "Internal Server Error." });
  }
};

export const deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await Movie.findByIdAndDelete(id);

    if (!movie) {
      return res.status(404).json({ error: "Movie not found." });
    }

    return res.status(200).json({
      success: true,
      message: "Movie deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleting movie:", error);

    return res.status(500).json({ error: "Internal Server Error." });
  }
};
