import type { GuestManualConfig } from './types'

/*
 * Manual dos convidados: recomendações dos noivos para o grande dia.
 * Recomendações enviadas pelos noivos em 29/11 (títulos deles; textos curtos de apoio).
 * Se `tips` ficar vazia, a seção volta a mostrar o aviso "Em construção".
 */
export const guestManual: GuestManualConfig = {
  intro: 'Algumas recomendações para aproveitarmos juntos cada momento do nosso dia.',
  tips: [
    {
      title: 'Confirme sua presença',
      text: 'Responda o formulário acima para organizarmos cada detalhe com carinho. A confirmação é individual.',
    },
    {
      title: 'Branco é a cor da noiva',
      text: 'Evite branco e tons muito claros, como off-white, bege e pérola.',
    },
    {
      title: 'Evite tons de azul',
      text: 'Pedimos que deixem o azul de fora dos seus trajes neste dia.',
    },
    {
      title: 'O convite é pessoal e intransferível',
      text: 'Cada convite foi pensado com carinho para quem o recebeu.',
    },
    {
      title: 'Seja pontual',
      text: 'A cerimônia começa às 9h30. Chegue com antecedência para acompanhar tudo desde o início.',
    },
    {
      title: 'Celular no silencioso',
      text: 'Durante a cerimônia, mantenha o celular no silencioso e viva o momento com a gente.',
    },
    {
      title: 'Aproveite e curta o momento',
      text: 'Este dia é único, e ter você com a gente faz parte dele.',
    },
    {
      title: 'Não saia sem se despedir',
      text: 'Antes de ir embora, venha dar um abraço nos noivos.',
    },
  ],
  pending: {
    label: 'Em construção',
    message: '',
  },
}
