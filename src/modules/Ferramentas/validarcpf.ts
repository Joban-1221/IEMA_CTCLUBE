export function validarCPF(cpf: string): boolean {
  // Remove qualquer caractere que não seja número
  const cpfLimpo = cpf.replace(/\D/g, "");

  // Deve conter exatamente 11 dígitos
  if (cpfLimpo.length !== 11) return false;

  // Impede CPFs com todos os números iguais (ex: 11111111111)
  if (/^(\d)\1+$/.test(cpfLimpo)) return false;

  let soma = 0;
  let resto;

  // Validação do primeiro dígito verificador
  for (let i = 0; i < 9; i++) {
    soma += Number(cpfLimpo[i]) * (10 - i);
  }

  resto = (soma * 10) % 11;
  if (resto === 10) resto = 0;

  if (resto !== Number(cpfLimpo[9])) return false;

  // Validação do segundo dígito verificador
  soma = 0;

  for (let i = 0; i < 10; i++) {
    soma += Number(cpfLimpo[i]) * (11 - i);
  }

  resto = (soma * 10) % 11;
  if (resto === 10) resto = 0;

  if (resto !== Number(cpfLimpo[10])) return false;

  return true;
}