import sharp from 'sharp'
import fs from 'node:fs/promises'
import path from 'node:path'

const sourcePath = 'src/assets/images/source-board-v2.png'
const outBase = 'src/assets/images'

const crops = [
  { name: 'map/world-map.png', left: 40, top: 43, width: 283, height: 260 },
  { name: 'backgrounds/home.png', left: 31, top: 340, width: 301, height: 221 },
  {
    name: 'backgrounds/senior-center.png',
    left: 351,
    top: 340,
    width: 301,
    height: 221,
  },
  {
    name: 'backgrounds/supermarket.png',
    left: 31,
    top: 566,
    width: 301,
    height: 220,
  },
  { name: 'backgrounds/park.png', left: 351, top: 566, width: 301, height: 220 },

  { name: 'items/kettle.png', left: 26, top: 742, width: 90, height: 79 },
  { name: 'items/cup.png', left: 134, top: 740, width: 93, height: 84 },
  { name: 'items/plant.png', left: 245, top: 740, width: 88, height: 84 },
  { name: 'items/stool.png', left: 343, top: 741, width: 83, height: 82 },
  { name: 'items/ring.png', left: 470, top: 723, width: 156, height: 124 },
  { name: 'items/cards.png', left: 30, top: 848, width: 88, height: 94 },
  { name: 'items/basket-small.png', left: 135, top: 850, width: 103, height: 90 },
  { name: 'items/groceries.png', left: 245, top: 844, width: 166, height: 96 },
  { name: 'items/ball.png', left: 515, top: 860, width: 90, height: 80 },
]

const run = async () => {
  await Promise.all(
    crops.map(async (crop) => {
      const outPath = path.join(outBase, crop.name)
      await fs.mkdir(path.dirname(outPath), { recursive: true })

      await sharp(sourcePath)
        .extract({
          left: crop.left,
          top: crop.top,
          width: crop.width,
          height: crop.height,
        })
        .png()
        .toFile(outPath)
    }),
  )

  console.log(`Created ${crops.length} cropped assets.`)
}

run().catch((error) => {
  console.error(error)
  process.exit(1)
})
