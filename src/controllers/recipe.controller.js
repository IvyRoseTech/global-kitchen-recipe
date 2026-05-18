const recipeService = require("../services/recipe.service");

// GET /api/recipes
const getAllRecipes = async (req, res, next) => {
  try {
    const recipes = await recipeService.getAllRecipes(req.query);

    res.status(200).json({
      status: "success",
      results: recipes.length,
      data: recipes,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/recipes/:id
const getRecipeById = async (req, res, next) => {
  try {
    const recipe = await recipeService.getRecipeById(req.params.id);

    if (!recipe) {
      return res.status(404).json({
        status: "fail",
        message: `No recipe found with ID: ${req.params.id}`,
      });
    }

    res.status(200).json({
      status: "success",
      data: recipe,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/recipes
const createRecipe = async (req, res, next) => {
  try {
    const newRecipe = await recipeService.createRecipe(req.body);

    res.status(201).json({
      status: "success",
      data: newRecipe,
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/recipes/:id
const updateRecipe = async (req, res, next) => {
  try {
    const updatedRecipe = await recipeService.updateRecipe(
      req.params.id,
      req.body
    );

    if (!updatedRecipe) {
      return res.status(404).json({
        status: "fail",
        message: `No recipe found with ID: ${req.params.id}`,
      });
    }

    res.status(200).json({
      status: "success",
      data: updatedRecipe,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/recipes/:id
const deleteRecipe = async (req, res, next) => {
  try {
    const deletedRecipe = await recipeService.deleteRecipe(req.params.id);

    if (!deletedRecipe) {
      return res.status(404).json({
        status: "fail",
        message: `No recipe found with ID: ${req.params.id}`,
      });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
};