import { ProductCardProps, productCattegoryMap } from '@/entities/product'
import { SegmentedSelectOption } from '@/shared/components'
import { Sort } from './types'
import { PLAYSTATION5 } from '@/entities/product/constants/products/playstation5'
import { PLAYSTATION5_GTA6 } from '@/entities/product/constants/products/playstation5-gta6'
import { STEAM_DECK_OLED } from '@/entities/product/constants/products/steam-deck-oled'
import { LOGITECH_G29 } from '@/entities/product/constants/products/logitech-g29'
import { DISK_FOR_PS5 } from '@/entities/product/constants/products/disk-for-ps5'
import { DUALSENSE } from '@/entities/product/constants/products/dualsense'
import { PICO4_ULTRA } from '@/entities/product/constants/products/pico4-ultra'
import { CRUTCHES } from '@/entities/product/constants/products/crutches'
import { CLEANBOT_TURBO } from '@/entities/product/constants/products/cleanbot-turbo'
import { KARCHER_SC4_DELUXE } from '@/entities/product/constants/products/karcher-sc4-deluxe'
import { KARCHER_PUZZI_8_1 } from '@/entities/product/constants/products/karcher-puzzi-8-1'

export const sortMap: Record<Sort, string> = {
  no: 'по популярности',
  bottom: 'сначала дешевле',
  top: 'сначала дороже',
}

export const DEFAULT_CATEGORY_OPTION: SegmentedSelectOption = {
  label: 'Все',
  value: 'all',
}

export const productCategoriesOptions: SegmentedSelectOption[] = [
  {
    value: 'rest and leisure',
    label: productCattegoryMap['rest and leisure'],
  },
  {
    value: 'for home',
    label: productCattegoryMap['for home'],
  },
  {
    value: 'health',
    label: productCattegoryMap.health,
  },
  {
    value: 'tourism',
    label: productCattegoryMap['tourism'],
  },
]

export const products: ProductCardProps[] = [
  PLAYSTATION5,
  PLAYSTATION5_GTA6,
  STEAM_DECK_OLED,
  KARCHER_PUZZI_8_1,
  KARCHER_SC4_DELUXE,
  CLEANBOT_TURBO,
  PICO4_ULTRA,
  LOGITECH_G29,
  DISK_FOR_PS5,
  DUALSENSE,
  CRUTCHES,
]
