import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { useNavigation, useRoute } from "@react-navigation/native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../redux/favoritesSlice";

export default function CustomRecipesScreen() {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const route = useRoute();

  // Retrieve the recipe and index passed from the previous screen
  const { recipe, index } = route.params || {}; 
  
  const favoriteRecipe = useSelector(
    (state) => state.favorites.favoriterecipes
  );
  
  // Logic: Check if the current recipe is in the list of favorites
  const isFavourite = favoriteRecipe?.some(
    (fav) => fav.idFood === recipe?.idFood || fav.title === recipe?.title
  );

  if (!recipe) {
    return (
      <View style={styles.container}>
        <Text style={styles.recipeTitle}>No Recipe Details Available</Text>
      </View>
    );
  }

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(recipe)); 
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent} 
      testID="scrollContent"
    >
      {/* Recipe Image Container */}
      <View style={styles.imageContainer} testID="imageContainer">
        {recipe.image && (
          <Image 
            source={{ uri: recipe.image }} 
            // height logic: hp(25) if index % 3 is 0, else hp(35)
            style={[
              styles.recipeImage, 
              { height: index % 3 === 0 ? hp(25) : hp(35) }
            ]} 
          />
        )}
      </View>

      {/* Top Buttons Container */}
      <View
        style={styles.topButtonsContainer} testID="topButtonsContainer"
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          {/* Labeled "Go Back" per instructions */}
          <Text style={styles.buttonText}>Go Back</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleToggleFavorite}
          style={styles.favoriteButton}
        >
          <Text style={styles.heartIcon}>{isFavourite ? "♥" : "♡"}</Text>
        </TouchableOpacity>
      </View>

      {/* Recipe Details Section */}
      <View style={styles.contentContainer} testID="contentContainer">
        <Text style={styles.recipeTitle}>{recipe.title}</Text>
        
        <View style={styles.sectionContainer}>
          {/* Display "Content" header and then the description */}
          <Text style={styles.sectionTitle}>Content</Text>
          <Text style={styles.contentText}>{recipe.description}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  imageContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
  recipeImage: {
    width: wp(100), // Adjusted to fill width like the instructions suggest
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  contentContainer: {
    paddingHorizontal: wp(4),
    paddingTop: hp(4),
  },
  recipeTitle: {
    fontSize: hp(3.5),
    fontWeight: "bold",
    color: "#4B5563",
    marginBottom: hp(2),
  },
  sectionContainer: {
    marginBottom: hp(2),
  },
  sectionTitle: {
    fontSize: hp(2.5),
    fontWeight: "bold",
    color: "#4B5563",
    marginBottom: hp(1),
  },
  topButtonsContainer: {
    width: "100%",
    position: "absolute",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: hp(4),
  },
  backButton: {
    padding: 10,
    borderRadius: 20,
    marginLeft: wp(5),
    backgroundColor: "white",
    elevation: 2,
  },
  buttonText: {
    fontWeight: "bold",
    color: "#333",
  },
  favoriteButton: {
    padding: 10,
    borderRadius: 20,
    marginRight: wp(5),
    backgroundColor: "white",
    elevation: 2,
  },
  heartIcon: {
    fontSize: hp(2.5),
    color: "red",
  },
  contentText: {
    fontSize: hp(2),
    color: "#4B5563",
    lineHeight: hp(3),
  },
});