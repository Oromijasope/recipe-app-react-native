import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  favoriterecipes: [], // Array that stores articles marked as favorites
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    // Reducer that toggles an recipe in or out of the favoriterecipes array
    toggleFavorite: (state, action) => {
      const recipe = action.payload;
      // Check if the food from action.payload already exists by comparing idFood
      const index = state.favoriterecipes.findIndex(
        (item) => item.idFood === recipe.idFood
      );

      if (index >= 0) {
        // If it exists, the item is removed (unfavorited)
        state.favoriterecipes.splice(index, 1);
      } else {
        // If it does not exist, add the item to the favorites list
        state.favoriterecipes.push(recipe);
      }
    },
  },
});

// Export the action to be used for dispatching changes in favorite status
export const { toggleFavorite } = favoritesSlice.actions;

// Export the reducer function to handle state changes
export default favoritesSlice.reducer;