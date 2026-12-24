import { renderCells, renderRows, type Cell, type Palette, type SpriteImage } from '@shared/lib/pixel'

/**
 * 시작 화면 스프라이트 (게이미피케이션 시안 Login.dc.html 의 자체 제작 도트).
 * 한 글자 = 한 픽셀, '.' 은 투명. 첫 사용 시 SVG data URI 로 1회 변환하고 캐시한다.
 */

const MASCOT_ROWS = [
  '....RRRR....',
  '..RRWWRRRR..',
  '.RRRWWRRWWR.',
  '.RWRRRRRWWR.',
  'RRWWRRRRRRRR',
  'RRWWRRWWRRRR',
  '.RRRRRWWRRR.',
  '...SSSSSS...',
  '...SKSSKSS..',
  '...SSSSSS...',
  '...SSPPSS...',
  '....SSSS....',
]
const MASCOT_PALETTE: Palette = { R: '#E8323C', W: '#FFFFFF', S: '#FFE2B8', K: '#000000', P: '#FF88AA' }

const PLAYER_ROWS = [
  '..........LL........',
  '.........LLL........',
  '........LL..........',
  '......DDDDDDD.......',
  '.....DHHHGGGGD......',
  '....DHHGGGGGGGD.....',
  '....DHGGGGGWWWKD....',
  '...DGGGGGGGWWKKD....',
  '...DGGGGGGGGWKKD....',
  '...DGGGGGGGGGGGGD...',
  '...DGGGGGGGGGPPGD...',
  '..DDGGGGGGGGGGGDD...',
  '.DGGDGGGGGGDDDD.....',
  'DGGGDGGGCCCCD.......',
  'DGGGGGGCCCCCCD......',
  '.DGGGGGCCCCCCD......',
  '..DDGGGGCCCCD.......',
  '...DGGGGGGGGD.......',
  '...DDGGDDDGGD.......',
  '...OOOO..OOOO.......',
]
const PLAYER_PALETTE: Palette = {
  D: '#06601F', G: '#1FE04F', H: '#8CFF6A', L: '#C2FF2E', W: '#FFFFFF',
  K: '#000000', P: '#FF3D8E', C: '#FFF27A', O: '#FF8A00',
}

const BLOB_TOP = [
  '............',
  '...VVVVVV...',
  '..VVVVVVVV..',
  '.VVWWVVWWVV.',
  '.VVWKVVWKVV.',
  '.VVVVVVVVVV.',
  '.VVVVLLVVVV.',
  '.VVVVVVVVVV.',
  '..VVVVVVVV..',
]
const BLOB_PALETTE: Palette = { V: '#9955FF', W: '#FFFFFF', K: '#000000', L: '#FF5577' }
const TRAPPED_PALETTE: Palette = { V: '#4FC3F7', W: '#FFFFFF', K: '#000000', L: '#FF5577' }
const LEGS_A = ['..VV....VV..', '..VV....VV..', '.VVV....VVV.']
const LEGS_B = ['...VV..VV...', '...VV..VV...', '..VVV..VVV..']

const COFFEE_ROWS = [
  '.S..S.....',
  '..S..S....',
  '..........',
  'WWWWWWW...',
  'WBBBBBW...',
  'WBBBBBWWW.',
  'WBBBBBW.W.',
  'WBBBBBWWW.',
  'WBBBBBW...',
  '.WWWWW....',
]
const COFFEE_PALETTE: Palette = { S: '#DDDDDD', W: '#FFFFFF', B: '#8B4A20' }

const STAR_ROWS = [
  '....YY....',
  '....YY....',
  '...YYYY...',
  'YYYYYYYYYY',
  '.YYYYYYYY.',
  '..YYYYYY..',
  '..YYYYYY..',
  '.YYY..YYY.',
  '.YY....YY.',
  'YY......YY',
]
const STAR_PALETTE: Palette = { Y: '#FFDD33' }

// 로고 뒤 구름: 겹친 원 11개의 합집합, 테두리는 주황, 군데군데 반짝이는 칸
const CLOUD_CIRCLES: ReadonlyArray<readonly [number, number, number]> = [
  [9, 9, 7], [16, 5, 6], [24, 4, 6], [31, 7, 6], [34, 12, 5], [27, 15, 5],
  [19, 15, 6], [10, 15, 5], [5, 12, 4], [20, 10, 9], [29, 10, 7],
]
// 구름은 x 1~39 칸을 차지한다. 양옆을 한 칸씩 비워 이미지 가운데에 오게 41칸
const CLOUD_W = 41
const CLOUD_H = 20

function cloudCells(): Cell[] {
  const inCloud = (x: number, y: number) => CLOUD_CIRCLES.some(([cx, cy, r]) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r)
  const cells: Cell[] = []
  for (let y = 0; y < CLOUD_H; y++) {
    for (let x = 0; x < CLOUD_W; x++) {
      if (!inCloud(x, y)) continue
      const edge = !inCloud(x - 1, y) || !inCloud(x + 1, y) || !inCloud(x, y - 1) || !inCloud(x, y + 1)
      const spark = (x * 7 + y * 13) % 29 === 0
      cells.push({ x, y, color: edge ? '#FF8A1F' : spark ? '#FFE680' : '#FFD23F' })
    }
  }
  return cells
}

export interface ArcadeSprites {
  mascot: SpriteImage
  player: SpriteImage
  enemyA: SpriteImage
  enemyB: SpriteImage
  trapped: SpriteImage
  coffee: SpriteImage
  star: SpriteImage
  cloud: SpriteImage
}

/** 셀 1개를 화면 몇 px 로 그릴지 */
export const SPRITE_SCALE = {
  mascot: 4,
  player: 4,
  enemy: 4,
  trapped: 3,
  item: 4,
} as const

let cached: ArcadeSprites | undefined

export function getSprites(): ArcadeSprites {
  cached ??= {
    mascot: renderRows('arcade-mascot', MASCOT_ROWS, MASCOT_PALETTE),
    player: renderRows('arcade-player', PLAYER_ROWS, PLAYER_PALETTE),
    enemyA: renderRows('arcade-enemy-a', [...BLOB_TOP, ...LEGS_A], BLOB_PALETTE),
    enemyB: renderRows('arcade-enemy-b', [...BLOB_TOP, ...LEGS_B], BLOB_PALETTE),
    trapped: renderRows('arcade-trapped', [...BLOB_TOP, ...LEGS_A], TRAPPED_PALETTE),
    coffee: renderRows('arcade-coffee', COFFEE_ROWS, COFFEE_PALETTE),
    star: renderRows('arcade-star', STAR_ROWS, STAR_PALETTE),
    cloud: renderCells('arcade-cloud', cloudCells(), CLOUD_W, CLOUD_H),
  }
  return cached
}
