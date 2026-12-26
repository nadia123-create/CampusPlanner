
import {
    StyleSheet,
    TextInput,
    View,
} from "react-native";

interface Props {
  valeur: string;
  onChangeTexte: (texte: string) => void;
}

export default function BarreRecherche({
  valeur,
  onChangeTexte,
}: Props) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Rechercher une tâche..."
        value={valeur}
        onChangeText={onChangeTexte}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 15,
    marginVertical: 10,
  },

  input: {
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#DDDDDD",
    fontSize: 16,
  },
});
