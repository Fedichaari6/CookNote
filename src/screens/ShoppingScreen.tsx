import { useMemo } from 'react';
import { Alert, SectionList, StyleSheet, View } from 'react-native';
import { AppText, Button, IconButton, Separator } from '@/components/atoms';
import { ShoppingItemRow } from '@/components/molecules';
import { StatusView } from '@/components/organisms';
import { AppLayout } from '@/components/templates';
import type { AppTabScreenProps } from '@/navigation/types';
import {
  groupByRecipe,
  useShoppingActions,
  useShoppingItems,
  useShoppingProgress,
} from '@/store/useShoppingStore';
import { spacing, useTheme } from '@/theme';

type Props = AppTabScreenProps<'ShoppingTab'>;

export function ShoppingScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const items = useShoppingItems();
  // Compteur dérivé calculé par un sélecteur Zustand.
  const { bought, total } = useShoppingProgress();
  const { toggleItem, removeChecked, clearAll } = useShoppingActions();

  // Une section par recette pour la SectionList.
  const sections = useMemo(() => groupByRecipe(items), [items]);

  function confirmClearAll() {
    Alert.alert('Tout vider', 'Supprimer tous les articles de la liste ?', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Vider', style: 'destructive', onPress: clearAll },
    ]);
  }

  return (
    <AppLayout
      title="Liste de courses"
      scrollable={false}
      safeEdges={['top']}
      headerLeft={
        <IconButton icon="user" accessibilityLabel="Profil" onPress={() => navigation.navigate('Profile')} />
      }
    >
      <View style={[styles.progress, { backgroundColor: colors.primarySoft }]}>
        <AppText variant="subtitle" align="center">
          {bought} / {total} articles achetés
        </AppText>
      </View>

      {total === 0 ? (
        <StatusView
          kind="empty"
          icon="cart"
          message="Votre liste est vide. Ajoutez les ingrédients d'une recette depuis son détail."
        />
      ) : (
        <>
          <SectionList
            sections={sections}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <ShoppingItemRow item={item} onToggle={toggleItem} />}
            renderSectionHeader={({ section }) => (
              <AppText variant="subtitle" style={[styles.sectionHeader, { backgroundColor: colors.background }]}>
                🍽️ {section.title}
              </AppText>
            )}
            ItemSeparatorComponent={Separator}
            contentContainerStyle={styles.list}
            stickySectionHeadersEnabled
          />
          <View style={styles.actions}>
            <View style={styles.flex}>
              <Button
                label="Supprimer les cochés"
                variant="secondary"
                size="sm"
                disabled={bought === 0}
                onPress={removeChecked}
              />
            </View>
            <View style={styles.flex}>
              <Button label="Tout vider" variant="danger" size="sm" onPress={confirmClearAll} />
            </View>
          </View>
        </>
      )}
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  progress: { padding: spacing.md, borderRadius: 12 },
  list: { paddingBottom: spacing.md },
  sectionHeader: { paddingVertical: spacing.sm },
  actions: { flexDirection: 'row', gap: spacing.sm },
  flex: { flex: 1 },
});
