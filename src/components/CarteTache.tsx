
import {
    StyleSheet,
    Text,
    TouchableOpacity
} from "react-native";

import { Tache } from "../types/Task";

interface Props {
  tache: Tache;
  onPress?: () => void;
}

export default function CarteTache({
  tache,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      style={styles.carte}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={styles.titre}>
        {tache.titre}
      </Text>

      <Text style={styles.description}>
        {tache.description}
      </Text>

      <Text style={styles.information}>
        Catégorie : {tache.categorie}
      </Text>

      <Text style={styles.information}>
        Échéance : {tache.dateEcheance}
      </Text>

      <Text style={styles.information}>
        Priorité : {tache.priorite}
      </Text>

      <Text style={styles.information}>
        Statut : {tache.statut}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  carte: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    marginHorizontal: 15,
    marginVertical: 8,
    borderRadius: 12,
    elevation: 3,
  },

  titre: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#003796",
    marginBottom: 8,
  },

  description: {
    fontSize: 14,
    color: "#555555",
    marginBottom: 8,
  },

  information: {
    fontSize: 14,
    color: "#444444",
    marginBottom: 5,
  },
});
