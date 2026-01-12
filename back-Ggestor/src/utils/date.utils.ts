/**
 * Utilitários para manipulação de datas com timezone pt-BR
 * Todas as datas são convertidas para America/Sao_Paulo (UTC-3) antes de salvar no banco
 * 
 * O PostgreSQL armazena timestamps com timezone. Quando configuramos o timezone da sessão
 * para 'America/Sao_Paulo', todas as datas são automaticamente convertidas para esse timezone.
 */

/**
 * Converte uma data string (ISO ou formato de input) para Date no timezone pt-BR
 * Usado quando recebemos datas do frontend
 * 
 * O Prisma/PostgreSQL converterá automaticamente para o timezone configurado (America/Sao_Paulo)
 * quando a Date for salva no banco.
 */
export function parseDateToBrazilianTimezone(dateString: string): Date {
  // Se for uma data no formato YYYY-MM-DD (input date do HTML)
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    // Criar data no meio-dia (12:00) UTC
    // Quando o PostgreSQL receber, converterá para o timezone configurado (America/Sao_Paulo)
    const [year, month, day] = dateString.split('-').map(Number);
    const utcDate = new Date(Date.UTC(year, month - 1, day, 12, 0, 0, 0));
    return utcDate;
  }
  
  // Se for ISO string, criar Date normalmente
  // O Prisma/PostgreSQL converterá para o timezone configurado ao salvar
  const date = new Date(dateString);
  return date;
}

/**
 * Obtém a data atual
 * O Prisma/PostgreSQL converterá automaticamente para o timezone configurado (America/Sao_Paulo)
 * quando a Date for salva no banco usando @default(now())
 */
export function getCurrentBrazilianDate(): Date {
  // Retornar data atual - o PostgreSQL converterá para o timezone da sessão
  return new Date();
}

