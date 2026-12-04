import { useId, useRef, useState, type CSSProperties } from 'react'
import { ManualIcon } from '@/components/ManualIcons/ManualIcons'
import { Monogram } from '@/components/Monogram/Monogram'
import { Section } from '@/components/Section/Section'
import { guestManual, sectionTexts } from '@/content'
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from '@/motion/gsap'
import { scrollToElement } from '@/motion/scrollLock'
import styles from './GuestManual.module.css'

/**
 * Manual dos convidados: recomendações dos noivos para o dia (depois da confirmação).
 * As recomendações ficam guardadas num envelope lacrado com o monograma: ao tocar, o lacre
 * se solta, a aba abre, o cartão sobe e a lista aparece. Fechar roda o caminho inverso.
 * Sem recomendações cadastradas, mostra "Em construção".
 */
export function GuestManual() {
  const { intro, tips, pending, openLabel, closeLabel, letter } = guestManual
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const timeline = useRef<gsap.core.Timeline | null>(null)

  // Sequência do envelope: lacre some → aba gira para trás → cartão sobe
  useGSAP(
    () => {
      const q = gsap.utils.selector(rootRef)
      timeline.current = gsap
        .timeline({ paused: true, defaults: { ease: 'power2.inOut' } })
        .to(q(`.${styles.seal}`), { scale: 0.5, autoAlpha: 0, duration: 0.3, ease: 'power2.in' })
        .to(q(`.${styles.flap}`), { rotateX: 180, duration: 0.55 }, '-=0.05')
        // na metade do giro a aba passa para trás do cartão
        .set(q(`.${styles.flap}`), { zIndex: 0 }, '-=0.27')
        .to(q(`.${styles.letter}`), { yPercent: -48, duration: 0.6, ease: 'power3.out' }, '-=0.15')
    },
    { scope: rootRef },
  )

  function toggle(next: boolean) {
    setOpen(next)
    const tl = timeline.current
    if (!tl) return
    if (prefersReducedMotion()) tl.progress(next ? 1 : 0).pause()
    else if (next) tl.timeScale(1).play()
    else tl.timeScale(1.4).reverse()
  }

  /** Botão no fim da lista: volta ao envelope enquanto ele se fecha */
  function closeFromBottom() {
    if (rootRef.current) scrollToElement(rootRef.current, -160)
    toggle(false)
  }

  return (
    <Section id="manual" eyebrow={sectionTexts.manual.eyebrow} title={sectionTexts.manual.title}>
      <p className={styles.intro}>{intro}</p>

      {tips.length > 0 ? (
        <div ref={rootRef} className={styles.manual} data-open={open}>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => toggle(!open)}
          >
            {/* Envelope desenhado em camadas: fundo, cartão, frente, aba e lacre */}
            <span className={styles.envelope} aria-hidden="true">
              <span className={styles.back} />
              <span className={styles.letter}>
                <span className={styles.letterText}>{letter}</span>
                <span className={styles.letterRule} />
              </span>
              <svg className={styles.front} viewBox="0 0 300 200" preserveAspectRatio="none">
                <path d="M0 0 L150 108 L300 0 V200 H0 Z" />
                <path className={styles.fold} d="M0 200 L150 122 L300 200" />
              </svg>
              <span className={styles.flap}>
                <svg viewBox="0 0 300 116" preserveAspectRatio="none">
                  <path d="M0 0 L150 116 L300 0 Z" />
                </svg>
              </span>
              <span className={styles.seal}>
                <Monogram className={styles.sealMonogram} />
              </span>
            </span>
            <span className={styles.label}>{open ? closeLabel : openLabel}</span>
          </button>

          <div
            id={panelId}
            className={styles.panel}
            inert={!open}
            onTransitionEnd={(e) => {
              // a altura da página mudou: recalcula os efeitos de rolagem abaixo
              if (e.target === e.currentTarget && e.propertyName === 'grid-template-rows')
                ScrollTrigger.refresh()
            }}
          >
            <div className={styles.panelInner}>
              <ul role="list" className={styles.tips}>
                {tips.map((tip, index) => (
                  <li
                    key={tip.title}
                    className={styles.tip}
                    style={{ '--i': index } as CSSProperties}
                  >
                    <ManualIcon name={tip.icon} className={styles.icon} />
                    <div>
                      <h3 className={styles.tipTitle}>{tip.title}</h3>
                      <p className={styles.tipText}>{tip.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <button type="button" className={styles.close} onClick={closeFromBottom}>
                <span className={styles.closeArrow} aria-hidden="true" />
                {closeLabel}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className={styles.pending}>
          <p className={styles.badge}>
            <span className={styles.dot} aria-hidden="true" />
            {pending.label}
          </p>
          <p className={styles.pendingMessage}>{pending.message}</p>
        </div>
      )}
    </Section>
  )
}
