import { Slot, Stack } from "expo-router";
import { useState } from "react";

export default function App() {
    const [registro, setRegistro] = useState({
        nome: "",
        cpf: "",
        senha: "",
        email: ""
    })

    return <Stack
        screenOptions={{ headerShown: false }}
        initialRouteName="Entrar"
    />
}