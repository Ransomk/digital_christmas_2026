export interface Tradition {
  slug: string
  title: string
  emoji: string
  tagline: string
  /** Section content follows the plan's "Recommended Content Structure". */
  intro: string
  /** Short paragraphs. */
  story: string[]
  symbolizes: string
  didYouKnow: string[]
  /** YouTube video ID; empty shows a placeholder. */
  videoId?: string
}

// Initial copy is placeholder-level; flesh out + fact-check during Phase 1 content work.
export const traditions: Tradition[] = [
  {
    slug: 'star',
    title: 'The Christmas Star',
    emoji: '⭐',
    tagline: 'The star that guided the way',
    intro: 'One bright light in the night sky, and a long journey to follow it.',
    story: [
      'The Christmas star comes from the Gospel of Matthew. It tells of wise men, the Magi, who saw a star rising in the east and travelled to find the child born to be king. The star then led them to Bethlehem.',
      'The Gospel does not say how many Magi there were, or give their names. The tradition of three comes from the three gifts they brought: gold, frankincense and myrrh.',
      'People have long wondered what the star might have been. Suggestions include a planetary meeting, a comet or an exploding star. There is no agreed answer, and for many believers the star is a matter of faith rather than astronomy.',
      'That is why a star often sits at the top of a Christmas tree. It stands for the star that guided the Magi. In many Indian homes, a lit paper star hangs outside or in a window through the Christmas season.',
    ],
    symbolizes: 'Hope, guidance and light in the dark.',
    didYouKnow: [
      'Epiphany, on 6 January, remembers the visit of the Magi. In some places it is the day Christmas decorations come down.',
      'Hanging lit stars is a much-loved Christmas custom in India, including in Kerala and Goa, and they are often made at home from paper and bamboo.',
      'The Moravian star, a many-pointed lantern, is a well-known Christmas star tradition. It comes from Germany in the 1800s.',
    ],
    videoId: 'TtoS9Q9k6gk',
  },
  {
    slug: 'tree',
    title: 'The Christmas Tree',
    emoji: '🎄',
    tagline: 'The evergreen symbol of Christmas',
    intro: 'Why do we bring a tree indoors in the middle of winter?',
    story: ['TODO: evergreens in winter festivals, European decorated trees, spread worldwide. Add rhyme.'],
    symbolizes: 'Enduring life and hope through the dark of winter.',
    didYouKnow: ['TODO fact 1', 'TODO fact 2'],
  },
  {
    slug: 'bakery',
    title: 'Christmas Bakery',
    emoji: '🍰',
    tagline: 'Sweet traditions of Christmas',
    intro: 'Plum cake is the taste of Christmas for millions across India.',
    story: ['TODO: history of fruitcake, soaking fruit, plum cake in India, sweets by region, easy recipe.'],
    symbolizes: 'Sharing, hospitality and celebration.',
    didYouKnow: ['TODO fact 1', 'TODO fact 2'],
  },
  {
    slug: 'santa',
    title: "Santa's Workshop",
    emoji: '🎅',
    tagline: 'The legend of Santa Claus',
    intro: 'Behind the red suit is a very old story of kindness.',
    story: ['TODO: Saint Nicholas of Myra, Sinterklaas, modern Santa. Separate history from legend.'],
    symbolizes: 'Generosity and the joy of giving.',
    didYouKnow: ['TODO fact 1', 'TODO fact 2'],
  },
  {
    slug: 'carols',
    title: 'Christmas Music Hall',
    emoji: '🎶',
    tagline: 'The sounds of Christmas',
    intro: 'Few things say Christmas like a room full of people singing.',
    story: ['TODO: origins of carolling, house-to-house singing, carols in India, lyrics (public-domain only).'],
    symbolizes: 'Community, joy and shared celebration.',
    didYouKnow: ['TODO fact 1', 'TODO fact 2'],
  },
]
