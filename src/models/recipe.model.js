const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Recipe must have a title"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },

    ingredients: {
      type: [String],
      required: [true, "Ingredients are required"],
      validate: {
        validator: function (arr) {
          return arr.length > 0;
        },
        message: "A recipe must have at least one ingredient",
      },
    },

    instructions: {
      type: String,
      required: [true, "Instructions are required"],
      trim: true,
    },

    cookingTime: {
      type: Number,
      required: [true, "Cooking time is required"],
      min: [1, "Cooking time must be at least 1 minute"],
    },

    difficulty: {
      type: String,
      required: [true, "Difficulty level is required"],
      enum: {
        values: ["Easy", "Medium", "Hard"],
        message: "Difficulty must be Easy, Medium, or Hard",
      },
    },

    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
      enum: {
        values: ["Breakfast", "Lunch", "Dinner", "Dessert", "Snack", "Beverage"],
        message: "Invalid category",
      },
    },
  },
  {
    timestamps: true,
  }
);

// Index on category for faster filtering
recipeSchema.index({ category: 1 });

// Index on title for faster searching
recipeSchema.index({ title: "text" });

const Recipe = mongoose.model("Recipe", recipeSchema);

module.exports = Recipe;