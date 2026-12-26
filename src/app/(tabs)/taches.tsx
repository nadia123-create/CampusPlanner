
import { useCallback, useState } from "react";

import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useFocusEffect, useRouter } from "expo-router";

import BarreRecherche from "../../components/BarreRecherche";
import CarteTache from "../../components/CarteTache";
import ErreurReseau from "../../components/ErreurReseau";

import { getTaches } from "../../services/tacheService";

import type { Priorite, Statut, Tache } from "../../types/Task";

export default function Taches() {
  const [taches, setTaches] = useState<Tache[]>([]);
  const [erreur, setErreur] = useState(false);
  const [messageErreur, setMessageErreur] = useState("");
  const [chargement, setChargement] = useState(true);

  const [recherche, setRecherche] = useState("");

  const [statutFiltre, setStatutFiltre] =
    useState<Statut | "tous">("tous");

  const [prioriteFiltre, setPrioriteFiltre] =
    useState<Priorite | "toutes">("toutes");

  const router = useRouter();

  // Charger les tâches depuis le serveur
  async function chargerTaches() {
    try {
      setErreur(false);
      setMessageErreur("");
      setChargement(true);

      const donnees = await getTaches();

      if (!Array.isArray(donnees)) {
        throw new Error("Réponse invalide du serveur.");
      }

      setTaches(donnees);

      console.log("Tâches récupérées :", donnees.length);
    } catch (error) {
      console.error("Erreur chargement tâches :", error);

      setMessageErreur(
        error instanceof Error
          ? error.message
          : "Erreur inconnue"
      );

      setErreur(true);
    } finally {
      setChargement(false);
    }
  }

  // Actualiser la liste chaque fois que la page devient active
  useFocusEffect(
    useCallback(() => {
      chargerTaches();
    }, [])
  );

  // Recherche et filtres combinés
  const tachesFiltrees = taches.filter((tache) => {
    const correspondRecherche = tache.titre
      .toLowerCase()
      .includes(recherche.trim().toLowerCase());

    const correspondStatut =
      statutFiltre === "tous" ||
      tache.statut === statutFiltre;

    const correspondPriorite =
      prioriteFiltre === "toutes" ||
      tache.priorite === prioriteFiltre;

    return (
      correspondRecherche &&
      correspondStatut &&
      correspondPriorite
    );
  });

  // Chargement
  if (chargement) {
    return (
      <View style={styles.centre}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.texteChargement}>
          Chargement des tâches...
        </Text>
      </View>
    );
  }

  // Gestion des erreurs
  if (erreur) {
    return (
      <View style={styles.centre}>
        <ErreurReseau onRetry={chargerTaches} />

        <Text style={styles.messageErreur}>
          {messageErreur}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <Text style={styles.titre}>
        Mes tâches
      </Text>

      {/* Bouton ajouter */}
      <Pressable
        style={styles.boutonAjouter}
        onPress={() => router.push("/formulaire/nouveau")}
      >
        <Text style={styles.texteAjouter}>
          + Ajouter une tâche
        </Text>
      </Pressable>

      {/* Barre de recherche */}
      <BarreRecherche
        valeur={recherche}
        onChangeTexte={setRecherche}
      />

      {/* Filtre par statut */}
      <Text style={styles.label}>
        Filtrer par statut
      </Text>

      <View style={styles.filtres}>
        <Pressable
          style={[
            styles.boutonFiltre,
            statutFiltre === "tous" && styles.filtreActif,
          ]}
          onPress={() => setStatutFiltre("tous")}
        >
          <Text style={styles.texteFiltre}>
            Tous
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.boutonFiltre,
            statutFiltre === "a_faire" && styles.filtreActif,
          ]}
          onPress={() => setStatutFiltre("a_faire")}
        >
          <Text style={styles.texteFiltre}>
            À faire
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.boutonFiltre,
            statutFiltre === "en_cours" && styles.filtreActif,
          ]}
          onPress={() => setStatutFiltre("en_cours")}
        >
          <Text style={styles.texteFiltre}>
            En cours
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.boutonFiltre,
            statutFiltre === "terminee" && styles.filtreActif,
          ]}
          onPress={() => setStatutFiltre("terminee")}
        >
          <Text style={styles.texteFiltre}>
            Terminées
          </Text>
        </Pressable>
      </View>

      {/* Filtre par priorité */}
      <Text style={styles.label}>
        Filtrer par priorité
      </Text>

      <View style={styles.filtres}>
        <Pressable
          style={[
            styles.boutonFiltre,
            prioriteFiltre === "toutes" && styles.filtreActif,
          ]}
          onPress={() => setPrioriteFiltre("toutes")}
        >
          <Text style={styles.texteFiltre}>
            Toutes
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.boutonFiltre,
            prioriteFiltre === "Haute" && styles.filtreActif,
          ]}
          onPress={() => setPrioriteFiltre("Haute")}
        >
          <Text style={styles.texteFiltre}>
            Haute
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.boutonFiltre,
            prioriteFiltre === "Moyenne" && styles.filtreActif,
          ]}
          onPress={() => setPrioriteFiltre("Moyenne")}
        >
          <Text style={styles.texteFiltre}>
            Moyenne
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.boutonFiltre,
            prioriteFiltre === "Basse" && styles.filtreActif,
          ]}
          onPress={() => setPrioriteFiltre("Basse")}
        >
          <Text style={styles.texteFiltre}>
            Basse
          </Text>
        </Pressable>
      </View>

      {/* Liste des tâches */}
      <FlatList
        data={tachesFiltrees}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CarteTache
            tache={item}
            onPress={() =>
              router.push(`/tache/${item.id}`)
            }
          />
        )}
        ListEmptyComponent={
          <View style={styles.etatVide}>
            <Text style={styles.texteVide}>
              Aucune tâche trouvée.
            </Text>
          </View>
        }
        contentContainerStyle={styles.liste}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6FA",
    padding: 16,
  },

  centre: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  titre: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#1E40AF",
    marginBottom: 20,
  },

  texteChargement: {
    marginTop: 12,
    color: "#374151",
  },

  boutonAjouter: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 18,
  },

  texteAjouter: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },

  label: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#374151",
    marginTop: 15,
    marginBottom: 10,
  },

  filtres: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  boutonFiltre: {
    backgroundColor: "#E5E7EB",
    paddingVertical: 9,
    paddingHorizontal: 13,
    borderRadius: 8,
  },

  filtreActif: {
    backgroundColor: "#2563EB",
  },

  texteFiltre: {
    color: "#1F2937",
    fontWeight: "600",
  },

  liste: {
    paddingTop: 15,
    paddingBottom: 30,
  },

  etatVide: {
    alignItems: "center",
    padding: 30,
  },

  texteVide: {
    color: "#6B7280",
    fontSize: 15,
  },

  messageErreur: {
    color: "#DC2626",
    marginTop: 10,
    textAlign: "center",
  },
});
