import { MainContentContainer, RentButton } from '@/shared/components'
import { PageHeader } from '@/widgets'
import styles from './page.module.scss'
import NotFound from '@/app/not-found'
import {
  Addons,
  Advertisement,
  InstanceOfGames,
  ProductInformation,
} from './_components'
import { Metadata } from 'next'
import { PRODUCTS, ProductNewFlag } from '@/entities/product'
import { hasMainInstruction } from '@/entities/product/instructions'
import { TextWithResourceBtn } from './_components/TextWithResourceBtn'

interface ProductPageProps {
  params: Promise<{ id: string }>
}

async function getProduct(id: string) {
  return PRODUCTS[id] ?? null
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params
  const product = await getProduct(id)

  if (!product) {
    return {
      title: 'Товар не найден | Rentime',
    }
  }

  return {
    title: `${product.name.base} — аренда в Ярославле | Rentime`,
    description:
      product.description ||
      `Арендуйте ${product.name.cases.instrumental} в Ярославле на выгодных условиях. Rentime — удобно и быстро!`,
    keywords: [
      product.name.base,
      `аренда ${product.name.cases.dative}`,
      `${product.name.base} Ярославль`,
      `аренда ${product.name.base} Ярославль`,
      `взять ${product.name.cases.instrumental} в аренду`,
      `взять ${product.name.cases.instrumental} в прокат`,
      `арендовать ${product.name.cases.instrumental}`,
      ...(product.keywords || []),
    ],
    openGraph: {
      title: `${product.name.base} — аренда в Ярославле | Rentime`,
      description:
        product.description ||
        `Выгодная аренда ${product.name.cases.dative} в Ярославле. Rentime — сервис проката нужных вещей.`,
      url: `https://rentime.ru/products/${product.id}`,
      siteName: 'Rentime',
      images: [
        {
          url: product.imagesURL.thumbnail || '/opengraph-image.webp',
          width: 1200,
          height: 630,
          alt: `${product.name.base} — аренда в Ярославле | Rentime`,
        },
      ],
      locale: 'ru_RU',
      type: 'website',
    },
    metadataBase: new URL(`https://rentime.ru/products/${product.id}`),
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params
  const product = await getProduct(id)

  if (!product) {
    return <NotFound />
  }

  return (
    <main>
      <PageHeader
        title={{
          content: product.name.short,
          metaText: product.name.base,
          after: product.isNew ? <ProductNewFlag /> : undefined,
        }}
        info={{
          text: product.description || '',
          buttons: (
            <a href={product.links?.vk} target="_blank">
              <RentButton href="" />
            </a>
          ),
        }}
        className={styles.pageHeader}
        style={{
          backgroundImage: `url(${product.imagesURL.full}), linear-gradient(135deg, #000000 0%, #000000d0 100%)`,
        }}
      />

      <MainContentContainer>
        <ProductInformation
          product={product}
          hasMainInstruction={hasMainInstruction(product.id)}
        />
        <Addons addons={product.addons} />
        <InstanceOfGames product={product} />
        {product.textWithResourceBtn && (
          <TextWithResourceBtn {...product.textWithResourceBtn} />
        )}
        <Advertisement product={product} />
      </MainContentContainer>
    </main>
  )
}
