export const scenes = {
  home: {
    background:
      'linear-gradient(180deg, #f8ebd7 0%, #f2d3bb 48%, #e9b38d 100%)',
    ambience: 'סלון נעים, ריח של תה באוויר.',
    items: [
      {
        id: 'kettle',
        label: 'קומקום',
        emoji: '🫖',
        position: { x: 18, y: 64 },
        draggable: true,
      },
      {
        id: 'cup',
        label: 'כוס',
        emoji: '☕',
        position: { x: 54, y: 66 },
        dropTarget: true,
      },
      {
        id: 'pillow',
        label: 'כרית',
        emoji: '🛋️',
        position: { x: 30, y: 45 },
        draggable: true,
      },
      {
        id: 'tv',
        label: 'טלוויזיה',
        emoji: '📺',
        position: { x: 70, y: 34 },
        dropTarget: true,
      },
      {
        id: 'remote',
        label: 'שלט',
        emoji: '🕹️',
        position: { x: 14, y: 37 },
        draggable: true,
      },
    ],
  },
  'senior-center': {
    background:
      'linear-gradient(180deg, #f4efd9 0%, #e9dfb8 42%, #d4c48a 100%)',
    ambience: 'שולחן קלפים, עציץ וקפה של צהריים.',
    items: [
      {
        id: 'cards',
        label: 'קלפים',
        emoji: '🃏',
        position: { x: 16, y: 58 },
        draggable: true,
      },
      {
        id: 'table',
        label: 'שולחן',
        emoji: '🪑',
        position: { x: 48, y: 54 },
        dropTarget: true,
      },
      {
        id: 'funnel',
        label: 'משפך',
        emoji: '🚿',
        position: { x: 70, y: 64 },
        draggable: true,
      },
      {
        id: 'plant',
        label: 'עציץ',
        emoji: '🪴',
        position: { x: 80, y: 36 },
        dropTarget: true,
      },
      {
        id: 'center-kettle',
        label: 'קומקום',
        emoji: '🫖',
        position: { x: 30, y: 32 },
        draggable: true,
      },
      {
        id: 'center-cup',
        label: 'כוס',
        emoji: '🍵',
        position: { x: 58, y: 30 },
        dropTarget: true,
      },
    ],
  },
  supermarket: {
    background:
      'linear-gradient(180deg, #e2f4ff 0%, #bde4f8 38%, #98d3ef 100%)',
    ambience: 'מעברים צבעוניים ועגלה שמחכה להתמלא.',
    items: [
      {
        id: 'banana',
        label: 'בננה',
        emoji: '🍌',
        position: { x: 12, y: 62 },
        draggable: true,
      },
      {
        id: 'milk',
        label: 'חלב',
        emoji: '🥛',
        position: { x: 20, y: 44 },
        draggable: true,
      },
      {
        id: 'cheese',
        label: 'גבינה',
        emoji: '🧀',
        position: { x: 30, y: 71 },
        draggable: true,
      },
      {
        id: 'cart',
        label: 'עגלה',
        emoji: '🛒',
        position: { x: 56, y: 58 },
        dropTarget: true,
      },
      {
        id: 'register',
        label: 'קופה',
        emoji: '💳',
        position: { x: 82, y: 38 },
        dropTarget: true,
      },
    ],
  },
  park: {
    background:
      'linear-gradient(180deg, #dff8cf 0%, #b8ee9b 42%, #95d56f 100%)',
    ambience: 'רוח קלה, ילד משחק, ונדנדה זזה.',
    items: [
      {
        id: 'ball',
        label: 'כדור',
        emoji: '⚽',
        position: { x: 20, y: 70 },
        draggable: true,
      },
      {
        id: 'kid',
        label: 'ילד',
        emoji: '🧒',
        position: { x: 58, y: 62 },
        dropTarget: true,
      },
      {
        id: 'swing',
        label: 'נדנדה',
        emoji: '🛝',
        position: { x: 78, y: 40 },
        dropTarget: true,
      },
      {
        id: 'kite',
        label: 'עפיפון',
        emoji: '🪁',
        position: { x: 30, y: 28 },
        draggable: true,
      },
    ],
  },
}
