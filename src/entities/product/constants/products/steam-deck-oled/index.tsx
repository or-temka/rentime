import { STEAM_DECK_GAMES } from '@/entities/game'
import { Product } from '@/entities/product'
import { AVAILABLE_STEAM_DECK_OLED_GAMES } from './availableGames'
import { RentRule } from '@/shared/components/RentRule'
import { Li } from '@/shared/components'
import generalStyles from '@/app/lease-terms/rulesGeneral.module.scss'

export const STEAM_DECK_OLED_ID: Product['id'] = 'steam-deck-oled'

export const STEAM_DECK_OLED: Product = {
  id: STEAM_DECK_OLED_ID,
  isNew: true,
  name: {
    base: 'Портативная консоль Steam Deck OLED',
    short: 'Steam Deck OLED',
    cases: {
      accusative: 'портативная консоль Steam Deck OLED',
      dative: 'портативной консоли Steam Deck OLED',
      genitive: 'портативной консоли Steam Deck OLED',
      instrumental: 'портативную консоль Steam Deck OLED',
      nominative: 'портативной консолью Steam Deck OLED',
      prepositional: 'портативной консоли Steam Deck OLED',
    },
  },
  feedbackCount: 0,
  rating: 0,
  imagesURL: {
    thumbnail: `/images/products/${STEAM_DECK_OLED_ID}/thumbnail.webp`,
    full: `/images/products/${STEAM_DECK_OLED_ID}/full.webp`,
  },
  price: {
    useOnlyWeekdaysPrice: true,
    weekdaysHideDays: ['5', '6', '7', '10', '21'],
    weekdays: {
      '1': 790,
      '2': 680,
      '3': 580,
      '4': 470,
      '5': 470,
      '6': 470,
      '7': 470,
      '10': 470,
      '14': 380,
      '21': 380,
      '30': 290,
      '60': 240,
    },
    weekendsHideDays: ['5', '6', '7', '10', '21'],
    weekends: {
      '1': 790,
      '2': 680,
      '3': 580,
      '4': 470,
      '5': 470,
      '6': 470,
      '7': 470,
      '10': 470,
      '14': 380,
      '21': 380,
      '30': 290,
      '60': 240,
    },
  },
  category: 'rest and leisure',
  description:
    'Steam Deck OLED — портативная игровая консоль с ярким OLED-экраном, высокой автономностью и библиотекой игр Steam. Играйте дома, в дороге и в поездках.',
  games: {
    all: STEAM_DECK_GAMES,
    available: AVAILABLE_STEAM_DECK_OLED_GAMES,
  },
  links: {
    vk: '',
  },
  equipment: [
    'Портативная консоль Steam Deck OLED',
    'Блок питания',
    'Кабель USB-C для зарядки',
    'Защитный чехол для переноски',
    'Тряпочка для протирки экрана',
  ],
  keywords: [
    'аренда steam deck',
    'прокат steam deck',
    'арендовать steam deck',
    'аренда steam deck Ярославль',
    'прокат steam deck Ярославль',
    'аренда steam deck oled',
    'прокат steam deck oled',
    'арендовать steam deck oled',
    'аренда steam deck oled Ярославль',
    'прокат steam deck oled Ярославль',
    'аренда стим дек',
    'прокат стим дек',
    'арендовать стим дек',
    'аренда стим дек Ярославль',
    'прокат стим дек Ярославль',
    'аренда стимдек',
    'прокат стимдек',
    'аренда стимдек Ярославль',
    'прокат стимдек Ярославль',
    'аренда портативной консоли',
    'прокат портативной консоли',
    'аренда портативной консоли Ярославль',
    'прокат портативной консоли Ярославль',
  ],
  markup: {
    listOfGames: {
      desc: `В библиотеке Steam игр гораздо больше — здесь показана только часть.
      Если вам нужна определенная игра и вы не увидели ее в этом списке, напишите нам для уточнения наличия.`,
    },
  },
  leaseAndTerms: (
    <RentRule title="Для Steam Deck OLED запрещено:">
      <ul className={generalStyles.ul}>
        <Li>
          Изменять настройки консоли, выходить из текущей учётной записи Steam,
          менять пароль и платёжные данные.
        </Li>
        <Li>
          Нарушать правила Steam, в том числе использовать нецензурную лексику и
          оскорбления в онлайн-играх.
        </Li>
        <Li>
          Осуществлять любые действия, ведущие к блокировке консоли или аккаунта,
          в том числе использование читов, ботов и стороннего программного
          обеспечения.
        </Li>
        <Li>
          Перепрошивать устройство и устанавливать другую операционную систему.
        </Li>
        <Li>
          Отключать кабель питания, пока консоль устанавливает обновления или
          игры.
        </Li>
        <Li>
          Оставлять консоль рядом с источниками тепла, в пыльных или влажных
          местах.
        </Li>
      </ul>
    </RentRule>
  ),
}
