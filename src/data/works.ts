export interface Tag {
  label: string
  green?: boolean
}

export interface Work {
  id: string
  title: string
  description: string
  image: string
  url: string
  tags: Tag[]
}

export const works: Work[] = [
  {
    id: 'tetris',
    title: 'Tetris — Web Edition',
    description:
      'Manus を使いブラウザで動作するテトリスを実装。ホールド・ネクスト・スコアシステムを完備。',
    image: 'tetris',
    url: 'https://tetrismod-hund3oe6.manus.space',
    tags: [
      { label: 'Manus', green: true },
      { label: 'JavaScript' },
      { label: 'HTML / CSS' },
    ],
  },
  {
    id: 'puyo',
    title: 'Puyo Puyo — Web Edition',
    description:
      'Claude との対話でゲームロジックを設計。連鎖・スコア・ネクスト表示を実装したぷよぷよ。',
    image: 'puyo',
    url: '#',
    tags: [
      { label: 'Claude', green: true },
      { label: 'Next.js' },
      { label: 'React' },
      { label: 'TypeScript' },
    ],
  },
]
