import type { ReactNode } from 'react'
import type { GuestTipIcon } from '@/content'

/*
 * Ícones de traço fino do Manual dos convidados, no mesmo estilo dos ícones
 * de "O grande dia" (viewBox 48, traço 1.4, cor do texto em volta).
 */

const PATHS: Record<GuestTipIcon, ReactNode> = {
  // Confirme sua presença: calendário com um visto
  confirm: (
    <>
      <rect x={9} y={11} width={30} height={28} rx={2} />
      <path d="M9 18h30M17 7v7M31 7v7M18 28.5l4 4 8-8" />
    </>
  ),
  // Branco é a cor da noiva: vestido de noiva
  dress: (
    <>
      <path d="M20 7v5M28 7v5M18 12h12l-2 9h-8z" />
      <path d="M20 21 10 41h28L28 21" />
      <path d="M17 41l3-10M31 41l-3-10" />
    </>
  ),
  // Evite tons de azul: camisa riscada
  noBlue: (
    <>
      <path d="M17 9 9 14l3 6 4-2v21h16V18l4 2 3-6-8-5c-1 3-4 4-7 4s-6-1-7-4z" />
      <path d="M8 41 40 7" />
    </>
  ),
  // O convite é pessoal e intransferível: envelope com coração
  invite: (
    <>
      <rect x={7} y={13} width={34} height={24} rx={2} />
      <path d="M7 15l17 10 17-10" />
      <path d="M24 35c-4-2.6-6-4.8-6-6.8a3 3 0 0 1 6-1 3 3 0 0 1 6 1c0 2-2 4.2-6 6.8z" />
    </>
  ),
  // Seja pontual: relógio
  clock: (
    <>
      <circle cx={24} cy={27} r={15} />
      <path d="M24 19v8l5 4M21 7h6M24 7v5" />
    </>
  ),
  // Celular no silencioso: celular riscado
  silent: (
    <>
      <rect x={15} y={6} width={18} height={36} rx={3} />
      <path d="M22 10h4M22 37h4M9 41 39 7" />
    </>
  ),
  // Aproveite e curta o momento: brilhos
  celebrate: (
    <path d="M22 7c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12zM36 28c.6 3.4 1.6 4.4 5 5-3.4.6-4.4 1.6-5 5-.6-3.4-1.6-4.4-5-5 3.4-.6 4.4-1.6 5-5zM12 33c.4 2.4 1.1 3.1 3.5 3.5-2.4.4-3.1 1.1-3.5 3.5-.4-2.4-1.1-3.1-3.5-3.5 2.4-.4 3.1-1.1 3.5-3.5z" />
  ),
  // Não saia sem se despedir: coração (um abraço nos noivos)
  farewell: <path d="M24 39C10 30 8 22 12 16c4-5 10-4 12 1 2-5 8-6 12-1 4 6 2 14-12 23z" />,
}

export function ManualIcon({ name, className }: { name: GuestTipIcon; className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {PATHS[name]}
    </svg>
  )
}
