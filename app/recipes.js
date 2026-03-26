import { useLocalSearchParams } from 'expo-router';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../src/theme/colors';

export default function RecipeScreen() {
  const { recipesData } = useLocalSearchParams();
  
  
  const recipes = recipesData ? JSON.parse(recipesData) : [];

  const renderRecipeCard = ({ item }) => (
    <TouchableOpacity style={styles.card} activeOpacity={0.8}>
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      
      <View style={styles.cardContent}>
        <Text style={styles.recipeTitle} numberOfLines={2}>{item.title}</Text>
        
        {/* --- What you have (Sage Green) --- */}
        <View style={styles.ingredientSection}>
          <Text style={styles.sectionHeader}>What you have:</Text>
          <View style={styles.chipContainer}>
            {item.usedIngredients.map((ing, index) => (
              <View key={`used-${index}`} style={[styles.chip, styles.usedChip]}>
                <Text style={styles.usedChipText}>{ing.name}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* --- What you need (Terracotta Accent) --- */}
        {item.missedIngredientCount > 0 && (
          <View style={styles.ingredientSection}>
            <Text style={styles.sectionHeader}>What you need:</Text>
            <View style={styles.chipContainer}>
              {item.missedIngredients.map((ing, index) => (
                <View key={`missed-${index}`} style={[styles.chip, styles.missedChip]}>
                  <Text style={styles.missedChipText}>{ing.name}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {recipes.length > 0 ? (
        <FlatList
          data={recipes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderRecipeCard}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>No recipes found. Try another photo!</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: colors.background 
  },
  listContainer: { 
    padding: 20, 
    gap: 24 
  },
  card: { 
    backgroundColor: colors.card, 
    borderRadius: 20, 
    overflow: 'hidden', 
    shadowColor: colors.text, 
    shadowOffset: { width: 0, height: 6 }, 
    shadowOpacity: 0.08, 
    shadowRadius: 16, 
    elevation: 4,
    borderWidth: 1,
    borderColor: 'rgba(143, 170, 145, 0.1)' 
  },
  cardImage: { 
    width: '100%', 
    height: 200 
  },
  cardContent: { 
    padding: 20 
  },
  recipeTitle: { 
    fontSize: 20, 
    fontWeight: '700', 
    color: colors.text, 
    marginBottom: 16,
    lineHeight: 26
  },
  ingredientSection: {
    marginBottom: 12,
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textLight,
    marginBottom: 8,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  
 
  usedChip: {
    backgroundColor: 'rgba(143, 170, 145, 0.15)', 
  },
  usedChipText: {
    color: colors.primaryDark,
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  missedChip: {
    backgroundColor: 'rgba(230, 161, 118, 0.15)', // Light transparent Terracotta
  },
  missedChipText: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyStateText: {
    fontSize: 16,
    color: colors.textLight,
    textAlign: 'center',
    lineHeight: 24,
  }
});