import { Botao, Input } from "@/modules/Componentes/componentes_login";
import { validarCPF } from "@/modules/Ferramentas/validarcpf";
import { autenticacao } from "@/modules/Apis/autenticador";
import { Link } from "expo-router";
import { useState } from "react";
import {
    Alert,
    Image,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TouchableWithoutFeedback,
} from "react-native";

export default function Login() {
    /* ==============================
       ESTADOS
    ============================== */
    const [cpf, setCpf] = useState("");
    const [senha, setSenha] = useState("");

    const {entrar} = autenticacao()

    /* ==============================
       FUNÇÃO DE LOGIN
    ============================== */
    async function processarEntrada() {
        // Validação básica antes de enviar para o servidor
        if (!validarCPF(cpf)) {
            Alert.alert("CPF inválido");
            return;
        }

        try {
            
            const data = await entrar(cpf, senha)
            // Tratamento de retorno da API
            switch (data.status) {
                case "sucesso":
                    Alert.alert("Login acessado com sucesso");
                    break;

                case "erro 10":
                    Alert.alert("Senha incorreta");
                    break;

                case "erro 1":
                    Alert.alert("Usuário não encontrado");
                    break;

                default:
                    Alert.alert("Erro no servidor");
            }
        } catch (erro) {
            console.log("Erro na requisição:", erro);
            Alert.alert("Erro de conexão");
        }
    }

    /* ==============================
       RENDER
    ============================== */
    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <KeyboardAvoidingView
                style={styles.container}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
            >
                <Image
                    style={styles.img}
                    source={require("@/assets/images/login.png")}
                />

                <Text style={styles.title}>Entrar</Text>

                <Input
                    placeholder="CPF"
                    keyboardType="numeric"
                    value={cpf}
                    onChangeText={setCpf}
                    maxLength={11}
                />

                <Input
                    placeholder="Senha"
                    value={senha}
                    onChangeText={setSenha}
                    secureTextEntry
                />

                <Botao nome="Entrar" onPress={processarEntrada} />

                <Text style={styles.footer}>
                    Não tem conta?{" "}
                    <Link href="/1" style={styles.link} push>
                        Cadastre-se
                    </Link>
                </Text>
            </KeyboardAvoidingView>
        </TouchableWithoutFeedback>
    );
}

/* ==============================
   ESTILOS
============================== */
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        justifyContent: "center",
        alignItems: "center",
    },
    img: {
        width: 300,
        height: 300,
        resizeMode: "contain",
    },
    title: {
        fontSize: 35,
        fontWeight: "700",
    },
    footer: {
        marginTop: 10,
    },
    link: {
        color: "rgb(57, 133, 255)",
    },
});