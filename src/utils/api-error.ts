import axios from "axios";

const API_ERROR_USER_MESSAGES: Record<string, string> = {
  USER_ALREADY_EXISTS        : "Já existe um cadastro com estes dados.",
  EMAIL_OR_PHONE_REQUIRED    : "Informe e-mail ou telefone.",
  MISSING_REQUIRED_FIELDS    : "Preencha todos os campos obrigatórios.",
  USER_NOT_FOUND             : "Usuário não encontrado.",
  INVALID_CREDENTIALS        : "E-mail ou senha inválidos.",
  USER_EMAIL_ALREADY_EXISTS  : "Este e-mail já está em uso.",
  USER_NOT_IN_COMPANY        : "Você não pertence a esta barbearia.",
  USER_INACTIVE_IN_COMPANY   : "Seu acesso está inativo nesta barbearia.",
  UNAUTHORIZED               : "Faça login para continuar.",
  FORBIDDEN                  : "Você não tem permissão para esta ação.",
  INVALID_PAYLOAD            : "Dados inválidos. Verifique e tente novamente.",
  INTERNAL_ERROR             : "Erro interno. Tente novamente mais tarde.",
  COMPANY_CONTEXT_REQUIRED   : "Não foi possível identificar a barbearia.",
  COMPANY_ACCESS_DENIED      : "Acesso negado a esta barbearia.",
  COMPANY_SLUG_ALREADY_EXISTS: "Este link já está em uso.",
  COMPANY_NOT_FOUND          : "Barbearia não encontrada.",
  UNIQUE_CONSTRAINT_VIOLATION: "Este registro já existe.",
  COMPANY_CNPJ_ALREADY_EXISTS: "Este CNPJ já está cadastrado.",
};

function pickKnownCodeFromPayload(data: unknown): string | undefined {
  if (!data || typeof data !== "object") return undefined;
  const d = data as Record<string, unknown>;

  if (typeof d.code === "string" && d.code in API_ERROR_USER_MESSAGES) {
    return d.code;
  }

  const msg = d.message;
  if (typeof msg === "string" && msg in API_ERROR_USER_MESSAGES) {
    return msg;
  }

  if (Array.isArray(msg) && msg.length > 0 && typeof msg[0] === "string") {
    const first = msg[0];
    if (first in API_ERROR_USER_MESSAGES) return first;
  }

  return undefined;
}

export function getUserMessageForApiError(error: unknown, fallback = "Erro inesperado."): string {
  if (axios.isAxiosError(error)) {
    const code = pickKnownCodeFromPayload(error.response?.data);
    if (code) return API_ERROR_USER_MESSAGES[code]!;

    if (error.code === "ECONNABORTED") {
      return "Tempo esgotado. Tente novamente.";
    }
    if (!error.response) {
      return "Não foi possível conectar. Verifique sua internet.";
    }

    return fallback;
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
}
