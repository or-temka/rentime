import styles from './index.module.scss'

type ProductNewFlagProps = {
  className?: string
}

export const ProductNewFlag = ({ className }: ProductNewFlagProps) => {
  return (
    <span className={[styles.flag, className].filter(Boolean).join(' ')}>
      Новинка
    </span>
  )
}
