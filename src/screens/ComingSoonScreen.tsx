import { useNavigation } from '@react-navigation/native';
import { Button } from '@/components/atoms';
import { StatusView } from '@/components/organisms';
import { AppLayout } from '@/components/templates';

type ComingSoonScreenProps = {
  title: string;
  part: number;
};

// Écran provisoire : la navigation est complète dès la partie 2,
// chaque écran est réalisé dans une partie suivante.
export function ComingSoonScreen({ title, part }: ComingSoonScreenProps) {
  const navigation = useNavigation();
  return (
    <AppLayout title={title} safeEdges={['top']}>
      <StatusView kind="empty" icon="chef" message={`Écran en construction (partie ${part}).`} />
      <Button label="Ouvrir le profil" variant="secondary" onPress={() => navigation.navigate('Profile')} />
    </AppLayout>
  );
}
