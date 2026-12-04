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
  /** Optional short rhyme, one line per entry. */
  rhyme?: string[]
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
    story: [
      'Long before Christmas trees, people brought evergreen branches indoors in midwinter. While other plants looked bare, evergreens stayed green. They were a reminder that spring would return.',
      'Decorated trees as we know them grew out of German-speaking lands in the 1500s. Early trees were hung with apples, nuts and paper flowers. Candles came later, and glass ornaments later still.',
      'The custom spread slowly. It reached Britain in the 1800s and became hugely popular after a picture of Queen Victoria and her family around a tree was published in 1848. Migrants and missionaries carried it around the world.',
      'Today the tree stands in homes, churches and town squares everywhere. In India, many families put up a tree at home, and some use a local tree such as a mango or banana tree when a fir is hard to find.',
    ],
    rhyme: [
      'Little tree, so tall and green,',
      'Brightest sight I\'ve ever seen.',
      'Lights that twinkle, stars that shine,',
      'Gifts beneath, and all is fine.',
      'Winter nights are cold and long,',
      'But your branches hold a song.',
    ],
    symbolizes: 'Enduring life and hope through the dark of winter. The lights and the star on top stand for joy and guidance.',
    didYouKnow: [
      'The word "evergreen" says it all: these trees keep their leaves all year, which is why they became a symbol of lasting life.',
      'Before electric lights, trees were lit with small candles. Electric Christmas lights were first used in the 1880s.',
      'Tinsel was originally made from thin strips of real silver. Today it is plastic or metallic foil.',
    ],
    videoId: 'xmAx7GEDyVI',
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
