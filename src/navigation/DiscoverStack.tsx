import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CategoryScreen } from '@/screens/CategoryScreen';
import { DiscoverScreen } from '@/screens/DiscoverScreen';
import { RecipeDetailScreen } from '@/screens/RecipeDetailScreen';
import type { DiscoverStackParamList } from './types';

const Stack = createNativeStackNavigator<DiscoverStackParamList>();

// Onglet Découvrir : Découvrir -> Catégorie -> Détail recette.
export function DiscoverStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Discover" component={DiscoverScreen} />
      <Stack.Screen name="Category" component={CategoryScreen} />
      <Stack.Screen name="RecipeDetail" component={RecipeDetailScreen} />
    </Stack.Navigator>
  );
}
