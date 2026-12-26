
import { useCallback, useState } from "react";

import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useFocusEffect } from "expo-router";

import CarteTache from "../../components/CarteTache";
import ErreurReseau from "../../components/ErreurReseau";
import EtatVide from "../../components/EtatVide";

import { getTaches } from "../../services/tacheService";

import type { Tache } from "../../types/Task";

export default function Echeances() {
  const [taches, setTaches] = useState<Tache[]>([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(false);

  // Obtenir la date actuelle au format AAAA-MM-JJ
  function obtenirDateAujourdhui(): string {
    const maintenant = new Date();

    const annee = maintenant.getFullYear();
    const mois = String(maintenant.getMonth() + 1).padStart(2, "0");
    const jour = String(maintenant.getDate()).padStart(2, "0");

    return `${annee}-${mois}-${jour}`;
  }

  // Vérifier si une tâche est en retard
  function estEnRetard(tache: Tache): boolean {
    return (
      tache.statut !== "terminee" &&
      tache.dateEcheance < obtenirDateAujourdhui()
    );
  }

  // Charger et trier les échéances
  async function chargerEcheances() {
    try {
      setErreur(false);
      setChargement(true);

      const donnees = await getTaches();

      if (!Array.isArray(donnees)) {
        throw new Error("Réponse invalide du serveur.");
      }

      const triees = [...donnees].sort(
        (a, b) =>
          a.dateEcheance.localeCompare(b.dateEcheance)
      );

      setTaches(triees);

    } catch (error) {
      console.error("Erreur chargement échéances :", error);
      setErreur(true);

    } finally {
      setChargement(false);
    }
  }

  // Actualiser à chaque ouverture de la page
  useFocusEffect(
    useCallback(() => {
      chargerEcheances();
    }, [])
  );

  // Chargement
  if (chargement) {
    return (
      <View style={styles.centre}>
        <ActivityIndicator size="large" color="#003796" />

        <Text style={styles.message}>
          Chargement des échéances...
        </Text>
      </View>
    );
  }

  // Erreur réseau
  if (erreur) {
    return (
      <View style={styles.centre}>
        <ErreurReseau onRetry={chargerEcheances} />
      </View>
    );
  }

  // Affichage
  return (
    <View style={styles.container}>

      <Text style={styles.titre}>
        Mes prochaines échéances
      </Text>

      <Text style={styles.sousTitre}>
        Les tâches sont classées par date d'échéance.
      </Text>

      <FlatList
        data={taches}
        keyExtractor={(item) => item.id}

        renderItem={({ item }) => (
          <View style={styles.element}>

            <CarteTache tache={item} />

            {estEnRetard(item) && (
              <View style={styles.badgeRetard}>
                <Text style={styles.texteRetard}>
                  ⚠️ En retard
                </Text>
              </View>
            )}

            {item.statut === "terminee" && (
              <View style={styles.badgeTerminee}>
                <Text style={styles.texteTerminee}>
                  ✓ Terminée
                </Text>
              </View>
            )}

          </View>
        )}

        ListEmptyComponent={<EtatVide />}

        contentContainerStyle={styles.liste}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6FA",
    padding: 15,
  },

  centre: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  titre: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#003796",
    marginBottom: 8,
  },

  sousTitre: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 15,
  },

  message: {
    textAlign: "center",
    marginTop: 10,
    fontSize: 16,
    color: "#555555",
  },

  liste: {
    paddingBottom: 25,
  },

  element: {
    marginBottom: 12,
  },

  badgeRetard: {
    backgroundColor: "#FEE2E2",
    padding: 9,
    borderRadius: 8,
    marginTop: 5,
  },

  texteRetard: {
    color: "#DC2626",
    fontWeight: "bold",
    fontSize: 14,
  },

  badgeTerminee: {
    backgroundColor: "#D1FAE5",
    padding: 9,
    borderRadius: 8,
    marginTop: 5,
  },

  texteTerminee: {
    color: "#047857",
    fontWeight: "bold",
    fontSize: 14,
  },
});
