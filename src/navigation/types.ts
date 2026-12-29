import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { Category, JournalEntry, Recipe } from '@/types';

/* ---------- Listes d'écrans et paramètres (ParamLists) ---------- */

// Paramètres du détail recette : partagés par les stacks Découvrir et Mes recettes.
export type RecipeDetailParams = { recipeId: Recipe['id'] };

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type DiscoverStackParamList = {
  Discover: undefined;
  Category: { category: Category };
  RecipeDetail: RecipeDetailParams;
};

export type MyRecipesStackParamList = {
  MyRecipes: undefined;
  // recipeId : modification ; photoUri : photo renvoyée par la caméra.
  RecipeForm: { recipeId?: Recipe['id']; photoUri?: string } | undefined;
  RecipeDetail: RecipeDetailParams;
  RecipeCamera: undefined;
};

export type JournalStackParamList = {
  Journal: undefined;
  JournalNew: { photoUri?: string; scannedRecipeId?: Recipe['id'] } | undefined;
  JournalDetail: { entryId: JournalEntry['id'] };
  JournalCamera: undefined;
  ScanQr: undefined;
};

export type AppTabParamList = {
  DiscoverTab: NavigatorScreenParams<DiscoverStackParamList>;
  MyRecipesTab: NavigatorScreenParams<MyRecipesStackParamList>;
  ShoppingTab: undefined;
  JournalTab: NavigatorScreenParams<JournalStackParamList>;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  App: NavigatorScreenParams<AppTabParamList>;
  Profile: undefined;
};

/* ---------- Props typées des écrans ---------- */

export type RootStackScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>;

export type AuthStackScreenProps<T extends keyof AuthStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<AuthStackParamList, T>,
  RootStackScreenProps<keyof RootStackParamList>
>;

// CompositeScreenProps : un écran d'un onglet peut aussi ouvrir Profile (stack racine).
export type AppTabScreenProps<T extends keyof AppTabParamList> = CompositeScreenProps<
  BottomTabScreenProps<AppTabParamList, T>,
  RootStackScreenProps<keyof RootStackParamList>
>;

export type DiscoverStackScreenProps<T extends keyof DiscoverStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<DiscoverStackParamList, T>,
  AppTabScreenProps<keyof AppTabParamList>
>;

export type MyRecipesStackScreenProps<T extends keyof MyRecipesStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<MyRecipesStackParamList, T>,
    AppTabScreenProps<keyof AppTabParamList>
  >;

export type JournalStackScreenProps<T extends keyof JournalStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<JournalStackParamList, T>,
  AppTabScreenProps<keyof AppTabParamList>
>;

// declare global : useNavigation() est typé automatiquement partout.
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace ReactNavigation {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface RootParamList extends RootStackParamList {}
  }
}
