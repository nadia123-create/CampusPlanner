import { StyleSheet, Text, View } from "react-native";

export default function EtatVide() {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>
        Aucune tâche disponible
      </Text>

      <Text style={styles.description}>
        Vous n'avez pas encore ajouté de tâches.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
  },

  titre: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#003796",
    marginBottom: 8,
  },

  description: {
    fontSize: 14,
    color: "#777777",
    textAlign: "center",
  },
});