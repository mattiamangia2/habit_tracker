import type { Card, Item, Row, Shot, State } from './types'
import { iso, mondayOf } from './dates'

let n = 0
export const uid = () => Date.now().toString(36) + (n++).toString(36) + Math.random().toString(36).slice(2, 6)

export const item = (text: string, detail = '', tag = '', done = false): Item => ({ id: uid(), text, detail, tag, done })
const row = (day: number, kind: string, title: string, pic: string): Row => ({ id: uid(), day, kind, title, pic })

/** A placeholder "screenshot": an emoji on a soft colour, as an SVG data URL. */
function fakeShot(emoji: string, bg: string, line: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400" viewBox="0 0 300 400">
<rect width="300" height="400" rx="24" fill="${bg}"/>
<text x="150" y="190" font-size="110" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
<text x="150" y="315" font-family="Georgia, serif" font-size="24" text-anchor="middle" fill="#3a302b">${line}</text>
<rect x="70" y="340" width="160" height="10" rx="5" fill="#00000018"/></svg>`
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
}

const shot = (emoji: string, bg: string, line: string, caption: string, bin: Shot['bin']): Shot => ({
  id: uid(),
  img: fakeShot(emoji, bg, line),
  caption,
  bin,
  added: Date.now(),
})

export function blankDays(): string[] {
  return ['', '', '', '', '', '', '']
}

export function newCard(type: Card['type'], col: number): Card {
  const base = { id: uid(), col }
  switch (type) {
    case 'focus':
      return { ...base, type, color: 'orange', title: "Tonight's one thing", text: 'One thing for tonight', note: '', done: false }
    case 'tally':
      return { ...base, type, color: 'sun', title: 'On this board' }
    case 'list':
      return { ...base, type, color: 'paper', title: 'New list', items: [], footer: '' }
    case 'moves':
      return { ...base, type, color: 'mint', title: 'Movement this week', marks: [0, 0, 0, 0, 0, 0, 0], items: [], footer: '' }
    case 'plan':
      return { ...base, type, color: 'peach', title: 'This week', tag: '', rows: [], footer: '' }
    case 'kept':
      return { ...base, type, color: 'sky', title: 'Kept from my screenshots' }
  }
}

export function emptyState(): State {
  return {
    version: 1,
    weekOf: iso(mondayOf()),
    days: blankDays(),
    cards: [newCard('focus', 0), newCard('tally', 0), newCard('list', 1), newCard('plan', 2), newCard('kept', 3)],
    shots: [],
  }
}

export function sampleState(): State {
  const chicken = shot('🍗', '#f6e7c8', 'Sheet-pan dinner', 'Sheet-pan chicken', 'recipe')
  const soup = shot('🍲', '#efe3d2', 'Wild rice soup', 'Wild rice soup', 'recipe')
  const cards: Card[] = [
    {
      id: uid(), col: 0, type: 'focus', color: 'orange', title: "Tonight's one thing",
      text: 'Camera roll, sorted.', note: 'Tap “Sort” on the screenshots card. Ten minutes, tops.', done: false,
    },
    { id: uid(), col: 0, type: 'tally', color: 'sun', title: 'On this board' },
    {
      id: uid(), col: 0, type: 'moves', color: 'mint', title: 'Movement this week',
      marks: [2, 0, 2, 2, 0, 1, 0],
      items: [item('Row', '20 min', 'Mon', true), item('Walk with the dogs', '', 'Wed', true), item('Pilates', '', 'Thu', true), item('Long walk', '', 'Sat')],
      footer: 'Rest counts too.',
    },
    {
      id: uid(), col: 1, type: 'list', color: 'paper', title: 'The business',
      items: [item('Approve the Q1 plan', '', 'Mon'), item('Second interview, ops lead', '', 'Tue'), item('Numbers review with my CFO', '', 'Tue')],
      footer: '',
    },
    {
      id: uid(), col: 1, type: 'list', color: 'lilac', title: 'Needs a reply',
      items: [item('Sign up for the co-op field trip'), item("Confirm the kids' cleanings"), item('Sign off on the launch email')],
      footer: 'Everything else in the inbox can wait',
    },
    {
      id: uid(), col: 2, type: 'list', color: 'lemon', title: 'School on Monday',
      items: [item('Math', 'Lesson 14', 'Big kid'), item('Read-aloud', 'Chapter 6', 'Together'), item('Nature walk + journal', '2pm', 'Little one')],
      footer: '',
    },
    {
      id: uid(), col: 2, type: 'plan', color: 'peach', title: 'Content this week', tag: 'From my saves',
      rows: [
        row(0, 'Reel', 'Sorting my screenshots', '🎞️'),
        row(2, 'Carousel', 'The mental load list', '📝'),
        row(4, 'Story', "What's for dinner tonight", '🥗'),
        row(6, 'Reel', 'My Sunday Reset', '📓'),
      ],
      footer: '8 more saved for inspiration',
    },
    {
      id: uid(), col: 3, type: 'plan', color: 'paper', title: 'Dinners this week', tag: 'Gluten free',
      rows: [
        row(0, '', 'Sheet-pan chicken and sweet potatoes', 'shot:' + chicken.id),
        row(1, '', 'Turkey meatballs', '🧆'),
        row(2, '', 'Wild rice soup', 'shot:' + soup.id),
        row(3, '', 'Stir-fry with rice noodles', '🍜'),
        row(4, '', 'Open night', ''),
      ],
      footer: '',
    },
    { id: uid(), col: 3, type: 'kept', color: 'sky', title: 'Kept from my screenshots' },
  ]
  return {
    version: 1,
    weekOf: iso(mondayOf()),
    days: ['CEO day', 'CEO day', 'Co-op', 'School + swim', 'Field trip', 'Family', 'Reset'],
    cards,
    shots: [
      chicken,
      soup,
      shot('🎁', '#f4dfe6', 'For Mum', 'Gift idea', 'keep'),
      shot('💬', '#e9dcf4', '“Done is kind.”', 'A quote I loved', 'keep'),
      shot('✨', '#f1ecd9', 'Velvet + gold', 'Holiday party look', 'keep'),
      shot('🧾', '#e8e8e8', 'Order #4471', 'Receipt', 'inbox'),
      shot('🥧', '#f6e3cf', 'Pumpkin pie', 'Pie recipe', 'inbox'),
      shot('🗺️', '#dbe9f3', 'Trail map', 'Hike route', 'inbox'),
      shot('😂', '#f3f0c8', 'lol', 'Meme', 'inbox'),
      shot('🛋️', '#e6dfd6', 'Reading nook', 'Living room idea', 'inbox'),
    ],
  }
}
