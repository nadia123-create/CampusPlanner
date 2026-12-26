
import { useEffect, useState } from "react";

import {
    ActivityIndicator,
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { useLocalSearchParams, useRouter } from "expo-router";

import {
    getTache,
    modifierTache,
    supprimerTache,
} from "../../services/tacheService";

import type { Tache } from "../../types/Task";

export default function DetailsTache() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const [tache, setTache] = useState<Tache | null>(null);
  const [chargement, setChargement] = useState(true);

  async function chargerTache() {
    try {
      setChargement(true);

      const donnees = await getTache(id);
      setTache(donnees);
    } catch (error) {
      console.error("Erreur chargement :", error);
      Alert.alert("Erreur", "Impossible de charger la tâche.");
    } finally {
      setChargement(false);
    }
  }

  useEffect(() => {
    if (id) {
      chargerTache();
    }
  }, [id]);

  // Modifier le statut : terminée ou à faire
  async function changerStatut() {
    if (!tache) return;

    const nouveauStatut =
      tache.statut === "terminee" ? "a_faire" : "terminee";

    try {
      const resultat = await modifierTache(id, {
        statut: nouveauStatut,
      });

      setTache(resultat);

      Alert.alert(
        "Succès",
        nouveauStatut === "terminee"
          ? "La tâche est terminée."
          : "La tâche est de nouveau à faire."
      );
    } catch (error) {
      Alert.alert("Erreur", "Impossible de modifier le statut.");
    }
  }

  // Supprimer la tâche
  function confirmerSuppression() {
    Alert.alert(
      "Confirmation",
      "Voulez-vous vraiment supprimer cette tâche ?",
      [
        {
          text: "Annuler",
          style: "cancel",
        },
        {
          text: "Supprimer",
          style: "destructive",
          onPress: supprimer,
        },
      ]
    );
  }

  async function supprimer() {
    try {
      await supprimerTache(id);

      Alert.alert("Succès", "La tâche a été supprimée.", [
        {
          text: "OK",
          onPress: () => router.back(),
        },
      ]);
    } catch (error) {
      Alert.alert("Erreur", "Impossible de supprimer la tâche.");
    }
  }

  if (chargement) {
    return (
      <View style={styles.centre}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text>Chargement...</Text>
      </View>
    );
  }

  if (!tache) {
    return (
      <View style={styles.centre}>
        <Text style={styles.erreur}>
          Tâche introuvable.
        </Text>

        <Pressable
          style={styles.boutonRetour}
          onPress={() => router.back()}
        >
          <Text style={styles.texteBouton}>
            Retour
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titre}>
        Détails de la tâche
      </Text>

      <View style={styles.carte}>
        <Text style={styles.label}>Titre</Text>
        <Text style={styles.valeur}>{tache.titre}</Text>

        <Text style={styles.label}>Description</Text>
        <Text style={styles.valeur}>
          {tache.description || "Aucune description"}
        </Text>

        <Text style={styles.label}>Catégorie</Text>
        <Text style={styles.valeur}>{tache.categorie}</Text>

        <Text style={styles.label}>Date d'échéance</Text>
        <Text style={styles.valeur}>{tache.dateEcheance}</Text>

        <Text style={styles.label}>Priorité</Text>
        <Text style={styles.valeur}>{tache.priorite}</Text>

        <Text style={styles.label}>Statut</Text>
        <Text style={styles.valeur}>
          {tache.statut === "a_faire"
            ? "À faire"
            : tache.statut === "en_cours"
            ? "En cours"
            : "Terminée"}
        </Text>
      </View>

      <Pressable
        style={styles.boutonModifier}
        onPress={() =>
          router.push({
            pathname: "/formulaire/[id]",
            params: { id: tache.id },
          })
        }
      >
        <Text style={styles.texteBouton}>
          Modifier la tâche
        </Text>
      </Pressable>

      <Pressable
        style={styles.boutonStatut}
        onPress={changerStatut}
      >
        <Text style={styles.texteBouton}>
          {tache.statut === "terminee"
            ? "Réouvrir la tâche"
            : "Marquer comme terminée"}
        </Text>
      </Pressable>

      <Pressable
        style={styles.boutonSupprimer}
        onPress={confirmerSuppression}
      >
        <Text style={styles.texteBouton}>
          Supprimer la tâche
        </Text>
      </Pressable>

      <Pressable
        style={styles.boutonRetour}
        onPress={() => router.back()}
      >
        <Text style={styles.texteRetour}>
          Retour
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6FA",
    padding: 20,
  },

  centre: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  titre: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#1E40AF",
    marginBottom: 20,
  },

  carte: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
  },

  label: {
    color: "#6B7280",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 12,
  },

  valeur: {
    color: "#111827",
    fontSize: 17,
    marginTop: 5,
  },

  boutonModifier: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 12,
  },

  boutonStatut: {
    backgroundColor: "#059669",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 12,
  },

  boutonSupprimer: {
    backgroundColor: "#DC2626",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 12,
  },

  boutonRetour: {
    backgroundColor: "#E5E7EB",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 30,
  },

  texteBouton: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },

  texteRetour: {
    color: "#374151",
    fontWeight: "bold",
  },

  erreur: {
    fontSize: 18,
    color: "#DC2626",
    marginBottom: 20,
  },
});
