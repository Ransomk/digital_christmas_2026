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
  /** Optional carol playlist. lyrics / videoId / audio are filled in later. */
  carols?: {
    id: string
    title: string
    origin: string
    /** Public-domain lyrics only, one line per entry. */
    lyrics?: string[]
    /** YouTube video ID, if embedding is used. */
    videoId?: string
    /** File name inside public/audio/, if audio is used. */
    audio?: string
  }[]
  /** True for portrait YouTube Shorts. */
  videoVertical?: boolean
  /** Optional recipe section. */
  recipe?: {
    serves: string
    prepTime: string
    bakeTime: string
    temperature: string
    ingredients: string[]
    steps: string[]
    variations: { title: string; text: string }[]
    storage: string
  }
  /** Optional short rhyme, one line per entry. */
  rhyme?: string[]
  /** Optional regional sweets table. */
  sweets?: { region: string; name: string; note: string }[]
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
    slug: 'mistletoe',
    title: 'The Mistletoe',
    emoji: '🌿',
    tagline: 'A sprig of friendship and goodwill',
    intro: 'A small green plant, hung above a doorway, with a surprising story.',
    story: [
      'Mistletoe is a real plant that grows on the branches of trees, taking water from its host. In winter, when the tree is bare, its round green leaves and pale berries stand out, which is one reason people long saw it as special.',
      'What the old stories say: in ancient Europe, mistletoe was linked to life and healing because it stayed green in the cold months. A Norse tale tells of the god Baldur, who was harmed by a mistletoe dart, and later versions say mistletoe became a symbol of love instead. These are legends, and historians are cautious about how far back some of the claims go.',
      'What we know: hanging mistletoe at Christmas was a well-established custom in England by the 1700s. Over time, it became tied to the custom of a kiss beneath it. In many homes, the kiss is given in friendship and good cheer, and anyone is free to say no.',
      'Today a sprig of mistletoe is hung in doorways and halls in Britain, North America and many other places. In India, it is a lesser-known decoration, but plastic and paper mistletoe appears in Christmas markets and shops in December.',
    ],
    symbolizes: 'Friendship, goodwill and peace. In older tales it also stood for life and hope in the middle of winter.',
    didYouKnow: [
      'Mistletoe berries are poisonous to people and pets, so real mistletoe should be kept out of reach of small children and animals.',
      'Mistletoe is a hemiparasite: it makes some of its own food through its leaves, but also draws water and minerals from the tree it grows on.',
      'Birds spread mistletoe. They eat the sticky berries and wipe the seeds off their beaks onto other branches, where new plants can start to grow.',
    ],
    videoId: 'UtSUTIc8TM4',
  },
  {
    slug: 'bakery',
    title: 'Christmas Bakery',
    emoji: '🍰',
    tagline: 'Sweet traditions of Christmas',
    intro: 'Plum cake is the taste of Christmas for millions across India.',
    story: [
      'Rich fruit cakes have been made in Europe for centuries. Dried fruit, nuts and spices were costly treats, so they were saved for special days. In Britain, the plum pudding and the fruit cake became part of Christmas.',
      'The word "plum" once meant dried fruit in general, such as raisins and prunes, so a plum cake does not have to contain plums at all.',
      'The fruit is often soaked for weeks, or even months, in rum, brandy or juice. This makes the cake moist and deeply flavoured. In many Indian homes, the soaking starts well before December.',
      'The plum cake came to India with the British, and local bakers and families made it their own. In Kerala, it is closely tied to the story of the first Indian Christmas cake, baked in Thalassery in the 1880s. Today, bakeries across the country line their shelves with plum cakes in December.',
    ],
    sweets: [
      { region: 'Kerala', name: 'Christmas Plum Cake', note: 'Dark, rich and fruity, with soaked dried fruit and warm spices.' },
      { region: 'Goa', name: 'Bebinca', note: 'A layered pudding made with coconut milk, egg yolks and sugar, baked one thin layer at a time.' },
      { region: 'Goa', name: 'Kulkuls', note: 'Small curled dough pieces, fried and coated in sugar. Their name comes from their shell-like shape.' },
      { region: 'Maharashtra', name: 'Rose Cookies', note: 'Crisp, flower-shaped fried cookies made from a batter and dusted with sugar.' },
      { region: 'Mangalorean communities', name: 'Neureos', note: 'Pastry parcels filled with coconut, nuts and jaggery or sugar, then fried.' },
      { region: 'Across India', name: 'Christmas Fruitcake', note: 'A festive staple, baked at home and in bakeries from December.' },
    ],
    symbolizes: 'Sharing, hospitality and celebration. Plum cake is baked to be given away to neighbours, friends and family.',
    didYouKnow: [
      'Many families "stir the cake" together in November, a custom where everyone takes a turn mixing the fruit and making a wish.',
      'A well-made fruit cake keeps for weeks, and some families keep a small piece for the next year.',
      'Sweets such as kulkuls and neureos are often made in big batches by the whole family together, then shared with neighbours.',
    ],
    recipe: {
      serves: 'Makes one 8-inch round cake, about 10 slices',
      prepTime: '30 minutes, plus soaking the fruit overnight or longer',
      bakeTime: '50 to 60 minutes',
      temperature: '160°C (325°F)',
      ingredients: [
        '250 g mixed dried fruit (raisins, currants, chopped dates, tutti frutti)',
        '75 g chopped nuts (cashews or almonds)',
        '120 ml rum, brandy or orange juice, for soaking',
        '200 g plain flour (maida)',
        '1 tsp baking powder',
        '1/2 tsp baking soda',
        '1 tsp mixed spice (cinnamon, nutmeg and clove powder)',
        '1/4 tsp salt',
        '150 g soft butter',
        '150 g soft brown sugar',
        '3 eggs, at room temperature',
        '1 tsp vanilla essence',
        '1 tbsp honey',
      ],
      steps: [
        'Soak the dried fruit and nuts in the rum or juice in a covered bowl, at least overnight. A few days is even better.',
        'Heat the oven to 160°C (325°F). Grease an 8-inch round tin and line the base and sides with baking paper.',
        'Sift the flour, baking powder, baking soda, spice and salt together. Toss a spoonful of this mix through the soaked fruit so it does not sink.',
        'Beat the butter and sugar until pale and creamy. Beat in the honey.',
        'Add the eggs one at a time, beating well after each, then stir in the vanilla.',
        'Fold in the flour mix gently, then fold in the fruit along with any liquid left in the bowl.',
        'Spoon the batter into the tin, level the top and bake for 50 to 60 minutes. The cake is ready when a skewer pushed into the centre comes out clean.',
        'Cool in the tin for 15 minutes, then lift out onto a rack to cool completely before slicing.',
      ],
      variations: [
        {
          title: 'Eggless',
          text: 'Replace the 3 eggs with 150 g thick plain yoghurt and add an extra 1/2 tsp baking soda. The batter will be a little thicker, so loosen it with a splash of milk if needed. The cake will be slightly denser.',
        },
        {
          title: 'Non-alcoholic',
          text: 'Soak the fruit in orange juice, apple juice or strong black tea instead of rum or brandy. Everything else stays the same.',
        },
      ],
      storage: 'Cool the cake fully, wrap it in baking paper and foil, and keep it in an airtight tin. It stays good for about a week at room temperature, 2 to 3 weeks in the fridge, and up to 3 months in the freezer. Cakes made without alcohol keep for less time, so refrigerate them.',
    },
    videoId: 'uI3V41b6UW4',
    videoVertical: true,
  },
  {
    slug: 'santa',
    title: "Santa's Workshop",
    emoji: '🎅',
    tagline: 'The legend of Santa Claus',
    intro: 'Behind the red suit is a very old story of kindness.',
    story: [
      'What we know: Nicholas was a Christian bishop in Myra, in what is now Turkey, in the 4th century. He was remembered after his death for his kindness and care for people in need, and his feast day is 6 December.',
      'What the legends add: the best-known story says he secretly gave gold to a poor family so that their daughters would not be left without a future. Tales like this made him the patron of children and of gift-giving. Historians cannot confirm the details, so they are best told as stories.',
      'The tradition travelled across Europe. In the Netherlands, Sinterklaas arrives in winter and children leave out a shoe. Britain has Father Christmas, and France has Père Noël. Dutch settlers took Sinterklaas to North America, where the name became "Santa Claus".',
      'The Santa we know today took shape in the 1800s through poems, stories and drawings. These gave him the sleigh, the reindeer, the chimney and the cheerful, round figure in red. His mission, as the story goes, is to spread joy to children everywhere on Christmas Eve.',
    ],
    symbolizes: 'Generosity, kindness and the joy of giving. At heart, Santa is a reminder to look after others, especially those in need.',
    didYouKnow: [
      'The "St Nicholas" of history and the "Santa Claus" of stories are connected, but they are not the same: one was a real bishop, the other a figure that grew over many centuries.',
      'Many children around the world leave out a treat for Santa. In some countries it is cookies and milk, and in others a carrot for the reindeer.',
      'In India, Santa is a familiar sight in December, from school plays and church events to shop windows and Christmas markets.',
    ],
    videoId: '4RW7Dnnt5Yg',
  },
  {
    slug: 'carols',
    title: 'Christmas Carols',
    emoji: '🎶',
    tagline: 'The sounds of Christmas',
    intro: 'Few things say Christmas like a room full of people singing.',
    story: [
      'The word "carol" once meant a song with dancing, and early carols were not only sung at Christmas. Over the centuries, carols became tied to the season, and by the Middle Ages many were sung in celebration of the birth of Jesus.',
      'In Britain, groups would walk from house to house in winter, singing and wishing neighbours well. This is where the custom of going carolling and "wassailing" comes from. In many places, carollers are given a warm drink or a sweet in return.',
      'Church services and choirs also keep carols alive. Many well-loved carols are sung at candlelit services, such as nine lessons and carols, on Christmas Eve.',
      'In India, carol singing is a much-loved part of the season. Groups often go from home to home on the nights before Christmas, sometimes with a band or a guitar, and singing is part of midnight Mass and community gatherings.',
    ],
    symbolizes: 'Community, joy and shared celebration. A carol is meant to be sung together.',
    didYouKnow: [
      'Many familiar carols are over 150 years old, and some are much older.',
      'Carol singers in India sometimes sing in local languages as well as in English.',
      'Some of the best-loved carols were first written in German, Latin or French and then translated.',
    ],
    videoId: '',
    carols: [
      {
        id: 'silent-night',
        videoId: 'nEH7_2c644Q',
        title: 'Silent Night',
        origin: 'Written in Austria in 1818, with words by Joseph Mohr and music by Franz Gruber. It has since been translated into hundreds of languages.',
        lyrics: [
          'Silent night, holy night,',
          'All is calm, all is bright',
          'Round yon Virgin, Mother and Child',
          'Holy Infant so tender and mild',
          'Sleep in heavenly peace',
          'Sleep in heavenly peace',
          '',
          'Silent night, holy night,',
          'Shepherds quake at the sight',
          'Glories stream from Heaven afar',
          'Heavenly hosts sing, "Hallelujah!"',
          '"Christ the Savior is born"',
          'Christ the Savior is born',
        ],
      },
      {
        id: 'joy-to-the-world',
        videoId: '30OaM6b48k8',
        title: 'Joy to the World',
        origin: 'Words by the English hymn writer Isaac Watts, published in 1719. The tune we know today is later.',
        lyrics: [
          'Joy to the world! the Lord is come;',
          'Let earth receive her King;',
          'Let every heart prepare him room,',
          'And heaven and nature sing,',
          'And heaven and nature sing,',
          'And heaven, and heaven, and nature sing.',
          '',
          'Joy to the world! the Saviour reigns;',
          'Let men their songs employ;',
          'While fields and floods, rocks, hills, and plains',
          'Repeat the sounding joy,',
          'Repeat the sounding joy,',
          'Repeat, repeat the sounding joy.',
          '',
          'No more let sins and sorrows grow,',
          'Nor thorns infest the ground;',
          'He comes to make His blessings flow',
          'Far as the curse is found,',
          'Far as the curse is found,',
          'Far as, far as, the curse is found.',
          '',
          'He rules the world with truth and grace,',
          'And makes the nations prove',
          'The glories of His righteousness,',
          'And wonders of His love,',
          'And wonders of His love,',
          'And wonders, wonders, of His love.',
        ],
      },
      {
        id: 'o-come-all-ye-faithful',
        videoId: 'BIdRKXtn6MQ',
        title: 'O Come, All Ye Faithful',
        origin: 'Originally a Latin hymn, "Adeste Fideles", from the 1700s. It was later translated into English.',
        lyrics: [
          'O come, all ye faithful,',
          'Joyful and triumphant!',
          'O come ye, O come ye to Bethlehem;',
          'Come and behold him',
          'Born the King of Angels:',
          '',
          'O come, let us adore Him,',
          'O come, let us adore Him,',
          'O come, let us adore Him,',
          'Christ the Lord.',
          '',
          'God of God,',
          'Light of Light,',
          'Lo, he abhors not the Virgin’s womb;',
          'Very God,',
          'Begotten, not created:',
          '',
          'Sing, choirs of angels,',
          'Sing in exultation,',
          'Sing, all ye citizens of Heaven above!',
          'Glory to God',
          'In the highest:',
          '',
          'Yea, Lord, we greet thee,',
          'Born this happy morning;',
          'Jesus, to thee be glory given!',
          'Word of the Father,',
          'Now in flesh appearing!',
        ],
      },
      {
        id: 'hark-the-herald',
        videoId: '3P97yj-f4sc',
        title: 'Hark! The Herald Angels Sing',
        origin: 'Words by Charles Wesley in the 1700s. The tune we use today was adapted from a piece by Felix Mendelssohn.',
        lyrics: [
          'Hark! the herald angels sing,',
          '“Glory to the new born King,',
          'peace on earth, and mercy mild,',
          'God and sinners reconciled!”',
          'Joyful, all ye nations rise,',
          'join the triumph of the skies;',
          'with th’ angelic host proclaim,',
          '“Christ is born in Bethlehem!”',
          'Hark! the herald angels sing,',
          '“Glory to the new born King!”',
          '',
          'Christ, by highest heaven adored;',
          'Christ, the everlasting Lord;',
          'late in time behold him come,',
          'offspring of a virgin’s womb.',
          'Veiled in flesh the Godhead see;',
          'hail th’ incarnate Deity,',
          'pleased as man with man to dwell,',
          'Jesus, our Emmanuel.',
          'Hark! the herald angels sing,',
          '“Glory to the new born King!”',
          '',
          'Hail the heaven-born Prince of Peace!',
          'Hail the Sun of Righteousness!',
          'Light and life to all he brings,',
          'risen with healing in his wings.',
          'Mild he lays his glory by,',
          'born that man no more may die,',
          'born to raise the sons of earth,',
          'born to give us second birth.',
          'Hark! the herald angels sing,',
          '“Glory to the new born King!”',
          '',
          'Come, Desire of nations, come,',
          'fix in us thy humble home;',
          'rise, the woman’s conquering Seed,',
          'bruise in us the serpent’s head.',
          'Adam’s likeness, Lord, efface;',
          'stamp thine image in its place.',
          'Second Adam from above,',
          'Reinstate us in thy love.',
          'Hark! the herald angels sing,',
          '“Glory to the new born King!”',
          '',
          'Adam’s likeness, Lord, efface,',
          'Stamp Thine image in its place:',
          'Second Adam from above,',
          'Reinstate us in Thy love.',
          'Let us Thee, though lost, regain,',
          'Thee, the Life, the inner man:',
          'O, to all Thyself impart,',
          'Formed in each believing heart.',
          'Hark! the herald angels sing,',
          '“Glory to the newborn King!”',
        ],
      },
      {
        id: 'we-wish-you-a-merry-christmas',
        videoId: 'uvwDtqaTSCc',
        title: 'We Wish You a Merry Christmas',
        origin: 'A traditional English carol from the West Country, sung by carollers who hoped for a treat in return.',
        lyrics: [
          'We wish you a Merry Christmas,',
          'We wish you a Merry Christmas,',
          'We wish you a Merry Christmas and a Happy New Year.',
          'Good tidings we bring to you and your kin.',
          'We wish you a Merry Christmas and a Happy New Year.',
          '',
          'Now, bring us some figgy pudding,',
          'Now, bring us some figgy pudding,',
          'Now, bring us some figgy pudding, and bring it out here!',
          'Good tidings we bring to you and your kin.',
          'We wish you a Merry Christmas and a Happy New Year.',
          '',
          'For we all like figgy pudding,',
          'For we all like figgy pudding,',
          'For we all like figgy pudding, so bring it out here!',
          'Good tidings we bring to you and your kin.',
          'We wish you a Merry Christmas and a Happy New Year.',
          '',
          'And we won’t go until we got some,',
          'and we won’t go until we got some,',
          'and we won’t go until we got some, so bring some out here!',
          'Good tidings we bring to you and your kin.',
          'We wish you a Merry Christmas and a Happy New Year.',
        ],
      },
    ],
  },
]
