
import { useCallback, useState } from "react";

import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { useFocusEffect, useRouter } from "expo-router";

import { getTaches } from "../../services/tacheService";
import type { Tache } from "../../types/Task";

export default function Accueil() {
  const router = useRouter();

  const [taches, setTaches] = useState<Tache[]>([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(false);

  // Date actuelle au format AAAA-MM-JJ
  function obtenirDateAujourdhui() {
    const maintenant = new Date();

    const annee = maintenant.getFullYear();
    const mois = String(maintenant.getMonth() + 1).padStart(2, "0");
    const jour = String(maintenant.getDate()).padStart(2, "0");

    return `${annee}-${mois}-${jour}`;
  }

  // Récupérer les tâches depuis le serveur
  const chargerTaches = useCallback(async () => {
    try {
      setErreur(false);
      setChargement(true);

      const donnees = await getTaches();

      if (!Array.isArray(donnees)) {
        throw new Error("Réponse invalide du serveur.");
      }

      setTaches(donnees);

    } catch (error) {
      console.error("Erreur Dashboard :", error);
      setErreur(true);

    } finally {
      setChargement(false);
    }
  }, []);

  // Actualiser le Dashboard à chaque ouverture
  useFocusEffect(
    useCallback(() => {
      chargerTaches();
    }, [chargerTaches])
  );

  // Calcul des statistiques
  const total = taches.length;

  const terminees = taches.filter(
    (tache) => tache.statut === "terminee"
  ).length;

  const restantes = total - terminees;

  const enRetard = taches.filter(
    (tache) =>
      tache.statut !== "terminee" &&
      tache.dateEcheance < obtenirDateAujourdhui()
  ).length;

  const progression =
    total === 0
      ? 0
      : Math.round((terminees / total) * 100);

  // Chargement
  if (chargement) {
    return (
      <View style={styles.centre}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.message}>
          Chargement du Dashboard...
        </Text>
      </View>
    );
  }

  // Erreur
  if (erreur) {
    return (
      <View style={styles.centre}>
        <Text style={styles.erreur}>
          Impossible de charger les statistiques.
        </Text>

        <Pressable
          style={styles.bouton}
          onPress={chargerTaches}
        >
          <Text style={styles.texteBouton}>
            Réessayer
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contenu}
    >
      <Text style={styles.titre}>
        Bienvenue sur CampusPlanner
      </Text>

      <Text style={styles.sousTitre}>
        Organisez vos tâches et vos échéances facilement.
      </Text>

      <Text style={styles.titreSection}>
        Tableau de bord
      </Text>

      {/* Statistiques */}
      <View style={styles.grille}>

        <View style={styles.carte}>
          <Text style={styles.nombre}>
            {total}
          </Text>
          <Text style={styles.label}>
            Total des tâches
          </Text>
        </View>

        <View style={styles.carte}>
          <Text style={[styles.nombre, styles.vert]}>
            {terminees}
          </Text>
          <Text style={styles.label}>
            Tâches terminées
          </Text>
        </View>

        <View style={styles.carte}>
          <Text style={[styles.nombre, styles.orange]}>
            {restantes}
          </Text>
          <Text style={styles.label}>
            Tâches restantes
          </Text>
        </View>

        <View style={styles.carte}>
          <Text style={[styles.nombre, styles.rouge]}>
            {enRetard}
          </Text>
          <Text style={styles.label}>
            Tâches en retard
          </Text>
        </View>

      </View>

      {/* Progression */}
      <View style={styles.carteProgression}>
        <Text style={styles.titreProgression}>
          Progression globale
        </Text>

        <Text style={styles.pourcentage}>
          {progression} %
        </Text>

        <View style={styles.barreFond}>
          <View
            style={[
              styles.barreRemplie,
              { width: `${progression}%` },
            ]}
          />
        </View>

        <Text style={styles.texteProgression}>
          {terminees} tâche(s) terminée(s) sur {total}
        </Text>
      </View>

      {/* Bouton */}
      <Pressable
        style={styles.bouton}
        onPress={() => router.push("/(tabs)/taches")}
      >
        <Text style={styles.texteBouton}>
          Consulter mes tâches
        </Text>
      </Pressable>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6FA",
  },

  contenu: {
    padding: 20,
    paddingBottom: 40,
  },

  centre: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  message: {
    marginTop: 12,
    color: "#555555",
  },

  titre: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#1E40AF",
    marginBottom: 10,
  },

  sousTitre: {
    fontSize: 15,
    color: "#6B7280",
    marginBottom: 30,
  },

  titreSection: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 15,
  },

  grille: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },

  carte: {
    width: "47%",
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    elevation: 2,
  },

  nombre: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#2563EB",
    marginBottom: 8,
  },

  label: {
    fontSize: 13,
    color: "#4B5563",
    textAlign: "center",
  },

  vert: {
    color: "#059669",
  },

  orange: {
    color: "#D97706",
  },

  rouge: {
    color: "#DC2626",
  },

  carteProgression: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 12,
    marginTop: 25,
    elevation: 2,
  },

  titreProgression: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1F2937",
  },

  pourcentage: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#2563EB",
    marginTop: 12,
    marginBottom: 15,
  },

  barreFond: {
    height: 12,
    backgroundColor: "#E5E7EB",
    borderRadius: 10,
    overflow: "hidden",
  },

  barreRemplie: {
    height: 12,
    backgroundColor: "#2563EB",
    borderRadius: 10,
  },

  texteProgression: {
    color: "#6B7280",
    marginTop: 12,
    fontSize: 13,
  },

  bouton: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 25,
  },

  texteBouton: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  erreur: {
    color: "#DC2626",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 15,
  },
});
