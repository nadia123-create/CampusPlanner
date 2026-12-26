export type Priorite =
  | "Haute"
  | "Moyenne"
  | "Basse";

export type Statut =
  | "a_faire"
  | "en_cours"
  | "terminee";

export interface Tache {
  id: string;
  titre: string;
  description: string;
  categorie: string;
  dateEcheance: string;
  priorite: Priorite;
  statut: Statut;
}