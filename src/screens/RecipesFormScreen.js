import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet } from "react-native";
import React, { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";

export default function RecipesFormScreen({ route, navigation }) {
  const { recipeToEdit, recipeIndex, onrecipeEdited } = route.params || {};
  const [title, setTitle] = useState(recipeToEdit ? recipeToEdit.title : "");
  const [image, setImage] = useState(recipeToEdit ? recipeToEdit.image : "");
  const [description, setDescription] = useState(
    recipeToEdit ? recipeToEdit.description : ""
  );

  const saverecipe = async () => {
    try {
      // 1. Initialize a new recipe object
      const newrecipe = { title, image, description };

      // 2. Retrieve existing recipes from AsyncStorage
      const storedData = await AsyncStorage.getItem("customrecipes");
      let recipes = storedData ? JSON.parse(storedData) : [];

      // 3. Update or add a recipe
      if (recipeToEdit !== undefined && recipeIndex !== undefined) {
        // If editing, update the specific recipe at the index
        recipes[recipeIndex] = newrecipe;
        
        // Handle callback to notify parent component
        if (onrecipeEdited) onrecipeEdited();
      } else {
        // If adding a new recipe, push to the array
        recipes.push(newrecipe);
      }

      // 4. Save the updated array back to storage
      await AsyncStorage.setItem("customrecipes", JSON.stringify(recipes));

      // 5. Navigate back once successful
      navigation.goBack();
    } catch (error) {
      // 6. Error handling: log any errors that occur
      console.error("Error saving recipe:", error);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />
      <TextInput
        placeholder="Image URL"
        value={image}
        onChangeText={setImage}
        style={styles.input}
      />
      {image ? (
        <Image source={{ uri: image }} style={styles.image} />
      ) : (
        <Text style={styles.imagePlaceholder}>Upload Image URL</Text>
      )}
      <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        multiline={true}
        numberOfLines={4}
        style={[styles.input, { height: hp(20), textAlignVertical: "top" }]}
      />
      <TouchableOpacity onPress={saverecipe} style={styles.saveButton}>
        <Text style={styles.saveButtonText}>Save recipe</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: wp(4),
  },
  input: {
    marginTop: hp(4),
    borderWidth: 1,
    borderColor: "#ddd",
    padding: wp(2), // Increased padding for better text visibility
    marginVertical: hp(1),
  },
  image: {
    width: 300,
    height: 200,
    margin: wp(2),
    alignSelf: 'center'
  },
  imagePlaceholder: {
    height: hp(20),
    justifyContent: "center",
    alignItems: "center",
    marginVertical: hp(1),
    borderWidth: 1,
    borderColor: "#ddd",
    textAlign: "center",
    padding: wp(2),
    textAlignVertical: 'center'
  },
  saveButton: {
    backgroundColor: "#4F75FF",
    padding: wp(4), // Increased padding for a better button hit-area
    alignItems: "center",
    borderRadius: 5,
    marginTop: hp(2),
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: hp(2)
  },
});