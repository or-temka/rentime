import { GameRecord, Games } from '@/entities/game'
import { ReactNode } from 'react'

export type ProductPriceForDays = number

export type ProductAddon = {
  name: string
  description?: string
  image?: string
  price: number
  /**
   * Единица измерения стоимости.
   * Если не указана, на карточке показывается «сутки».
   */
  unit?: string
}

export type dayKey =
  | '1'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7'
  | '10'
  | '14'
  | '21'
  | '30'
  | '60'

export type Product = {
  id: string
  /**
   * Красный флажок «Новинка»: на карточке в правом верхнем углу,
   * на странице товара — сразу после названия.
   */
  isNew?: boolean
  name: {
    base: string
    short: string
    cases: {
      nominative: string
      genitive: string
      dative: string
      accusative: string
      instrumental: string
      prepositional: string
    }
  }
  feedbackCount: number
  rating: number
  imagesURL: {
    thumbnail: string
    full: string
  }
  price: {
    useOnlyWeekdaysPrice?: boolean
    /**
     * Рабочие дни
     *
     * цена 0, если продажа по такому количеству дней не разрешена
     */
    weekdays: Record<dayKey, ProductPriceForDays>
    weekdaysHideDays?: dayKey[]
    /**
     * Выходные и праздничные дни
     *
     * цена 0, если продажа по такому количеству дней не разрешена
     */
    weekends: Record<dayKey, ProductPriceForDays>
    weekendsHideDays?: dayKey[]
  }
  description?: string
  category?: ProductCategory
  games?: {
    all?: GameRecord
    available?: Games
    downloaded?: string[]
  }
  links?: {
    avito?: string
    vk?: string
  }
  equipment?: string[]
  addons?: ProductAddon[]
  keywords?: string[]
  markup?: {
    listOfGames?: {
      desc?: string
    }
  }
  textWithResourceBtn?: {
    text: string
    button: {
      text: string
      link: string
    }
  }
  leaseAndTerms?: ReactNode
}

export type ProductCategory =
  | 'rest and leisure'
  | 'health'
  | 'for home'
  | 'tourism'
