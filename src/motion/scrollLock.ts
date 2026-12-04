import type Lenis from 'lenis'

/** Instância ativa do Lenis (null no toque com movimento reduzido ou antes de montar). */
let activeLenis: Lenis | null = null

export function registerLenis(lenis: Lenis | null) {
  activeLenis = lenis
}

/** Trava a rolagem da página (ex.: menu em tela cheia aberto). */
export function lockScroll() {
  activeLenis?.stop()
  document.documentElement.style.overflow = 'hidden'
}

export function unlockScroll() {
  document.documentElement.style.overflow = ''
  activeLenis?.start()
}

/** Rola a página até o elemento, suave (pelo Lenis, quando ativo). */
export function scrollToElement(el: HTMLElement, offset = 0) {
  if (activeLenis) {
    activeLenis.scrollTo(el, { offset, duration: 0.9 })
    return
  }
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const top = el.getBoundingClientRect().top + window.scrollY + offset
  window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
}
