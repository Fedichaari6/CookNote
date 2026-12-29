// Types communs renvoyés par les services : les écrans ne dépendent d'aucune bibliothèque.
export type PickedImage = {
  uri: string;
  name: string;
  mimeType: string;
  width: number;
  height: number;
};
