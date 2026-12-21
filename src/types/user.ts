export interface User {
  readonly id: string;
  name: string;
  email: string;
}

// Compte stocké sur le téléphone : le mot de passe n'est jamais gardé en clair.
export interface Account extends User {
  passwordHash: string;
  salt: string;
  createdAt: string;
}
