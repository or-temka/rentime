import { ProductCardProps } from './types'
import styles from './index.module.scss'
import Image from 'next/image'
import { Stars } from '@/shared/components'
import Link from 'next/link'
import { ROUTES } from '@/config/routes'
import { ProductNewFlag } from '../ProductNewFlag'

export const ProductCard = ({
  id,
  name,
  imagesURL,
  rating,
  feedbackCount,
  classNames,
  isNew,
}: ProductCardProps) => {
  const productRoute = ROUTES.PRODUCTS.PRODUCT(id)

  return (
    <div className={[styles.container, classNames?.container].join(' ')}>
      {isNew && <ProductNewFlag className={styles.newFlag} />}
      <Link href={productRoute} className={styles.imageContainer}>
        <Image
          src={imagesURL.thumbnail}
          alt={name.base}
          width={626}
          height={363}
          className={styles.image}
        />
      </Link>
      <div className={[styles.content, classNames?.content].join(' ')}>
        <Link href={productRoute} className={styles.goArrow}></Link>
        <div className={styles.hoverCircle} />
        <div className={styles.info}>
          <h4 className={styles.name} title={name.base}>
            <Link href={productRoute} className={styles.name__link}>
              {name.base}
            </Link>
          </h4>
          <div className={styles.reviews}>
            <Stars
              rating={rating}
              classNames={{
                star: styles.star,
                container: styles.starContainer,
              }}
            />
            <span className={styles.feedbackCount}>
              отзывов: {feedbackCount}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export type * from './types'
