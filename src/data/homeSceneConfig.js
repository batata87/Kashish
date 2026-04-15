import homeBackground from '../assets/images/backgrounds/home.png'
import kumkumImage from '../assets/images/items/home_items/kumkum.png'
import mashpechImage from '../assets/images/items/home_items/mashpech.png'
import laptopImage from '../assets/images/items/home_items/laptop.png'
import teaImage from '../assets/images/items/home_items/tea.png'
import atzizImage from '../assets/images/items/home_items/atziz.png'

export const homeSceneConfig = {
  id: 'home',
  title: 'בית',
  backgroundImage: homeBackground,
  centerTarget: {
    id: 'home-center',
    position: { x: 54, y: 69 },
    radius: 17,
  },
  objects: [
    {
      id: 'tea-result',
      image: teaImage,
      position: { x: 51, y: 69 },
      size: 'medium',
    },
    {
      id: 'atziz-result',
      image: atzizImage,
      position: { x: 58, y: 68 },
      size: 'medium',
    },
  ],
  toolboxItems: [
    {
      id: 'kumkum',
      image: kumkumImage,
      size: 'medium',
    },
    {
      id: 'mashpech',
      image: mashpechImage,
      size: 'small',
    },
    {
      id: 'laptop',
      image: laptopImage,
      size: 'medium',
    },
  ],
  interactionRules: [
    {
      id: 'kumkum-to-tea',
      draggableId: 'kumkum',
      targetId: 'home-center',
      result: {
        placeObjectId: 'tea-result',
      },
    },
    {
      id: 'mashpech-to-atziz',
      draggableId: 'mashpech',
      targetId: 'home-center',
      result: {
        placeObjectId: 'atziz-result',
      },
    },
    {
      id: 'laptop-to-center',
      draggableId: 'laptop',
      targetId: 'home-center',
      result: {
        floatingText: 'אני רוצה לצאת לפנסיה',
        floatingTextPosition: { x: 54, y: 55 },
        floatingTextDurationMs: 5000,
      },
    },
  ],
}
