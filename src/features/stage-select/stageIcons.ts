import { renderRows, type Palette, type SpriteImage } from '@shared/lib/pixel'

/**
 * 스테이지 선택 화면 아이콘 (자체 제작 도트, 가로 12칸).
 * 한 글자 = 한 픽셀, '.' 은 투명. tint 는 칸·미리보기 배경색.
 */
const PALETTE: Palette = {
  K: '#1a1030',
  W: '#ffffff',
  R: '#ff4d5e',
  Y: '#ffe94a',
  G: '#5be37d',
  B: '#3f7bff',
  C: '#6fe0ff',
  P: '#ff88cc',
  O: '#ff9a2e',
  S: '#aeb4cc',
  N: '#8a4b24',
}

interface IconDef {
  tint: string
  rows: readonly string[]
}

export const STAGE_ICONS: Readonly<Record<string, IconDef>> = {
  // 브라우저 창
  '01': {
    tint: '#2f62c9',
    rows: [
      'SSSSSSSSSSSS',
      'SRSYSGSSSSSS',
      'SSSSSSSSSSSS',
      'SWWWWWWWWWWS',
      'SWBBBBBWWWWS',
      'SWWWWWWWWWWS',
      'SWKKKKKKKWWS',
      'SWWWWWWWWWWS',
      'SWKKKKKWWWWS',
      'SWWWWWWWWWWS',
      'SSSSSSSSSSSS',
    ],
  },
  // 계산기
  '02': {
    tint: '#8a3fc4',
    rows: [
      '.SSSSSSSSSS.',
      '.SGGGGGGGGS.',
      '.SGGGGKGKGS.',
      '.SGGGGGGGGS.',
      '.SSSSSSSSSS.',
      '.SWWSWWSOOS.',
      '.SWWSWWSOOS.',
      '.SSSSSSSSSS.',
      '.SWWSWWSOOS.',
      '.SWWSWWSOOS.',
      '.SSSSSSSSSS.',
    ],
  },
  // 깔때기
  '03': {
    tint: '#1d8a86',
    rows: [
      'YYYYYYYYYYYY',
      '.YOOOOOOOOY.',
      '..YOOOOOOY..',
      '...YOOOOY...',
      '....YOOY....',
      '....YOOY....',
      '....YOOY....',
      '....YOOY....',
      '....YYYY....',
      '............',
      '.....CC.....',
      '.....CC.....',
    ],
  },
  // 터미널
  '04': {
    tint: '#2c8a4b',
    rows: [
      'SSSSSSSSSSSS',
      'SKKKKKKKKKKS',
      'SKGKKKKKKKKS',
      'SKKGKKKKKKKS',
      'SKKKGKKKKKKS',
      'SKKGKKKKKKKS',
      'SKGKKGGGGKKS',
      'SKKKKKKKKKKS',
      'SSSSSSSSSSSS',
      '....SSSS....',
      '..SSSSSSSS..',
    ],
  },
  // 집
  '05': {
    tint: '#d07a1e',
    rows: [
      '.....RR.....',
      '....RRRR....',
      '...RRRRRR...',
      '..RRRRRRRR..',
      '.RRRRRRRRRR.',
      'RRRRRRRRRRRR',
      '.WWWWWWWWWW.',
      '.WCCWWWNNWW.',
      '.WCCWWWNNWW.',
      '.WWWWWWNYWW.',
      '.WWWWWWNNWW.',
    ],
  },
  // 카드
  '06': {
    tint: '#3b5bb5',
    rows: [
      'PPPPPPPPPPPP',
      'PWWWWWWWWWWP',
      'PWCCCCCCCCWP',
      'PWCCCYYCCCWP',
      'PWCCYYYYCCWP',
      'PWCCCCCCCCWP',
      'PWWWWWWWWWWP',
      'PWKKKKKKWWWP',
      'PWWWWWWWWWWP',
      'PWSSSSWWWWWP',
      'PPPPPPPPPPPP',
    ],
  },
  // +1
  '07': {
    tint: '#a33a7c',
    rows: [
      '..........YY',
      '.........YYY',
      '..GG....YYYY',
      '..GG......YY',
      'GGGGGG....YY',
      'GGGGGG....YY',
      '..GG......YY',
      '..GG......YY',
      '..........YY',
      '........YYYY',
    ],
  },
  // 타이머
  '08': {
    tint: '#b8432f',
    rows: [
      '....SSSS....',
      '.....SS.....',
      '...WWWWWW...',
      '..WKKKKKKW..',
      '.WKKKRKKKKW.',
      '.WKKKRKKKKW.',
      '.WKKKRKKKKW.',
      '.WKKKRRRKKW.',
      '.WKKKKKKKKW.',
      '..WKKKKKKW..',
      '...WWWWWW...',
    ],
  },
  // 체크리스트
  '09': {
    tint: '#2f7fb0',
    rows: [
      '....SSSS....',
      '.NNNSSSSNNN.',
      '.NWWWWWWWWN.',
      '.NGWKKKKKWN.',
      '.NWWWWWWWWN.',
      '.NGWKKKKWWN.',
      '.NWWWWWWWWN.',
      '.NRWKKKKKWN.',
      '.NWWWWWWWWN.',
      '.NNNNNNNNNN.',
    ],
  },
  // 톱니바퀴
  '10': {
    tint: '#5a4bb8',
    rows: [
      '....CCCC....',
      '.CC.CCCC.CC.',
      '.CCCCCCCCCC.',
      '..CCCCCCCC..',
      'CCCC....CCCC',
      'CCC......CCC',
      'CCC......CCC',
      'CCCC....CCCC',
      '..CCCCCCCC..',
      '.CCCCCCCCCC.',
      '.CC.CCCC.CC.',
      '....CCCC....',
    ],
  },
  // 번개
  '11': {
    tint: '#3a4a8f',
    rows: [
      '......YYYY..',
      '.....YYYY...',
      '....YYYY....',
      '...YYYY.....',
      '..YYYYYYYY..',
      '.YYYYYYYY...',
      '.....YYY....',
      '....YYY.....',
      '...YYY......',
      '...YY.......',
      '..YY........',
      '..Y.........',
    ],
  },
  // 연결된 노드
  '12': {
    tint: '#1f7a6b',
    rows: [
      '....PPPP....',
      '....PPPP....',
      '....PPPP....',
      '.....SS.....',
      '.SSSSSSSSSS.',
      '.S...SS...S.',
      '.S...SS...S.',
      'CCC.CCCC.CCC',
      'CCC.CCCC.CCC',
      'CCC.CCCC.CCC',
    ],
  },
  // 일기장
  '13': {
    tint: '#a8662a',
    rows: [
      '.RRRRRRRRRR.',
      '.RNRRRRRRRR.',
      '.RNYYYYYYYR.',
      '.RNYKYYYKYR.',
      '.RNYKYYYKYR.',
      '.RNYYYYYYYR.',
      '.RNYKYYYKYR.',
      '.RNYYKKKYYR.',
      '.RNYYYYYYYR.',
      '.RNRRRRRRRR.',
      '.WWWWWWWWWW.',
      '.RRRRRRRRRR.',
    ],
  },
  // 깃발
  '14': {
    tint: '#2b6fa8',
    rows: [
      '.SS.........',
      '.SSRRRRR....',
      '.SSRRRRRRRR.',
      '.SSRRWWRRRR.',
      '.SSRRWWRRRR.',
      '.SSRRRRRRRR.',
      '.SS...RRRRR.',
      '.SS.........',
      '.SS.........',
      '.SS.........',
      'SSSSS.......',
    ],
  },
}

/** 아이콘이 없는 스테이지용 물음표 */
const FALLBACK: IconDef = {
  tint: '#343a6e',
  rows: ['..YYYYYY..', '.YY....YY.', '.YY....YY.', '......YY..', '....YY....', '....YY....', '..........', '....YY....', '....YY....'],
}

export function getStageIcon(id: string): { tint: string; sprite: SpriteImage } {
  const { tint, rows } = STAGE_ICONS[id] ?? FALLBACK
  return { tint, sprite: renderRows(`stage-icon-${STAGE_ICONS[id] ? id : 'fallback'}`, rows, PALETTE) }
}
