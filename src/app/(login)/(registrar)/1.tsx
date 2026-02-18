import { autenticacao } from "@/modules/Apis/autenticador";
import { Botao, Input } from "@/modules/Componentes/componentes_login";
import { validarCPF } from "@/modules/Ferramentas/validarcpf";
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

export default function SignUp() {
    /* ==============================
       ESTADOS
    ============================== */
    const [nome, setNome] = useState("");
    const [cpf, setCpf] = useState("");
    const [senha, setSenha] = useState("");
    const [senhaConfirm, setSenhaConfirm] = useState("");


    const { registrar } = autenticacao()

    /* ==============================
       FUNÇÃO DE REGISTRO
    ============================== */
    async function registrarDados() {
        // Validação básica
        if (!nome || !cpf || !senha || !senhaConfirm) {
            Alert.alert("Preencha todos os campos");
            return;
        }

        if (!validarCPF(cpf)) {
            Alert.alert("CPF inválido");
            return;
        }

        if (senha !== senhaConfirm) {
            Alert.alert("As senhas não coincidem");
            return;
        }

        try {
            await registrar(nome, cpf, senha)
            Alert.alert("Cadastro Realizado Com Sucesso")
        } catch (erro) {
            Alert.alert("Erro ao cadastrar")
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

            <Text style={styles.title}>Registrar</Text>

            <Input
                placeholder="Digite seu nome"
                value={nome}
                onChangeText={setNome}
            />

            <Input
                placeholder="Digite seu CPF"
                keyboardType="numeric"
                value={cpf}
                onChangeText={setCpf}
                maxLength={11}
            />

            <Input
                placeholder="Digite sua senha"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry
            />

            <Input
                placeholder="Confirme sua senha"
                value={senhaConfirm}
                onChangeText={setSenhaConfirm}
                secureTextEntry
            />

            <Botao nome="Registrar" onPress={registrarDados} />

            <Text style={styles.footer}>
                Já tem uma conta?{" "}
                <Link href="/Entrar" style={styles.link} dismissTo>
                    Entrar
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
