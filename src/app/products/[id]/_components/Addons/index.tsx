'use client'

import { ProductAddon } from '@/entities/product'
import { H2 } from '@/shared/components'
import { getRubleWord } from '@/shared/utils'
import Image from 'next/image'
import { useLayoutEffect, useRef, useState } from 'react'
import styles from './index.module.scss'
import { AddonsProps } from './types'

const DEFAULT_UNIT = 'сутки'

const AddonDescription = ({ text }: { text: string }) => {
  const textRef = useRef<HTMLParagraphElement>(null)
  const [expanded, setExpanded] = useState(false)
  const [overflows, setOverflows] = useState(false)

  useLayoutEffect(() => {
    const element = textRef.current
    if (!element) return

    let frame = 0
    let cancelled = false

    const measure = () => {
      if (cancelled) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (cancelled || element.clientWidth === 0 || expanded) return
        setOverflows(element.scrollHeight > element.clientHeight + 1)
      })
    }

    measure()

    const observer = new ResizeObserver(measure)
    observer.observe(element)
    window.addEventListener('resize', measure)
    void document.fonts?.ready.then(measure)

    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [text, expanded])

  return (
    <div className={styles.descriptionBlock}>
      <p
        ref={textRef}
        className={[
          styles.description,
          expanded ? styles.description_expanded : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {text}
      </p>
      {overflows && (
        <button
          type="button"
          className={styles.more}
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? 'Свернуть' : 'Подробнее'}
        </button>
      )}
    </div>
  )
}

const AddonCard = ({ addon }: { addon: ProductAddon }) => {
  const unit = addon.unit ?? DEFAULT_UNIT

  return (
    <article className={styles.card}>
      {addon.image && (
        <div className={styles.imageWrap}>
          <Image
            src={addon.image}
            alt=""
            fill
            sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
            className={styles.image}
          />
        </div>
      )}
      <div className={styles.body}>
        <h3 className={styles.name}>{addon.name}</h3>
        {addon.description && <AddonDescription text={addon.description} />}
        <p className={styles.price}>
          {addon.price}
          <span className="visually-hidden"> {getRubleWord(addon.price)}</span>
          <span aria-hidden="true"> ₽</span>
          {' / '}
          {unit}
        </p>
      </div>
    </article>
  )
}

export const Addons = ({ addons }: AddonsProps) => {
  if (!addons?.length) return null

  return (
    <section className={styles.section} aria-labelledby="product-addons-heading">
      <H2 id="product-addons-heading">Дополнительные опции</H2>
      <ul className={styles.list}>
        {addons.map((addon) => (
          <li key={addon.name}>
            <AddonCard addon={addon} />
          </li>
        ))}
      </ul>
    </section>
  )
}
