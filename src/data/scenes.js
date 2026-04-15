import homeBackground from '../assets/images/backgrounds/home.png'
import kashishBackground from '../assets/images/backgrounds/kashish_background.png'
import supermarketBackground from '../assets/images/backgrounds/supermarket.png'
import parkBackground from '../assets/images/backgrounds/park.png'

export const scenes = {
  home: {
    backgroundImage: homeBackground,
    draggables: [],
    dropTargets: [
      {
        id: 'home-cup',
        label: 'כוס',
        position: { x: 52, y: 72 },
        snapPosition: { x: 49, y: 70 },
      },
      {
        id: 'home-table',
        label: 'שולחן קפה',
        position: { x: 57, y: 66 },
        snapPosition: { x: 58, y: 62 },
      },
    ],
  },
  'senior-center': {
    backgroundImage: kashishBackground,
    draggables: [],
    dropTargets: [
      {
        id: 'center-table',
        label: 'שולחן',
        position: { x: 57, y: 62 },
        snapPosition: { x: 55, y: 60 },
      },
      {
        id: 'center-cup',
        label: 'כוס',
        position: { x: 52, y: 61 },
        snapPosition: { x: 50, y: 60 },
      },
      {
        id: 'center-corner',
        label: 'פינה',
        position: { x: 80, y: 36 },
        snapPosition: { x: 81, y: 37 },
      },
    ],
  },
  supermarket: {
    backgroundImage: supermarketBackground,
    draggables: [],
    dropTargets: [
      {
        id: 'market-cart',
        label: 'עגלה',
        position: { x: 39, y: 66 },
        snapPosition: { x: 39, y: 64 },
        width: 16,
        height: 20,
      },
      {
        id: 'market-checkout',
        label: 'קופה',
        position: { x: 78, y: 53 },
        snapPosition: { x: 77, y: 55 },
        width: 15,
        height: 18,
      },
    ],
  },
  park: {
    backgroundImage: parkBackground,
    draggables: [],
    dropTargets: [
      {
        id: 'park-play-area',
        label: 'אזור משחק',
        position: { x: 68, y: 59 },
        snapPosition: { x: 66, y: 59 },
      },
    ],
  },
}
