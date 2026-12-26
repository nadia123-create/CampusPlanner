
import { Pressable, StyleSheet, Text, View } from "react-native";

interface Props {
  onRetry: () => void;
}

export default function ErreurReseau({ onRetry }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>
        Problème de connexion
      </Text>

      <Text style={styles.description}>
        Impossible de charger les tâches.
        Vérifiez votre connexion Internet.
      </Text>

      <Pressable style={styles.bouton} onPress={onRetry}>
        <Text style={styles.texteBouton}>
          Réessayer
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  titre: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#D32F2F",
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    color: "#555555",
    textAlign: "center",
    marginBottom: 20,
  },
  bouton: {
    backgroundColor: "#003796",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  texteBouton: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
