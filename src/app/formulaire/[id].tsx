
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import { useLocalSearchParams, useRouter } from "expo-router";
import {
    ajouterTache,
    getTache,
    modifierTache,
} from "../../services/tacheService";

import type { Priorite, Statut, Tache } from "../../types/Task";

export default function FormulaireTache() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const modification = !!id && id !== "nouveau";

  const [titre, setTitre] = useState("");
  const [description, setDescription] = useState("");
  const [categorie, setCategorie] = useState("");
  const [dateEcheance, setDateEcheance] = useState("");
  const [priorite, setPriorite] = useState<Priorite>("Moyenne");
  const [statut, setStatut] = useState<Statut>("a_faire");

  const [chargement, setChargement] = useState(false);
  const [enregistrement, setEnregistrement] = useState(false);

  // Charger la tâche en cas de modification
  useEffect(() => {
    async function chargerTache() {
      if (!modification || !id) return;

      try {
        setChargement(true);

        const tache = await getTache(id);

        setTitre(tache.titre);
        setDescription(tache.description || "");
        setCategorie(tache.categorie);
        setDateEcheance(tache.dateEcheance);
        setPriorite(tache.priorite);
        setStatut(tache.statut);
      } catch (error) {
        Alert.alert(
          "Erreur",
          "Impossible de charger cette tâche."
        );
      } finally {
        setChargement(false);
      }
    }

    chargerTache();
  }, [id]);

  // Vérifier le format et la validité de la date
  function verifierDate(date: string): boolean {
    const parties = date.split("-");

    if (
      parties.length !== 3 ||
      parties[0].length !== 4 ||
      parties[1].length !== 2 ||
      parties[2].length !== 2
    ) {
      return false;
    }

    const annee = Number(parties[0]);
    const mois = Number(parties[1]);
    const jour = Number(parties[2]);

    if (
      !Number.isInteger(annee) ||
      !Number.isInteger(mois) ||
      !Number.isInteger(jour) ||
      annee < 1 ||
      mois < 1 ||
      mois > 12 ||
      jour < 1
    ) {
      return false;
    }

    const dernierJour = new Date(annee, mois, 0).getDate();

    return jour <= dernierJour;
  }

  // Enregistrer la tâche
  async function enregistrerTache() {
    if (!titre.trim()) {
      Alert.alert("Erreur", "Veuillez saisir le titre.");
      return;
    }

    if (!categorie.trim()) {
      Alert.alert("Erreur", "Veuillez saisir la catégorie.");
      return;
    }

    if (!dateEcheance.trim()) {
      Alert.alert("Erreur", "Veuillez saisir la date d'échéance.");
      return;
    }

    if (!verifierDate(dateEcheance.trim())) {
      Alert.alert(
        "Date invalide",
        "Utilisez le format AAAA-MM-JJ, par exemple : 2027-01-15."
      );
      return;
    }

    const donnees: Omit<Tache, "id"> = {
      titre: titre.trim(),
      description: description.trim(),
      categorie: categorie.trim(),
      dateEcheance: dateEcheance.trim(),
      priorite,
      statut,
    };

    try {
      setEnregistrement(true);

      if (modification && id) {
        await modifierTache(id, donnees);
        Alert.alert("Succès", "La tâche a été modifiée.", [
          { text: "OK", onPress: () => router.back() },
        ]);
      } else {
        await ajouterTache(donnees);
        Alert.alert("Succès", "La tâche a été ajoutée.", [
          { text: "OK", onPress: () => router.back() },
        ]);
      }
    } catch (error) {
      console.error("Erreur enregistrement :", error);

      Alert.alert(
        "Erreur",
        error instanceof Error
          ? error.message
          : "Impossible d'enregistrer la tâche."
      );
    } finally {
      setEnregistrement(false);
    }
  }

  if (chargement) {
    return (
      <View style={styles.centre}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text>Chargement de la tâche...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contenu}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.titre}>
        {modification ? "Modifier une tâche" : "Ajouter une tâche"}
      </Text>

      <Text style={styles.label}>Titre *</Text>
      <TextInput
        style={styles.input}
        placeholder="Exemple : Réviser React Native"
        value={titre}
        onChangeText={setTitre}
      />

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.zoneTexte]}
        placeholder="Description de la tâche"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={styles.label}>Catégorie *</Text>
      <TextInput
        style={styles.input}
        placeholder="Exemple : Développement"
        value={categorie}
        onChangeText={setCategorie}
      />

      <Text style={styles.label}>Date d'échéance *</Text>
      <TextInput
        style={styles.input}
        placeholder="AAAA-MM-JJ (exemple : 2027-01-15)"
        value={dateEcheance}
        onChangeText={setDateEcheance}
        keyboardType="numbers-and-punctuation"
        maxLength={10}
      />

      <Text style={styles.aide}>
        Format obligatoire : année-mois-jour (2027-01-15)
      </Text>

      <Text style={styles.label}>Priorité</Text>
      <View style={styles.options}>
        {(["Basse", "Moyenne", "Haute"] as Priorite[]).map((option) => (
          <Pressable
            key={option}
            style={[
              styles.option,
              priorite === option && styles.optionActive,
            ]}
            onPress={() => setPriorite(option)}
          >
            <Text
              style={[
                styles.texteOption,
                priorite === option && styles.texteOptionActive,
              ]}
            >
              {option}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>Statut</Text>
      <View style={styles.options}>
        {(
          [
            { valeur: "a_faire", texte: "À faire" },
            { valeur: "en_cours", texte: "En cours" },
            { valeur: "terminee", texte: "Terminée" },
          ] as { valeur: Statut; texte: string }[]
        ).map((option) => (
          <Pressable
            key={option.valeur}
            style={[
              styles.option,
              statut === option.valeur && styles.optionActive,
            ]}
            onPress={() => setStatut(option.valeur)}
          >
            <Text
              style={[
                styles.texteOption,
                statut === option.valeur && styles.texteOptionActive,
              ]}
            >
              {option.texte}
            </Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        style={[
          styles.bouton,
          enregistrement && styles.boutonDesactive,
        ]}
        onPress={enregistrerTache}
        disabled={enregistrement}
      >
        {enregistrement ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.texteBouton}>
            {modification ? "Enregistrer les modifications" : "Ajouter la tâche"}
          </Text>
        )}
      </Pressable>

      <Pressable
        style={styles.boutonAnnuler}
        onPress={() => router.back()}
      >
        <Text style={styles.texteAnnuler}>Annuler</Text>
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
    gap: 12,
  },
  titre: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#1E40AF",
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 8,
    marginTop: 15,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    padding: 13,
    fontSize: 15,
  },
  zoneTexte: {
    height: 100,
    textAlignVertical: "top",
  },
  aide: {
    color: "#6B7280",
    fontSize: 12,
    marginTop: 6,
  },
  options: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  option: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    backgroundColor: "#E5E7EB",
  },
  optionActive: {
    backgroundColor: "#2563EB",
  },
  texteOption: {
    color: "#374151",
    fontWeight: "500",
  },
  texteOptionActive: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  bouton: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 30,
  },
  boutonDesactive: {
    opacity: 0.6,
  },
  texteBouton: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  boutonAnnuler: {
    padding: 14,
    alignItems: "center",
    marginTop: 10,
  },
  texteAnnuler: {
    color: "#6B7280",
    fontSize: 15,
  },
});
