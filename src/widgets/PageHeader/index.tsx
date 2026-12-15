import styles from './index.module.scss'
import { ContentHeader } from '@/shared/components'
import { PageHeaderProps } from './types'

export const PageHeader = ({
  title,
  info,
  className,
  shadowClassName,
  style,
}: PageHeaderProps) => {
  const titleNode = title?.metaText ? (
    <>
      <h1 className={styles.titleMetaText}>{title.metaText}</h1>
      <span className={styles.title}>{title.content}</span>
    </>
  ) : (
    <h1 className={styles.title}>{title?.content}</h1>
  )

  return (
    <ContentHeader
      className={className}
      style={style}
      shadowClassName={shadowClassName}
    >
      <div className={styles.content}>
        {title?.after ? (
          <div className={styles.titleWithAddon}>
            {titleNode}
            {title.after}
          </div>
        ) : (
          titleNode
        )}

        {info && (
          <>
            <div className={styles.splitLine} />
            <div className={styles.info}>
              <p className={styles.paragraph}>{info.text}</p>
              {info.buttons}
            </div>
          </>
        )}
      </div>
    </ContentHeader>
  )
}
