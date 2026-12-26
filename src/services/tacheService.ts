import { apiRequest } from "./api";
import { Tache } from "../types/Tache";

export function getTaches(): Promise<Tache[]> {
  return apiRequest("/taches");
}
export function getTache(id: string): Promise<Tache> {
  return apiRequest(`/taches/${id}`);
}
export function ajouterTache(
  tache: Omit<Tache, "id">
): Promise<Tache> {
  return apiRequest("/taches", {
    method: "POST",
    body: JSON.stringify(tache)
  });
}

export function modifierTache(
  id: string,
  tache: Partial<Tache>
): Promise<Tache> {
  return apiRequest(`/taches/${id}`, {
    method: "PUT",
    body: JSON.stringify(tache)
  });
}

export function supprimerTache(id: string) {
  return apiRequest(`/taches/${id}`, {
    method: "DELETE"
  });
}
