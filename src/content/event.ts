import type { EventInfo } from './types'

/** Texto exibido no lugar de qualquer informação ainda não definida */
export const TO_BE_DEFINED = 'A definir'

// Data: 23/02/2027. Cerimônia: local em 23/11, horário (9h30) em 29/11. Recepção: local em 12/12.
export const event: EventInfo = {
  date: '2027-02-23T00:00:00-03:00',
  ceremony: {
    name: 'Igreja de São Pedro Apóstolo',
    // A igreja tem dois números; este é o do convite físico
    address: 'Av. Almirante Barroso, 1026 — Praia de Iracema, Fortaleza/CE',
    // Horário confirmado em 29/11; a contagem regressiva da Home usa este horário
    startsAt: '2027-02-23T09:30:00-03:00',
    // Coordenadas exatas do local no link do Google Maps enviado pelos noivos
    coordinates: { lat: -3.7198813, lng: -38.5137611 },
  },
  reception: {
    name: 'Vignoli',
    address: 'Rua Silva Jatahy, 529 — Meireles, Fortaleza/CE',
    // Sem horário, a pedido: o site mostra só "Recepção"
    // Coordenadas do link do Google Maps (unidade Silva Jatahy)
    coordinates: { lat: -3.7271622, lng: -38.4988699 },
  },
  // O título "Traje" já aparece no site: aqui só o tipo
  dressCode: 'Social fino',
  notes: [],
}
