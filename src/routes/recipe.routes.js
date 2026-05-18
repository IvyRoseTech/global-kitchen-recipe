const express = require("express");
const router = express.Router();
const recipeController = require("../controllers/recipe.controller");

// GET all recipes + POST new recipe
router.route("/")
  .get(recipeController.getAllRecipes)
  .post(recipeController.createRecipe);

// GET one + UPDATE one + DELETE one
router.route("/:id")
  .get(recipeController.getRecipeById)
  .patch(recipeController.updateRecipe)
  .delete(recipeController.deleteRecipe);

module.exports = router;