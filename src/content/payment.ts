import type { PaymentConfig } from './types'

export const payment: PaymentConfig = {
  // PROVISÓRIO: falta a chave Pix dos noivos. Sem ela, o site mostra "Pix em breve".
  pix: {
    key: 'daniloeterezanoivos@gmail.com',
    receiverName: 'Danilo e Tereza',
    city: 'Fortaleza',
  },
  texts: {
    give: 'Presentear',
    close: 'Fechar',
    pixTitle: 'Pix copia e cola',
    pixHint:
      'O valor já vem preenchido. No app do seu banco, escolha Pix › Copia e cola e cole o código.',
    copy: 'Copiar código Pix',
    copied: 'Código copiado!',
    copyFailed: 'Não foi possível copiar. Toque e segure no código para copiar.',
    pixSoon: 'O Pix estará disponível em breve.',
    card: 'Pagar com cartão',
    cardHint: 'Abre o pagamento seguro da InfinitePay em outra aba; o valor já vem preenchido.',
    cardSoon: 'O pagamento com cartão estará disponível em breve.',
    // Antes de abrir a InfinitePay: o nome vai para a planilha (aba Presentes) e por e-mail aos noivos
    cardForm: {
      intro: 'Antes de pagar, conte aos noivos quem está presenteando.',
      name: 'Seu nome',
      nameHint: 'Para os noivos saberem quem presenteou. Só eles veem.',
      nameError: 'Escreva seu nome para continuar.',
      message: 'Recado para os noivos (opcional)',
      continue: 'Ir para o pagamento',
      thanks: 'Obrigado pelo carinho! Os noivos foram avisados do seu presente.',
      notifyFailed:
        'O pagamento abriu, mas não conseguimos avisar os noivos. Se puder, mande uma mensagem a eles.',
      reopen: 'Reabrir pagamento',
    },
  },
}
