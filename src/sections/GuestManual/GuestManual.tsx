import { useId, useState, type CSSProperties } from 'react'
import { ManualIcon } from '@/components/ManualIcons/ManualIcons'
import { Section } from '@/components/Section/Section'
import { guestManual, sectionTexts } from '@/content'
import { ScrollTrigger } from '@/motion/gsap'
import styles from './GuestManual.module.css'

/**
 * Manual dos convidados: recomendações dos noivos para o dia (depois da confirmação).
 * Fica recolhido atrás do botão "Abrir o manual", para não alongar o site; cada
 * recomendação tem um ícone. Sem recomendações cadastradas, mostra "Em construção".
 */
export function GuestManual() {
  const { intro, tips, pending, openLabel, closeLabel } = guestManual
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <Section id="manual" eyebrow={sectionTexts.manual.eyebrow} title={sectionTexts.manual.title}>
      <p className={styles.intro}>{intro}</p>

      {tips.length > 0 ? (
        <div className={styles.manual} data-open={open}>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
          >
            {/* Círculo com "+": um anel pulsa devagar enquanto o manual está fechado */}
            <span className={styles.toggleIcon} aria-hidden="true" />
            <span>{open ? closeLabel : openLabel}</span>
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
