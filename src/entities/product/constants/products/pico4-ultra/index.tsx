import { PICO_4_GAMES } from '@/entities/game'
import { Product } from '@/entities/product'
import { AVAILABLE_PICO_4_ULTRA_GAMES } from './availableGames'
import { DOWNLOADED_PICO_4_ULTRA_GAMES } from './downloadedGames'
import { RentRule } from '@/shared/components/RentRule'
import { Li } from '@/shared/components'
import generalStyles from '@/app/lease-terms/rulesGeneral.module.scss'

export const PICO4_ULTRA_ID: Product['id'] = 'pico4-ultra'

export const PICO4_ULTRA: Product = {
  id: PICO4_ULTRA_ID,
  name: {
    base: 'VR-шлем Pico 4 Ultra',
    short: 'Pico 4 Ultra',
    cases: {
      accusative: 'VR-шлем Pico 4 Ultra',
      dative: 'VR-шлема Pico 4 Ultra',
      genitive: 'VR-шлему Pico 4 Ultra',
      instrumental: 'VR-шлем Pico 4 Ultra',
      nominative: 'VR-шлемом Pico 4 Ultra',
      prepositional: 'VR-шлеме Pico 4 Ultra',
    },
  },
  feedbackCount: 11,
  rating: 5,
  imagesURL: {
    thumbnail: `/images/products/${PICO4_ULTRA_ID}/thumbnail.webp`,
    full: `/images/products/${PICO4_ULTRA_ID}/full.webp`,
  },
  price: {
    weekdays: {
      '1': 1050,
      '2': 800,
      '3': 675,
      '4': 575,
      '5': 525,
      '6': 525,
      '7': 525,
      '10': 525,
      '14': 525,
      '21': 525,
      '30': 375,
      '60': 300,
    },
    weekends: {
      '1': 1250,
      '2': 1000,
      '3': 875,
      '4': 750,
      '5': 750,
      '6': 750,
      '7': 750,
      '10': 750,
      '14': 525,
      '21': 525,
      '30': 375,
      '60': 300,
    },
  },
  category: 'rest and leisure',
  description:
    'VR oчки Pico 4 – это мощнейший скачок в мире виртуальной и смешанной реальности. Обновленная версия с 12 ГБ оперативной памяти и поддержкой полноцветной MR-реальности. Почувствуйте разницу с обычными VR-очками!',
  games: {
    all: PICO_4_GAMES,
    available: AVAILABLE_PICO_4_ULTRA_GAMES,
    downloaded: DOWNLOADED_PICO_4_ULTRA_GAMES,
  },
  links: {
    avito:
      'https://www.avito.ru/yaroslavl/predlozheniya_uslug/vr-shlem_pico_4_ultra_arenda_prokat_7966021730',
    vk: 'https://vk.com/market/product/vr-shlem-pico-4-ultra-arenda-231455623-13029658',
  },
  equipment: [
    'VR-шлем Pico 4 Ultra',
    '2 бескольцевых беспроводных контроллера',
    '2 Силиконовых накладки на геймпады Pico 4 utlra',
    'Аккумуляторные батарейки (4 штуки)',
    'Батарейки (4 штуки)',
    'Кабель type-c и блок питания для зарядки',
    'Кабель type-c - type-c для подключения к компьютеру',
    'Защитный кейс, защитная накладка для линз и тряпочка для протирки линз',
  ],
  keywords: [
    'аренда VR Ярославль',
    'прокат VR Ярославль',
    'аренда vr шлема Ярославль',
    'прокат vr шлема Ярославль',
    'аренда vr-очков Ярославль',
    'прокат vr-очков Ярославль',
    'аренда pico4 ultra',
    'прокат pico4 ultra',
    'аренда pico4 ultra Ярославль',
    'прокат pico4 ultra Ярославль',
    'аренда пико 4 ультра Ярославль',
    'аренда пико4 ультра Ярославль',
  ],
  leaseAndTerms: (
    <RentRule title="Для Pico 4 ultra запрещено:">
      <ul className={generalStyles.ul}>
        <Li>
          Удалять игры, изменять настройки шлема, выходить из текущей учётной
          записи, создавать новый аккаунт Pico.
        </Li>
        <Li>Использовать читы, прошивать, взламывать консоль.</Li>
        <Li>Направлять линзы VR-шлема на источник света, особенно солнца.</Li>
        <Li>Поднимать очки за верхнюю стяжку.</Li>
        <Li>Выкидывать батарейки, даже если они сели.</Li>
      </ul>
    </RentRule>
  ),
}
