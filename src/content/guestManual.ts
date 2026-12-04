import type { GuestManualConfig } from './types'

/*
 * Manual dos convidados: recomendações dos noivos para o grande dia.
 * Recomendações enviadas pelos noivos em 29/11 (títulos deles; textos curtos de apoio).
 * Ícones: confirm, dress, noBlue, invite, clock, silent, celebrate, farewell.
 * As recomendações ficam guardadas num envelope: ao tocar, ele abre, o cartão (`letter`)
 * sobe e a lista aparece.
 * Se `tips` ficar vazia, a seção volta a mostrar o aviso "Em construção".
 */
export const guestManual: GuestManualConfig = {
  intro: 'Algumas recomendações para aproveitarmos juntos cada momento do nosso dia.',
  openLabel: 'Abrir o manual',
  closeLabel: 'Fechar o manual',
  letter: 'Manual dos convidados',
  tips: [
    {
      icon: 'confirm',
      title: 'Confirme sua presença',
      text: 'Responda o formulário acima para melhor organização. A confirmação é individual.',
    },
    {
      icon: 'dress',
      title: 'Branco é a cor da noiva',
      text: 'Evite branco e tons muito claros.',
    },
    {
      icon: 'noBlue',
      title: 'Evite tons de azul',
      text: 'Pedimos gentilmente que evitem tons de azul em seus trajes neste dia.',
    },
    {
      icon: 'invite',
      title: 'O convite é pessoal e intransferível',
      text: 'Cada convite foi pensado com carinho para quem o recebeu.',
    },
    {
      icon: 'clock',
      title: 'Seja pontual',
      text: 'A cerimônia começa às 9h30. Chegue com antecedência para acompanhar tudo.',
    },
    {
      icon: 'silent',
      title: 'Celular no silencioso',
      text: 'Durante a cerimônia, mantenha o celular no silencioso.',
    },
    {
      icon: 'celebrate',
      title: 'Aproveite e curta o momento',
      text: 'Este dia é único, e ter você com a gente faz parte dele.',
    },
    {
      icon: 'farewell',
      title: 'Não saia sem se despedir',
      text: 'Antes de ir embora, venha dar um abraço nos noivos.',
    },
  ],
  pending: {
    label: 'Em construção',
    message: '',
  },
}
