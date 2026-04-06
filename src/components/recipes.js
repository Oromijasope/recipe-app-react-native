import React from "react";
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from "react-native";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import { useNavigation } from "@react-navigation/native";

export default function Recipe({ foods }) {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View testID="recipesDisplay">
        <FlatList
          data={foods || []} // Safety: Default to empty array
          numColumns={2}
          // FIX: Added optional chaining (?.) and a fallback index to prevent the 'toString' crash
          keyExtractor={(item, index) => item?.id?.toString() || index.toString()}
          scrollEnabled={false} 
          columnWrapperStyle={styles.row}
          renderItem={({ item, index }) => {
             // Safety: If for some reason the item is null, don't render the card
             if (!item) return null;
             
             return (
               <ArticleCard item={item} index={index} navigation={navigation} />
             );
          }}
        />
      </View>
    </View>
  );
}

const ArticleCard = ({ item, index, navigation }) => {
  return (
    <View testID="articleDisplay" style={styles.cardWrapper}>
      <TouchableOpacity
        onPress={() => navigation.navigate("RecipeDetail", { ...item })}
        style={styles.touchable}
      >
        <Image 
          source={{ uri: item.recipeImage }} 
          style={styles.recipeImage} 
        />
        <Text style={styles.recipeName}>
          {item.recipeName?.length > 20 ? item.recipeName.slice(0, 20) + "..." : item.recipeName}
        </Text>
        <Text style={styles.recipeDescription} numberOfLines={2}>
          {item.recipeInstructions}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: wp(4),
    marginTop: hp(2),
  },
  row: {
    justifyContent: 'space-between',
  },
  cardWrapper: {
    flex: 1,
    marginBottom: hp(2),
    paddingHorizontal: wp(1),
  },
  touchable: {
    width: '100%',
    alignItems: 'center',
  },
  recipeImage: {
    width: wp(44), 
    height: hp(20),
    borderRadius: 35,
    backgroundColor: "rgba(0, 0, 0, 0.05)",
  },
  recipeName: {
    fontSize: hp(1.8),
    fontWeight: "600",
    color: "#52525B",
    marginTop: hp(0.5),
    textAlign: 'center',
  },
  recipeDescription: {
    fontSize: hp(1.4),
    color: "#6B7280",
    textAlign: 'center',
  },
});