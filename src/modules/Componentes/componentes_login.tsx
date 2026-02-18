import {
  Text,
  TextInput,
  StyleSheet,
  TextInputProps,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";

/* ======================================================
   TIPAGENS
====================================================== */

interface BotaoProps extends TouchableOpacityProps {
  nome: string;
}

/* ======================================================
   COMPONENTE INPUT
   Componente reutilizável baseado no TextInput
====================================================== */

export function Input(props: TextInputProps) {
  return <TextInput style={styles.input} {...props} />;
}

/* ======================================================
   COMPONENTE BOTÃO
   Recebe "nome" como texto principal
====================================================== */

export function Botao({ nome, ...props }: BotaoProps) {
  return (
    <TouchableOpacity style={styles.button} activeOpacity={0.8} {...props}>
      <Text style={styles.buttonText}>{nome}</Text>
    </TouchableOpacity>
  );
}

/* ======================================================
   ESTILOS
====================================================== */

const styles = StyleSheet.create({
  input: {
    width: "80%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginVertical: 10,
  },

  button: {
    width: "80%",
    backgroundColor: "#6C63FF",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
