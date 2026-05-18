const Recipe = require("../models/recipe.model");

// Get all recipes — filter by category if provided
const getAllRecipes = async (filterParams) => {
  const filter = {};

  if (filterParams.category) {
    filter.category = filterParams.category;
  }

  const recipes = await Recipe.find(filter).sort({ createdAt: -1 });
  return recipes;
};

// Get a single recipe by ID
const getRecipeById = async (recipeId) => {
  const recipe = await Recipe.findById(recipeId);
  return recipe;
};

// Create a new recipe
const createRecipe = async (recipeData) => {
  if (recipeData.cookingTime && recipeData.cookingTime <= 0) {
    throw new Error("Cooking time must be a positive number");
  }

  const newRecipe = await Recipe.create(recipeData);
  return newRecipe;
};

// Update specific fields of a recipe
const updateRecipe = async (recipeId, updateData) => {
  if (updateData.cookingTime !== undefined && updateData.cookingTime <= 0) {
    throw new Error("Cooking time must be a positive number");
  }

  const updatedRecipe = await Recipe.findByIdAndUpdate(
    recipeId,
    updateData,
    { new: true, runValidators: true }
  );

  return updatedRecipe;
};

// Delete a recipe by ID
const deleteRecipe = async (recipeId) => {
  const deletedRecipe = await Recipe.findByIdAndDelete(recipeId);
  return deletedRecipe;
};

module.exports = {
  getAllRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
};