export function autenticacao() {

    async function entrar(cpf: string, senha: string) {
        const resposta = await fetch(
            "http://192.168.10.100/IEMA_CTCLUBE/verificar_login.php",
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ cpf, senha }),
            }
        );

        return await resposta.json();
    }

    async function registrar(nome: string, cpf: string, senha: string) {
        const resposta = await fetch(
            "http://192.168.10.100/IEMA_CTCLUBE/cadastro_usuario.php",
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nome, cpf, senha }),
            }
        );

        if (!resposta.ok) {
            throw new Error("Erro na resposta do servidor");
        }

        return resposta.json(); // ou json() dependendo do PHP
    }


    return { registrar, entrar }
}