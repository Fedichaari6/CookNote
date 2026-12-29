import { useEffect, useMemo, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { AppText, Button, Chip, IconButton } from '@/components/atoms';
import { FormField, Stepper } from '@/components/molecules';
import { IngredientsEditor, PhotoPicker, StepsEditor } from '@/components/organisms';
import { AppLayout } from '@/components/templates';
import type { MyRecipesStackScreenProps } from '@/navigation/types';
import { getErrorMessage } from '@/repositories/errors';
import { persistPhoto, pickImage } from '@/services/media';
import { useMyRecipes, useRecipesStore } from '@/store/useRecipesStore';
import { spacing } from '@/theme';
import type { Recipe } from '@/types';
import { createId } from '@/utils/id';
import { CATEGORIES, CATEGORY_META, DIFFICULTIES, DIFFICULTY_LABELS } from '@/utils/recipeMeta';
import {
  validateRecipeForm,
  type IngredientDraft,
  type RecipeFormValues,
  type StepDraft,
} from '@/utils/validators';

type Props = MyRecipesStackScreenProps<'RecipeForm'>;

const newIngredient = (): IngredientDraft => ({ key: createId('i'), name: '', quantity: '', unit: '' });
const newStep = (): StepDraft => ({ key: createId('e'), text: '' });

const EMPTY_FORM = (): RecipeFormValues => ({
  title: '',
  category: 'plat',
  difficulty: 'facile',
  durationMin: '',
  servings: 2,
  image: null,
  ingredients: [newIngredient()],
  steps: [newStep()],
});

// Recipe -> valeurs du formulaire (les nombres deviennent du texte).
const toFormValues = (recipe: Recipe): RecipeFormValues => ({
  title: recipe.title,
  category: recipe.category,
  difficulty: recipe.difficulty,
  durationMin: String(recipe.durationMin),
  servings: recipe.servings,
  image: recipe.image,
  ingredients: recipe.ingredients.map((ingredient) => ({
    key: createId('i'),
    name: ingredient.name,
    quantity: String(ingredient.quantity),
    unit: ingredient.unit,
  })),
  steps: recipe.steps.map((text) => ({ key: createId('e'), text })),
});

export function RecipeFormScreen({ route, navigation }: Props) {
  const myRecipes = useMyRecipes();
  const addRecipe = useRecipesStore((state) => state.addRecipe);
  const updateRecipe = useRecipesStore((state) => state.updateRecipe);

  // Lu une seule fois : le retour de la caméra remplace les paramètres de la route.
  const [editingId] = useState(route.params?.recipeId);
  const [values, setValues] = useState<RecipeFormValues>(() => {
    const existing = myRecipes.find((recipe) => recipe.id === editingId);
    return existing !== undefined ? toFormValues(existing) : EMPTY_FORM();
  });
  const [submitted, setSubmitted] = useState(false);
  const [photoBusy, setPhotoBusy] = useState(false);

  // Photo prise avec la caméra : déjà copiée dans Documents par RecipeCameraScreen.
  const photoUri = route.params?.photoUri;
  useEffect(() => {
    if (photoUri !== undefined) {
      setValues((previous) => ({ ...previous, image: photoUri }));
    }
  }, [photoUri]);

  // Validation recalculée à chaque modification, affichée après le 1er envoi.
  const validation = useMemo(() => validateRecipeForm(values), [values]);
  const errors = submitted && !validation.ok ? validation.errors : null;

  const update = (changes: Partial<RecipeFormValues>) =>
    setValues((previous) => ({ ...previous, ...changes }));

  async function handlePickFromGallery() {
    setPhotoBusy(true);
    try {
      const picked = await pickImage();
      if (picked !== null) {
        update({ image: await persistPhoto(picked.uri, 'recipe') });
      }
    } catch (error) {
      Alert.alert('Galerie', getErrorMessage(error));
    } finally {
      setPhotoBusy(false);
    }
  }

  function handleSave() {
    setSubmitted(true);
    if (!validation.ok) {
      Alert.alert('Formulaire incomplet', 'Corrigez les champs signalés en rouge.');
      return;
    }
    if (editingId !== undefined) {
      updateRecipe(editingId, validation.value);
      navigation.goBack();
    } else {
      const recipe = addRecipe(validation.value);
      // replace : le formulaire est remplacé par le détail (pas de retour vers un formulaire vide).
      navigation.replace('RecipeDetail', { recipeId: recipe.id });
    }
  }

  return (
    <AppLayout
      title={editingId !== undefined ? 'Modifier la recette' : 'Nouvelle recette'}
      safeEdges={['top']}
      headerLeft={
        <IconButton icon="back" accessibilityLabel="Retour" onPress={() => navigation.goBack()} />
      }
    >
      <FormField
        label="Titre"
        value={values.title}
        onChangeText={(title) => update({ title })}
        placeholder="Ex. Pâtes à la crème"
        error={errors?.title}
      />

      <View style={styles.group}>
        <AppText variant="label">Catégorie</AppText>
        <View style={styles.chips}>
          {CATEGORIES.map((category) => (
            <Chip
              key={category}
              label={`${CATEGORY_META[category].emoji} ${CATEGORY_META[category].label}`}
              selected={values.category === category}
              onPress={() => update({ category })}
            />
          ))}
        </View>
      </View>

      <View style={styles.group}>
        <AppText variant="label">Difficulté</AppText>
        <View style={styles.chips}>
          {DIFFICULTIES.map((difficulty) => (
            <Chip
              key={difficulty}
              label={DIFFICULTY_LABELS[difficulty]}
              selected={values.difficulty === difficulty}
              onPress={() => update({ difficulty })}
            />
          ))}
        </View>
      </View>

      <FormField
        label="Durée (minutes)"
        value={values.durationMin}
        onChangeText={(durationMin) => update({ durationMin })}
        keyboardType="number-pad"
        placeholder="Ex. 25"
        error={errors?.durationMin}
      />

      <Stepper
        label="Personnes"
        value={values.servings}
        min={1}
        max={8}
        onChange={(servings) => update({ servings })}
      />

      <IngredientsEditor
        rows={values.ingredients}
        error={errors?.ingredients}
        rowErrors={errors?.ingredientRows ?? {}}
        onChangeRow={(key, changes) =>
          update({
            ingredients: values.ingredients.map((row) =>
              row.key === key ? { ...row, ...changes } : row,
            ),
          })
        }
        onAddRow={() => update({ ingredients: [...values.ingredients, newIngredient()] })}
        onRemoveRow={(key) =>
          update({ ingredients: values.ingredients.filter((row) => row.key !== key) })
        }
      />

      <StepsEditor
        rows={values.steps}
        error={errors?.steps}
        onChangeRow={(key, text) =>
          update({ steps: values.steps.map((row) => (row.key === key ? { ...row, text } : row)) })
        }
        onAddRow={() => update({ steps: [...values.steps, newStep()] })}
        onRemoveRow={(key) => update({ steps: values.steps.filter((row) => row.key !== key) })}
      />

      <PhotoPicker
        uri={values.image !== null && values.image.startsWith('file://') ? values.image : null}
        busy={photoBusy}
        onTakePhoto={() => navigation.navigate('RecipeCamera')}
        onPickFromGallery={() => void handlePickFromGallery()}
        onRemove={() => update({ image: null })}
      />

      <Button label="Enregistrer" onPress={handleSave} />
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  group: { gap: spacing.xs },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
