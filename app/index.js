import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { processPantryImage } from '../src/services/api';
import { colors } from '../src/theme/colors';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [image, setImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // --- NEW: Camera Function ---
  const takePhoto = async () => {
    // 1. Ask for camera permissions
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();

    if (permissionResult.granted === false) {
      Alert.alert("Permission Required", "Please allow camera access in your device settings to take a photo of your fridge.");
      return;
    }

    // 2. Launch the native camera
    let result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
      base64: true,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

  // --- EXISTING: Gallery Function ---
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
      base64: true,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setIsAnalyzing(true);
    
    try {
      const recipes = await processPantryImage(image.base64);
      setIsAnalyzing(false);
      
      router.push({
        pathname: "/recipes",
        params: { recipesData: JSON.stringify(recipes) }
      });
    } catch (error) {
      setIsAnalyzing(false);
      Alert.alert("Oops!", "Couldn't analyze the image. Please try again.");
    }
  };

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <View style={styles.header}>
        <Text style={styles.title}>What's in your fridge?</Text>
        <Text style={styles.subtitle}>Snap a photo of your ingredients and let AI do the cooking.</Text>
      </View>

      <View style={styles.imageContainer}>
        {image ? (
          <Image source={{ uri: image.uri }} style={styles.image} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>No image selected</Text>
          </View>
        )}
      </View>

      <View style={styles.buttonContainer}>
        {/* --- UPDATED: Side-by-side layout for photo options --- */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={[styles.outlineButton, styles.halfButton]} onPress={takePhoto} disabled={isAnalyzing}>
            <Text style={styles.outlineButtonText}>📷 Camera</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.outlineButton, styles.halfButton]} onPress={pickImage} disabled={isAnalyzing}>
            <Text style={styles.outlineButtonText}>🖼️ Gallery</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={[styles.primaryButton, (!image || isAnalyzing) && styles.disabledButton]} 
          onPress={handleAnalyze}
          disabled={!image || isAnalyzing}
        >
          {isAnalyzing ? (
            <ActivityIndicator color={colors.card} />
          ) : (
            <Text style={styles.primaryButtonText}>Find Recipes</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: colors.background, justifyContent: 'space-between' },
  header: { marginTop: 20 },
  title: { fontSize: 28, fontWeight: '700', color: colors.text, marginBottom: 8 },
  subtitle: { fontSize: 16, color: colors.textLight, lineHeight: 24 },
  imageContainer: { flex: 1, marginVertical: 32, borderRadius: 20, overflow: 'hidden', backgroundColor: colors.card, shadowColor: colors.text, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 },
  image: { width: '100%', height: '100%' },
  placeholder: { flex: 1, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#E2E8E3', borderStyle: 'dashed', borderRadius: 20 },
  placeholderText: { color: colors.textLight, fontSize: 16 },
  buttonContainer: { gap: 16 },
  
  // --- NEW STYLES FOR THE ROW LAYOUT ---
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  halfButton: {
    flex: 1, 
  },
  
  primaryButton: { backgroundColor: colors.primary, paddingVertical: 18, borderRadius: 14, alignItems: 'center' },
  primaryButtonText: { color: colors.card, fontSize: 18, fontWeight: '600' },
  outlineButton: { backgroundColor: 'transparent', paddingVertical: 18, borderRadius: 14, alignItems: 'center', borderWidth: 2, borderColor: colors.primary },
  outlineButtonText: { color: colors.primary, fontSize: 16, fontWeight: '600' },
  disabledButton: { backgroundColor: colors.primaryDark, opacity: 0.6 }
});