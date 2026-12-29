import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MyRecipesScreen } from '@/screens/MyRecipesScreen';
import { RecipeCameraScreen } from '@/screens/RecipeCameraScreen';
import { RecipeDetailScreen } from '@/screens/RecipeDetailScreen';
import { RecipeFormScreen } from '@/screens/RecipeFormScreen';
import type { MyRecipesStackParamList } from './types';

const Stack = createNativeStackNavigator<MyRecipesStackParamList>();

// Onglet Mes recettes : Liste -> Formulaire -> Détail (+ caméra en plein écran).
export function MyRecipesStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MyRecipes" component={MyRecipesScreen} />
      <Stack.Screen name="RecipeForm" component={RecipeFormScreen} />
      <Stack.Screen name="RecipeDetail" component={RecipeDetailScreen} />
      <Stack.Screen
        name="RecipeCamera"
        component={RecipeCameraScreen}
        options={{ presentation: 'fullScreenModal' }}
      />
    </Stack.Navigator>
  );
}
