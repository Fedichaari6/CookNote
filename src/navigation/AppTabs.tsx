import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { useTheme } from '@/theme';
import { ShoppingScreen } from '@/screens/ShoppingScreen';
import { DiscoverStack } from './DiscoverStack';
import { JournalStack } from './JournalStack';
import { MyRecipesStack } from './MyRecipesStack';
import type { AppTabParamList } from './types';

const Tab = createBottomTabNavigator<AppTabParamList>();

type TabConfig = { title: string; icon: string };

// Record<keyof AppTabParamList, ...> : chaque onglet doit avoir son titre et son icône.
const TABS: Record<keyof AppTabParamList, TabConfig> = {
  DiscoverTab: { title: 'Découvrir', icon: '🔍' },
  MyRecipesTab: { title: 'Mes recettes', icon: '📖' },
  ShoppingTab: { title: 'Courses', icon: '🛒' },
  JournalTab: { title: 'Carnet', icon: '📒' },
};

// Espace privé : 4 onglets, dont 3 contiennent une stack imbriquée.
export function AppTabs() {
  const { colors } = useTheme();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        title: TABS[route.name].title,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        tabBarIcon: ({ focused, size }) => (
          <Text style={{ fontSize: size - 4, opacity: focused ? 1 : 0.5 }}>
            {TABS[route.name].icon}
          </Text>
        ),
      })}
    >
      <Tab.Screen name="DiscoverTab" component={DiscoverStack} />
      <Tab.Screen name="MyRecipesTab" component={MyRecipesStack} />
      <Tab.Screen name="ShoppingTab" component={ShoppingScreen} />
      <Tab.Screen name="JournalTab" component={JournalStack} />
    </Tab.Navigator>
  );
}
