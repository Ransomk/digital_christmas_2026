export interface Tradition {
  slug: string
  title: string
  emoji: string
  tagline: string
  /** Section content follows the plan's "Recommended Content Structure". */
  intro: string
  story: string
  symbolizes: string
  didYouKnow: string[]
}

// Initial copy is placeholder-level; flesh out + fact-check during Phase 1 content work.
export const traditions: Tradition[] = [
  {
    slug: 'star',
    title: 'The Christmas Star',
    emoji: '⭐',
    tagline: 'The star that guided the way',
    intro: 'A single bright light that led travellers to a stable in Bethlehem.',
    story: 'TODO: Star of Bethlehem, the Magi, why stars top trees, stars in Indian homes.',
    symbolizes: 'Hope, guidance and light.',
    didYouKnow: ['TODO fact 1', 'TODO fact 2'],
  },
  {
    slug: 'tree',
    title: 'The Christmas Tree',
    emoji: '🎄',
    tagline: 'The evergreen symbol of Christmas',
    intro: 'Why do we bring a tree indoors in the middle of winter?',
    story: 'TODO: evergreens in winter festivals, European decorated trees, spread worldwide. Add rhyme.',
    symbolizes: 'Enduring life and hope through the dark of winter.',
    didYouKnow: ['TODO fact 1', 'TODO fact 2'],
  },
  {
    slug: 'bakery',
    title: 'Christmas Bakery',
    emoji: '🍰',
    tagline: 'Sweet traditions of Christmas',
    intro: 'Plum cake is the taste of Christmas for millions across India.',
    story: 'TODO: history of fruitcake, soaking fruit, plum cake in India, sweets by region, easy recipe.',
    symbolizes: 'Sharing, hospitality and celebration.',
    didYouKnow: ['TODO fact 1', 'TODO fact 2'],
  },
  {
    slug: 'santa',
    title: "Santa's Workshop",
    emoji: '🎅',
    tagline: 'The legend of Santa Claus',
    intro: 'Behind the red suit is a very old story of kindness.',
    story: 'TODO: Saint Nicholas of Myra, Sinterklaas, modern Santa. Separate history from legend.',
    symbolizes: 'Generosity and the joy of giving.',
    didYouKnow: ['TODO fact 1', 'TODO fact 2'],
  },
  {
    slug: 'carols',
    title: 'Christmas Music Hall',
    emoji: '🎶',
    tagline: 'The sounds of Christmas',
    intro: 'Few things say Christmas like a room full of people singing.',
    story: 'TODO: origins of carolling, house-to-house singing, carols in India, lyrics (public-domain only).',
    symbolizes: 'Community, joy and shared celebration.',
    didYouKnow: ['TODO fact 1', 'TODO fact 2'],
  },
]
