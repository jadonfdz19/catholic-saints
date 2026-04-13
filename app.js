/* ============================================================
   FRIENDS OF THE SAINTS — APP.JS  v2.0
   Catholic Liturgical Year Family Website
   Single-Page Application: Data · Router · Pages · Search
   ============================================================ */

'use strict';

/* ══════════════════════════════════════════════════════════════
   1. LITURGICAL DATA STORE
══════════════════════════════════════════════════════════════ */

const LITURGICAL_DATA = {

  /* ── Seasons ── */
  seasons: {
    advent:    { name: 'Advent',         color: '#4A235A', bg: '#F3EDF8', emoji: '🕯️',  liturgicalColor: 'Violet / Purple', colorHex: '#4A235A', desc: 'A time of joyful waiting and preparation for the coming of Christ.' },
    christmas: { name: 'Christmas',      color: '#8B6914', bg: '#FFFBEE', emoji: '⭐',   liturgicalColor: 'White & Gold',    colorHex: '#D4AF37', desc: 'We celebrate the birth of Jesus, Emmanuel — God with us!' },
    lent:      { name: 'Lent',           color: '#5C2D6E', bg: '#F2EBF7', emoji: '✝️',   liturgicalColor: 'Violet / Purple', colorHex: '#5C2D6E', desc: 'A season of prayer, fasting, and almsgiving as we journey toward Easter.' },
    easter:    { name: 'Easter',         color: '#7B5E00', bg: '#FFFEF5', emoji: '🐣',   liturgicalColor: 'White & Gold',    colorHex: '#D4AF37', desc: 'Christ is risen! The greatest feast of the Church year — fifty days of Alleluia!' },
    pentecost: { name: 'Pentecost',      color: '#B22222', bg: '#FEF0EE', emoji: '🔥',   liturgicalColor: 'Red',             colorHex: '#B22222', desc: 'The Holy Spirit descends on the Apostles — the birthday of the Church!' },
    ordinary:  { name: 'Ordinary Time',  color: '#1A6B3C', bg: '#E8F5EE', emoji: '🌿',   liturgicalColor: 'Green',           colorHex: '#1A6B3C', desc: 'Growing in faith and following Jesus through the rhythms of everyday life.' },
    gaudete:   { name: 'Gaudete Sunday', color: '#9C1458', bg: '#FCE4F2', emoji: '🌸',   liturgicalColor: 'Rose',            colorHex: '#9C1458', desc: 'Rejoice! We are halfway through Advent — joy breaks through the purple.' },
    laetare:   { name: 'Laetare Sunday', color: '#9C1458', bg: '#FCE4F2', emoji: '🌸',   liturgicalColor: 'Rose',            colorHex: '#9C1458', desc: 'Rejoice, O Jerusalem! The mid-point of Lent — a breath of Easter joy.' },
  },

  /* ── Major Feasts & Memorials (2025–2026) ── */
  feasts: [
    // ── January ──
    { date: '2026-01-01', name: 'Solemnity of Mary, Mother of God',        season: 'christmas', emoji: '👑', type: 'solemnity' },
    { date: '2026-01-06', name: 'Epiphany of the Lord',                    season: 'christmas', emoji: '⭐', type: 'solemnity' },
    { date: '2026-01-13', name: 'Baptism of the Lord',                     season: 'christmas', emoji: '🕊️', type: 'feast' },
    { date: '2026-01-17', name: 'Memorial of St. Anthony of Egypt',        season: 'ordinary',  emoji: '🐷', type: 'memorial' },
    { date: '2026-01-21', name: 'Memorial of St. Agnes',                   season: 'ordinary',  emoji: '🐑', type: 'memorial' },
    { date: '2026-01-24', name: 'Memorial of St. Francis de Sales',        season: 'ordinary',  emoji: '✍️', type: 'memorial' },
    { date: '2026-01-25', name: 'Feast of the Conversion of St. Paul',     season: 'ordinary',  emoji: '⚡', type: 'feast' },
    { date: '2026-01-28', name: 'Memorial of St. Thomas Aquinas',          season: 'ordinary',  emoji: '📚', type: 'memorial' },
    { date: '2026-01-31', name: 'Memorial of St. John Bosco',              season: 'ordinary',  emoji: '⚽', type: 'memorial', isMarian: false },
    // ── February ──
    { date: '2026-02-02', name: 'Presentation of the Lord (Candlemas)',    season: 'ordinary',  emoji: '🕯️', type: 'feast' },
    { date: '2026-02-03', name: 'Memorial of St. Blaise',                  season: 'ordinary',  emoji: '🕯️', type: 'memorial' },
    { date: '2026-02-05', name: 'Memorial of St. Agatha',                  season: 'ordinary',  emoji: '🌺', type: 'memorial' },
    { date: '2026-02-10', name: 'Memorial of St. Scholastica',             season: 'ordinary',  emoji: '🕊️', type: 'memorial' },
    { date: '2026-02-11', name: 'Our Lady of Lourdes',                     season: 'ordinary',  emoji: '💧', type: 'optional', isMarian: true },
    { date: '2026-02-14', name: 'Sts. Cyril & Methodius',                  season: 'ordinary',  emoji: '❤️', type: 'memorial' },
    { date: '2026-02-18', name: 'Ash Wednesday — Lent Begins',             season: 'lent',      emoji: '✝️', type: 'special', isSeasonStart: true },
    { date: '2026-02-22', name: 'Feast of the Chair of St. Peter',         season: 'lent',      emoji: '🪑', type: 'feast' },
    // ── March ──
    { date: '2026-03-01', name: 'Laetare Sunday (Rose Sunday)',            season: 'laetare',   emoji: '🌸', type: 'special' },
    { date: '2026-03-17', name: "St. Patrick's Day",                       season: 'lent',      emoji: '☘️', type: 'optional' },
    { date: '2026-03-19', name: 'Solemnity of St. Joseph',                 season: 'lent',      emoji: '🪚', type: 'solemnity' },
    { date: '2026-03-22', name: 'Palm Sunday',                             season: 'lent',      emoji: '🌿', type: 'special' },
    { date: '2026-03-25', name: 'Solemnity of the Annunciation',           season: 'lent',      emoji: '👼', type: 'solemnity', isMarian: true },
    { date: '2026-03-26', name: "Holy Thursday (Mass of the Lord's Supper)", season: 'lent',    emoji: '🍞', type: 'special' },
    { date: '2026-03-27', name: 'Good Friday',                             season: 'lent',      emoji: '✝️', type: 'special' },
    { date: '2026-03-28', name: 'Holy Saturday',                           season: 'lent',      emoji: '🕯️', type: 'special' },
    { date: '2026-03-29', name: 'Easter Sunday — He is Risen!',            season: 'easter',    emoji: '🐣', type: 'solemnity', isSeasonStart: true },
    // ── April ──
    { date: '2026-04-05', name: 'Divine Mercy Sunday',                     season: 'easter',    emoji: '❤️', type: 'special' },
    { date: '2026-04-13', name: 'Low Sunday (2nd Sunday of Easter)',        season: 'easter',    emoji: '🐣', type: 'special' },
    { date: '2026-04-23', name: 'Memorial of St. George',                  season: 'easter',    emoji: '🐉', type: 'optional' },
    { date: '2026-04-25', name: 'Feast of St. Mark the Evangelist',        season: 'easter',    emoji: '🦁', type: 'feast' },
    { date: '2026-04-28', name: 'Memorial of St. Louis de Montfort',       season: 'easter',    emoji: '📿', type: 'memorial' },
    // ── May ──
    { date: '2026-05-01', name: 'St. Joseph the Worker',                   season: 'easter',    emoji: '🔨', type: 'optional' },
    { date: '2026-05-07', name: 'Ascension of the Lord',                   season: 'easter',    emoji: '☁️', type: 'solemnity' },
    { date: '2026-05-13', name: 'Our Lady of Fatima',                      season: 'easter',    emoji: '🌹', type: 'optional', isMarian: true },
    { date: '2026-05-17', name: 'Pentecost Sunday',                        season: 'pentecost', emoji: '🔥', type: 'solemnity', isSeasonStart: true },
    { date: '2026-05-24', name: 'Trinity Sunday',                          season: 'ordinary',  emoji: '☘️', type: 'solemnity' },
    { date: '2026-05-31', name: 'Corpus Christi',                          season: 'ordinary',  emoji: '🍞', type: 'solemnity' },
    // ── June ──
    { date: '2026-06-13', name: 'Memorial of St. Anthony of Padua',        season: 'ordinary',  emoji: '🌾', type: 'memorial' },
    { date: '2026-06-19', name: 'Sacred Heart of Jesus',                   season: 'ordinary',  emoji: '❤️‍🔥', type: 'solemnity' },
    { date: '2026-06-24', name: 'Nativity of St. John the Baptist',        season: 'ordinary',  emoji: '🐝', type: 'solemnity' },
    { date: '2026-06-29', name: 'Solemnity of Sts. Peter & Paul',          season: 'ordinary',  emoji: '⚓', type: 'solemnity' },
    // ── July ──
    { date: '2026-07-11', name: 'Memorial of St. Benedict',                season: 'ordinary',  emoji: '🕊️', type: 'memorial' },
    { date: '2026-07-16', name: 'Our Lady of Mount Carmel',                season: 'ordinary',  emoji: '🏔️', type: 'optional', isMarian: true },
    { date: '2026-07-22', name: 'Feast of St. Mary Magdalene',             season: 'ordinary',  emoji: '💆', type: 'feast' },
    { date: '2026-07-25', name: 'Feast of St. James the Apostle',          season: 'ordinary',  emoji: '🐚', type: 'feast' },
    { date: '2026-07-26', name: 'Memorial of Sts. Joachim & Anne',         season: 'ordinary',  emoji: '👴', type: 'memorial' },
    // ── August ──
    { date: '2026-08-04', name: 'Memorial of St. John Vianney',            season: 'ordinary',  emoji: '⛪', type: 'memorial' },
    { date: '2026-08-06', name: 'Feast of the Transfiguration',            season: 'ordinary',  emoji: '☀️', type: 'feast' },
    { date: '2026-08-08', name: 'Memorial of St. Dominic',                 season: 'ordinary',  emoji: '📿', type: 'memorial' },
    { date: '2026-08-11', name: 'Memorial of St. Clare of Assisi',         season: 'ordinary',  emoji: '🌟', type: 'memorial' },
    { date: '2026-08-15', name: 'Assumption of the Blessed Virgin Mary',   season: 'ordinary',  emoji: '👑', type: 'solemnity', isMarian: true },
    { date: '2026-08-22', name: 'Queenship of Mary',                       season: 'ordinary',  emoji: '👑', type: 'memorial', isMarian: true },
    { date: '2026-08-27', name: 'Memorial of St. Monica',                  season: 'ordinary',  emoji: '🙏', type: 'memorial' },
    { date: '2026-08-28', name: 'Memorial of St. Augustine',               season: 'ordinary',  emoji: '📚', type: 'memorial' },
    // ── September ──
    { date: '2026-09-08', name: 'Nativity of the Blessed Virgin Mary',     season: 'ordinary',  emoji: '🌹', type: 'feast', isMarian: true },
    { date: '2026-09-14', name: 'Exaltation of the Holy Cross',            season: 'ordinary',  emoji: '✝️', type: 'feast' },
    { date: '2026-09-15', name: 'Our Lady of Sorrows',                     season: 'ordinary',  emoji: '💙', type: 'memorial', isMarian: true },
    { date: '2026-09-21', name: 'Feast of St. Matthew',                    season: 'ordinary',  emoji: '💰', type: 'feast' },
    { date: '2026-09-29', name: 'Feast of Sts. Michael, Gabriel & Raphael', season: 'ordinary', emoji: '👼', type: 'feast' },
    // ── October ──
    { date: '2026-10-01', name: 'Memorial of St. Thérèse of Lisieux',     season: 'ordinary',  emoji: '🌹', type: 'memorial' },
    { date: '2026-10-02', name: 'Memorial of the Holy Guardian Angels',    season: 'ordinary',  emoji: '👼', type: 'memorial' },
    { date: '2026-10-04', name: 'Memorial of St. Francis of Assisi',       season: 'ordinary',  emoji: '🐦', type: 'memorial' },
    { date: '2026-10-07', name: 'Our Lady of the Rosary',                  season: 'ordinary',  emoji: '📿', type: 'memorial', isMarian: true },
    { date: '2026-10-15', name: 'Memorial of St. Teresa of Ávila',         season: 'ordinary',  emoji: '🏰', type: 'memorial' },
    { date: '2026-10-18', name: 'Feast of St. Luke the Evangelist',        season: 'ordinary',  emoji: '🐂', type: 'feast' },
    { date: '2026-10-31', name: "All Hallows' Eve",                        season: 'ordinary',  emoji: '🎃', type: 'special' },
    // ── November ──
    { date: '2026-11-01', name: 'Solemnity of All Saints',                 season: 'ordinary',  emoji: '👑', type: 'solemnity' },
    { date: '2026-11-02', name: 'Commemoration of All Souls',              season: 'ordinary',  emoji: '🕯️', type: 'special' },
    { date: '2026-11-03', name: 'Memorial of St. Martin de Porres',        season: 'ordinary',  emoji: '🐶', type: 'memorial' },
    { date: '2026-11-11', name: 'Memorial of St. Martin of Tours',         season: 'ordinary',  emoji: '🛡️', type: 'memorial' },
    { date: '2026-11-17', name: 'Memorial of St. Elizabeth of Hungary',    season: 'ordinary',  emoji: '🌹', type: 'memorial' },
    { date: '2026-11-21', name: 'Presentation of the Blessed Virgin Mary', season: 'ordinary',  emoji: '🕊️', type: 'memorial', isMarian: true },
    { date: '2026-11-22', name: 'Memorial of St. Cecilia',                 season: 'ordinary',  emoji: '🎵', type: 'memorial' },
    { date: '2026-11-29', name: 'First Sunday of Advent',                  season: 'advent',    emoji: '🕯️', type: 'special', isSeasonStart: true },
    // ── December ──
    { date: '2026-12-03', name: 'Memorial of St. Francis Xavier',          season: 'advent',    emoji: '✈️', type: 'memorial' },
    { date: '2026-12-06', name: 'St. Nicholas Day',                        season: 'advent',    emoji: '🎅', type: 'optional' },
    { date: '2026-12-08', name: 'Immaculate Conception of Mary',           season: 'advent',    emoji: '💙', type: 'solemnity', isMarian: true },
    { date: '2026-12-12', name: 'Our Lady of Guadalupe',                   season: 'advent',    emoji: '🌹', type: 'feast', isMarian: true },
    { date: '2026-12-13', name: 'Memorial of St. Lucy',                    season: 'advent',    emoji: '🕯️', type: 'memorial' },
    { date: '2026-12-13', name: 'Gaudete Sunday (3rd Sunday of Advent)',   season: 'gaudete',   emoji: '🌸', type: 'special' },
    { date: '2026-12-25', name: 'Christmas Day — The Nativity of the Lord', season: 'christmas', emoji: '🌟', type: 'solemnity', isSeasonStart: true },
    { date: '2026-12-26', name: 'Feast of St. Stephen',                    season: 'christmas', emoji: '💎', type: 'feast' },
    { date: '2026-12-27', name: 'Feast of St. John the Apostle',           season: 'christmas', emoji: '🦅', type: 'feast' },
    { date: '2026-12-28', name: 'Feast of the Holy Innocents',             season: 'christmas', emoji: '👶', type: 'feast' },
  ],

  /* ── Activities ── */
  activities: [
    {
      id: 'advent-wreath',
      title: 'Make an Advent Wreath',
      season: 'advent', type: 'craft', emoji: '🕯️', color: '#4A235A',
      ageRange: 'All Ages', duration: '30 min', feast: 'Advent Season',
      tagline: 'Light the darkness with hope, peace, joy, and love',
      description: 'The Advent Wreath is one of the most beautiful family traditions. Four candles—three purple and one pink—mark our four weeks of joyful waiting for Christ.',
      whyWeCelebrate: 'Advent means "coming." For four weeks before Christmas, we wait and prepare for Jesus, just like the people of Israel waited for the Messiah for thousands of years. It\'s like counting down to the biggest birthday party ever — Jesus\'s birthday! The circular wreath has no beginning or end, reminding us of God\'s eternal love that never runs out.',
      craft: {
        title: 'Evergreen Advent Wreath',
        supplies: ['Circular foam or wire base','Evergreen branches or artificial greenery','Floral wire','3 purple candles + 1 pink (rose) candle','Candle holders','Optional: gold ribbon, pine cones, red berries'],
        steps: [
          'Lay your circular base on a safe, stable surface.',
          'Attach evergreen branches using floral wire, covering the base fully.',
          'Insert 4 candle holders evenly spaced around the wreath.',
          'Place 3 purple candles and 1 pink candle in the holders.',
          'Decorate with ribbon, pine cones, or berries if desired.',
          'Light one candle each Sunday of Advent at dinner, saying the blessing.',
          'Week 1: Hope (purple). Week 2: Peace (purple). Week 3: Joy (pink — Gaudete!). Week 4: Love (purple).',
        ]
      },
      recipe: {
        title: 'Advent Spice Cookies',
        description: 'These melt-in-your-mouth spiced cookies have purple royal icing — perfect for Advent!',
        ingredients: ['2½ cups flour','1 cup butter (softened)','¾ cup sugar','1 egg','1 tsp vanilla','1 tsp cinnamon','½ tsp ginger','¼ tsp cloves','Purple royal icing (powdered sugar + purple food coloring + milk)'],
        steps: [
          'Cream butter and sugar together until light and fluffy.',
          'Beat in egg and vanilla.',
          'Mix in flour and spices gradually until dough forms.',
          'Refrigerate 1 hour. Preheat oven to 350°F / 175°C.',
          'Roll out dough and cut into star or circle shapes.',
          'Bake 10–12 minutes until edges are just golden.',
          'Cool completely, then decorate with purple icing. Say a prayer of thanks!',
        ]
      },
      prayer: {
        title: 'Advent Wreath Blessing',
        text: 'Lord our God,\nwe praise You for Your Son, Jesus Christ:\nHe is Emmanuel, the hope of the peoples,\nHe is the wisdom that teaches and guides us,\nHe is the Savior of every nation.\n\nLord God, let Your blessing come upon us\nas we light the candles of this wreath.\nMay the wreath and its light\nbe a sign of Christ\'s promise to bring us salvation.\nMay He come quickly and not delay.\nWe ask this through Christ our Lord. Amen.',
      }
    },
    {
      id: 'jesse-tree',
      title: 'Jesse Tree Ornaments',
      season: 'advent', type: 'craft', emoji: '🌳', color: '#4A235A',
      ageRange: 'Ages 4+', duration: '45 min', feast: 'Advent Season',
      tagline: 'Tell the whole story of salvation through beautiful ornaments',
      description: 'The Jesse Tree traces the family tree of Jesus from Adam and Eve all the way to Mary. Each ornament tells a story from the Bible about how God prepared the world for the coming of Jesus.',
      whyWeCelebrate: 'Isaiah the prophet said a shoot would come from the stump of Jesse — that\'s King David\'s father. The Jesse Tree helps kids understand that Jesus didn\'t just suddenly appear — God had been planning and promising His coming for thousands of years! Each ornament is a step in that amazing story.',
      craft: {
        title: 'Jesse Tree Ornament Set',
        supplies: ['Wooden disc ornaments or heavy cardstock circles','Acrylic paints or markers','Twine or ribbon for hanging','Printed Jesse Tree symbols list','Mod Podge (optional, for sealing)'],
        steps: [
          'Print or look up the 25 Jesse Tree symbols (apple, ark, rainbow, tablets, etc.).',
          'Each day in Advent, read the corresponding Bible story together.',
          'Let children draw and paint that day\'s symbol on a wooden disc.',
          'Write the Bible reference and date on the back.',
          'Tie on a loop of twine for hanging.',
          'Hang on a small tree or branch — watch it fill up! 🌳',
        ]
      },
      recipe: {
        title: 'Apple Cinnamon Ornament Dough',
        description: 'These aren\'t for eating — but they smell wonderful! Make aromatic salt dough ornaments that smell like apple pie all Advent long.',
        ingredients: ['2 cups flour','1 cup salt','¾ cup warm water','2 tbsp apple pie spice','2 tbsp cinnamon','Cookie cutters','Straw (for making holes)'],
        steps: [
          'Mix flour, salt, and spices together in a large bowl.',
          'Add warm water gradually and knead until smooth.',
          'Roll out to ¼-inch thickness on a floured surface.',
          'Cut with cookie cutters in Jesse Tree shapes.',
          'Use a straw to poke a hole at the top for ribbon.',
          'Bake at 200°F / 93°C for 2–3 hours until completely dry.',
          'Paint and seal with Mod Podge when cool. Hang and enjoy the scent!',
        ]
      },
      prayer: {
        title: 'O Come, O Come Emmanuel',
        text: 'O come, O come Emmanuel,\nAnd ransom captive Israel,\nThat mourns in lonely exile here\nUntil the Son of God appear.\n\nRejoice! Rejoice! Emmanuel\nShall come to thee, O Israel!\n\nO Root of Jesse, standing as a sign,\nWhom kings and nations silently revere:\nTo free your servants, come, delay no more;\nFrom exile, lead us home, we pray. Amen.',
      }
    },
    {
      id: 'st-nicholas',
      title: 'St. Nicholas Day Celebration',
      season: 'advent', type: 'feast', emoji: '🎅', color: '#4A235A',
      ageRange: 'All Ages', duration: '2+ hours', feast: 'Feast of St. Nicholas (Dec 6)',
      tagline: 'Put out your shoes on December 5th!',
      description: 'St. Nicholas Day is one of the most beloved Catholic children\'s feasts! On the evening of December 5th, children put their cleaned shoes by the door. St. Nicholas fills them overnight with small treats, coins, and oranges.',
      whyWeCelebrate: 'St. Nicholas was a real bishop who lived way back in the year 300 AD in what is now Turkey. He was super generous — he secretly gave bags of gold to families who needed help. That\'s how Santa Claus was born! We celebrate him on December 6 because it helps us remember that giving gifts is really about love, not stuff.',
      craft: {
        title: 'Decorated St. Nicholas Shoe / Stocking',
        supplies: ['A boot or large shoe (or paper bag)','Red ribbon','Gold star stickers','A St. Nicholas prayer card (printed)','Optional: bell to attach','Tissue paper for lining'],
        steps: [
          'Polish and clean your best boot the night of December 5th.',
          'Line with tissue paper and decorate with red ribbon tied in a bow.',
          'Add gold star stickers down the side.',
          'Slip in a printed St. Nicholas prayer card.',
          'Place by the front door, fireplace, or bed before going to sleep.',
          'Wake up December 6th to discover your treasures: oranges, coins, chocolate, small toys!',
          'As a family: secretly give something to a neighbor in the spirit of St. Nicholas.',
        ]
      },
      recipe: {
        title: 'St. Nicholas Speculaas Cookies',
        description: 'Traditional spiced Belgian & Dutch cookies shaped like St. Nicholas — baked on December 6th every year!',
        ingredients: ['2 cups flour','½ cup butter','1 cup brown sugar','¼ cup milk','1 tsp cinnamon','½ tsp nutmeg','¼ tsp cloves','¼ tsp ginger','½ tsp baking powder','Pinch of cardamom'],
        steps: [
          'Cream butter and brown sugar until smooth.',
          'Add milk and mix well.',
          'Combine flour, baking powder, and all the spices.',
          'Blend into the butter mixture to form a smooth dough.',
          'Wrap and refrigerate 1 hour (overnight is even better!).',
          'Roll out and cut into bishop shapes or gingerbread men.',
          'Bake at 350°F / 175°C for 12–15 minutes until golden.',
          'Enjoy on December 6th with hot cocoa and prayers for all children! ☕',
        ]
      },
      prayer: {
        title: 'Prayer to St. Nicholas',
        text: 'Dear St. Nicholas,\nYou were so kind and generous,\ngiving gifts in secret to those in need.\n\nHelp us to be generous like you —\nto share what we have with those who have less,\nand to give our gifts with love, not pride.\n\nMay we always remember\nthat the greatest gift of all is love,\nand that Jesus is the reason for our joy.\n\nSt. Nicholas, pray for us!\nAmen.',
      }
    },
    {
      id: 'st-lucia',
      title: "St. Lucy's Day Celebration",
      season: 'advent', type: 'feast', emoji: '🕯️', color: '#4A235A',
      ageRange: 'All Ages', duration: '1 hour', feast: 'Feast of St. Lucy / Lucia (Dec 13)',
      tagline: 'Let the light shine in the darkness of Advent!',
      description: 'Celebrate St. Lucy\'s Day with a candlelit breakfast! A child dresses in a white robe with a crown of candles and serves the family golden saffron buns called "Lussekatter."',
      whyWeCelebrate: 'St. Lucy was a young Christian martyr from Sicily who refused to give up her faith. Her name means "light." She is celebrated close to the winter solstice as a beautiful sign of Christ\'s light coming into the darkest time of year. The light always wins!',
      craft: {
        title: 'St. Lucy Crown of Lights',
        supplies: ['Green craft foam or poster board','Battery-operated tea lights (4–6)','Green ribbon','Red berries (real or artificial)','Hot glue gun','White robe or white dressing gown (optional)'],
        steps: [
          'Cut a 2-inch wide strip of green foam long enough to fit as a headband.',
          'Attach battery-operated tea lights evenly around the band with hot glue.',
          'Tuck red berries between the lights for color.',
          'Tie green ribbon around each candle base to decorate.',
          'Fit to head size and fasten the ends together.',
          'Put on a white dressing gown and carry a tray of saffron buns.',
          'Turn on all the lights, dim the room, and process in singing "Santa Lucia"! 🎵',
        ]
      },
      recipe: {
        title: 'St. Lucia Saffron Buns (Lussekatter)',
        description: 'Golden S-shaped Swedish saffron buns — soft, fragrant, and beautiful. Traditionally served on December 13.',
        ingredients: ['3½ cups flour','½ cup sugar','2 tsp dry yeast','¾ cup warm milk','¼ cup butter','1 egg','½ tsp saffron threads','Pinch of salt','Raisins for decoration'],
        steps: [
          'Soak saffron threads in 1 tbsp warm water for 10 minutes (this makes them golden!).',
          'Dissolve yeast in warm milk with 1 tsp sugar; let sit until foamy.',
          'Beat softened butter, sugar, and egg together; stir in saffron water.',
          'Combine with yeast milk; gradually add flour and salt.',
          'Knead 8 minutes until smooth and elastic; rise 1 hour in oiled bowl.',
          'Roll into long ropes; curl each end in opposite directions into an "S" shape.',
          'Press a raisin into each curl. Let rise 30 more minutes.',
          'Brush with egg wash. Bake at 375°F / 190°C for 12–15 minutes until golden. ✨',
        ]
      },
      prayer: {
        title: 'Prayer to St. Lucy',
        text: 'O glorious St. Lucy,\nyour name means "light."\nObtain for us the grace of walking\nalways in the light of truth\nand in the beauty of God\'s love.\n\nAs you gave your life for Jesus,\nhelp us to be brave\nin living our faith every day,\neven when it is difficult.\n\nSt. Lucy, pray for us!\nAmen.',
      }
    },
    {
      id: 'nativity-craft',
      title: 'Paper Nativity Scene',
      season: 'christmas', type: 'craft', emoji: '⭐', color: '#8B6914',
      ageRange: 'Ages 5+', duration: '60 min', feast: 'Christmas Season',
      tagline: 'Build the manger scene that changed the world',
      description: 'A beautiful, child-made Nativity for the Christmas season. Each figure becomes a treasure and a prayer.',
      whyWeCelebrate: 'St. Francis of Assisi created the very first living Nativity scene in 1223 AD to help people feel the humility of God choosing to be born a baby in a cold stable. We set up Nativity scenes every Christmas to remember that the Word became flesh — God came to live with us! That is the greatest wonder in all of history.',
      craft: {
        title: 'Toilet Roll Nativity Figures',
        supplies: ['Cardboard toilet paper rolls (8+)','Acrylic paints','Yellow construction paper (halos + star)','Brown felt or paper for stable','Popsicle sticks','White glue or hot glue','Markers for faces','Yarn for hair/beards'],
        steps: [
          'Paint each roll a different color: Mary = blue, Joseph = brown, wise men = jewel tones.',
          'Dry completely, then draw faces on the upper portion with markers.',
          'Cut small circles from yellow paper for halos; attach with glue.',
          'Add yarn hair/beards by gluing strips to the top.',
          'Build a stable from popsicle sticks and brown felt.',
          'Make Baby Jesus from the smallest roll; put in a little paper "manger" box.',
          'Arrange your scene! Add cardboard star in yellow foil above.',
        ]
      },
      recipe: {
        title: 'Christmas Star Cookies',
        description: 'Golden shortbread stars dusted with edible gold glitter — just like the Star of Bethlehem!',
        ingredients: ['1 cup butter','½ cup powdered sugar','2 cups flour','1 tsp almond extract','Pinch of salt','Edible gold glitter or yellow sprinkles'],
        steps: [
          'Cream butter and powdered sugar until light and fluffy.',
          'Add almond extract; mix well.',
          'Gradually add flour and salt; mix until a soft dough forms.',
          'Wrap and chill 30 minutes in the fridge.',
          'Roll to ¼-inch thickness. Cut with star cutters.',
          'Bake at 325°F / 163°C for 12–14 minutes until barely golden on edges.',
          'Dust with edible gold glitter while still warm. 🌟 Merry Christmas!',
        ]
      },
      prayer: {
        title: 'Gloria in Excelsis Deo',
        text: 'Glory to God in the highest,\nand on earth peace\nto people of good will.\n\nWe praise You,\nwe bless You,\nwe adore You,\nwe glorify You,\nwe give You thanks for Your great glory.\n\nLord God, heavenly King,\nO God, almighty Father.\nAmen! Alleluia!',
      }
    },
    {
      id: 'lent-crown-thorns',
      title: 'Crown of Thorns Jar',
      season: 'lent', type: 'craft', emoji: '✝️', color: '#5C2D6E',
      ageRange: 'Ages 4+', duration: '15 min + daily', feast: 'Lent',
      tagline: 'A powerful family way to practice sacrifice this Lent',
      description: 'A small jar filled with toothpicks (thorns). When someone does a secret act of love or sacrifice, they remove one thorn. By Easter, the jar should be empty!',
      whyWeCelebrate: 'Jesus wore a crown of thorns out of love for us — and it hurt! During Lent, we unite our small sacrifices to His great sacrifice on the Cross. When we do a loving act secretly — without getting a reward — we are saying "I love You, Jesus" with our actions. And slowly the jar gets lighter and lighter, just like our hearts during this beautiful season.',
      craft: {
        title: 'The Crown of Thorns Jar',
        supplies: ['Small glass jar with lid','Toothpicks (50–60)','Brown twine or raffia','Optional: small cross charm','Label card explaining the activity'],
        steps: [
          'Fill the glass jar all the way to the top with toothpicks.',
          'Wrap brown twine decoratively around the outside.',
          'Attach a small cross charm if you have one.',
          'Place the jar on the family dinner table.',
          'Explain to everyone: each toothpick is a "thorn" representing a hurt we can offer up.',
          'When someone secretly does a good deed — quietly remove one thorn (no announcing it!).',
          'The goal: empty jar by Easter Sunday morning! Then fill with flowers or candy to celebrate. 🌸',
        ]
      },
      recipe: {
        title: 'Fish Friday Fish Tacos',
        description: 'Make Friday abstinence something the whole family actually looks forward to with these crispy baked fish tacos!',
        ingredients: ['1 lb white fish fillets (cod or tilapia)','1 cup seasoned breadcrumbs','Taco seasoning (1 tbsp)','2 eggs (beaten)','Corn tortillas','Coleslaw mix','Lime juice','Sour cream','1 ripe avocado'],
        steps: [
          'Cut fish into strips; toss with taco seasoning.',
          'Dip each strip in beaten egg, then coat in breadcrumbs.',
          'Place on a greased baking sheet; spray lightly with oil.',
          'Bake at 400°F / 205°C for 15–18 minutes until crispy and golden.',
          'Warm tortillas in a dry skillet for 30 seconds per side.',
          'Toss coleslaw with lime juice and a pinch of salt.',
          'Assemble: tortilla → fish → coleslaw → sliced avocado → sour cream → extra lime. Delicious! 🐟',
        ]
      },
      prayer: {
        title: 'Stations of the Cross Prayer for Children',
        text: 'Dear Jesus,\nYou carried the Cross for love of me.\nYou stumbled and fell, yet rose again.\nYou met your mother along the way.\nYou accepted the help of Simon.\nYou gave us your mother as our own.\n\nHelp me to carry my little crosses today\nwith patience, with love, and with trust.\nWhen things are hard, help me remember:\nYou are with me always.\n\nI love You, Jesus. Amen.',
      }
    },
    {
      id: 'easter-eggs',
      title: 'Resurrection Eggs',
      season: 'easter', type: 'craft', emoji: '🐣', color: '#7B5E00',
      ageRange: 'All Ages', duration: '45 min', feast: 'Easter / Holy Week',
      tagline: 'Open each egg and discover the Easter story!',
      description: 'Twelve plastic Easter eggs, each containing a small symbol of the Passion and Resurrection story. Open them one by one and tell the story of Jesus.',
      whyWeCelebrate: 'Easter is the most important day in the entire year — even bigger than Christmas! Without Easter, Christmas wouldn\'t mean much. Christ\'s Resurrection is the center of our whole faith. As St. Paul says, "If Christ has not been raised, your faith is in vain" (1 Corinthians 15:17). But He IS risen — that\'s why we shout ALLELUIA for 50 whole days!',
      craft: {
        title: 'The 12 Resurrection Eggs',
        supplies: ['12 plastic Easter eggs','Egg carton','Permanent marker','Small items: leaf, coin, thorns (toothpick), purple cloth, sponge, small cross (sticks+twine), nail, dice, rock, strip of linen, stone (rolled away), empty (nothing!)'],
        steps: [
          'Number each egg 1–12 with a marker on the outside.',
          'Place symbols inside: 1=leaf (Gethsemane), 2=coin (30 pieces of silver), 3=thorn (crown), 4=purple cloth, 5=sponge (vinegar), 6=cross, 7=nail, 8=dice (soldiers gambling), 9=rock (sealed tomb), 10=linen strip (burial), 11=stone (rolled away), 12=EMPTY (He is RISEN!).',
          'Print or write the Bible verse for each egg on the outside.',
          'Store in the egg carton.',
          'On Good Friday or Holy Saturday, open one per day or all together.',
          'Let children tell the Bible story as each egg opens — they\'ll be amazed! 🐣',
        ]
      },
      recipe: {
        title: 'Easter Paska Bread',
        description: 'A traditional sweet Easter bread, blessed on Holy Saturday and enjoyed with joy on Easter morning!',
        ingredients: ['4 cups flour','½ cup sugar','2 tsp active dry yeast','1 cup warm milk','½ cup butter (softened)','3 eggs + 1 for egg wash','1 tsp vanilla','Pinch of saffron (optional)','Powdered sugar glaze'],
        steps: [
          'Dissolve yeast in warm milk with 1 tsp sugar. Let foam for 10 minutes.',
          'Beat 3 eggs with sugar and butter until smooth and creamy.',
          'Combine yeast mixture with egg mixture; add vanilla and saffron water.',
          'Gradually add flour; knead until smooth and elastic (about 8 minutes).',
          'Place in oiled bowl; cover and let rise until doubled (about 1 hour).',
          'Shape into a round braided loaf. Let rise 30 more minutes.',
          'Brush with egg wash. Bake at 350°F / 175°C for 25–30 minutes until deep golden.',
          'Drizzle with powdered sugar glaze when cool. Alleluia! 🎉',
        ]
      },
      prayer: {
        title: 'Regina Caeli (Easter Prayer)',
        text: 'Queen of Heaven, rejoice, alleluia:\nFor He Whom you did merit to bear, alleluia,\nHas risen, as He said, alleluia.\nPray for us to God, alleluia.\n\nRejoice and be glad, O Virgin Mary, alleluia.\nFor the Lord is truly risen, alleluia.\n\nO God, Who gave joy to the world\nthrough the Resurrection of Thy Son,\ngrant we may obtain the joys of everlasting life.\nThrough the same Christ our Lord. Amen.',
      }
    },
    {
      id: 'pentecost-windsock',
      title: 'Pentecost Flame Windsock',
      season: 'pentecost', type: 'craft', emoji: '🔥', color: '#B22222',
      ageRange: 'Ages 3+', duration: '20 min', feast: 'Pentecost Sunday',
      tagline: 'Let the wind blow the flames of the Holy Spirit!',
      description: 'A joyful, windy craft for celebrating Pentecost! Red, orange, and yellow streamers wave like tongues of fire in the breeze. Perfect for outdoors on Pentecost Sunday.',
      whyWeCelebrate: 'Fifty days after Easter, the Holy Spirit came down on the Apostles like tongues of fire — WHOOSH! They were suddenly filled with courage, wisdom, and love. Before Pentecost, they were hiding. After Pentecost, they went out and told the whole world about Jesus. The Church was born! That\'s why we call Pentecost the birthday of the Church. 🎂',
      craft: {
        title: 'Red & Gold Flame Windsock',
        supplies: ['Paper towel roll','Red, orange, and yellow tissue paper or streamers','Red paint or construction paper','String or yarn (12 inches)','Scissors','Tape or glue'],
        steps: [
          'Paint the paper towel roll red, or wrap it with red construction paper.',
          'Cut streamers into 18-inch strips: mix of red, orange, and yellow.',
          'Tape or glue the streamer strips around the inside bottom edge of the roll.',
          'Punch 2 small holes at the top of the roll on opposite sides.',
          'Thread yarn through the holes and knot to form a hanging loop.',
          'Hang outside on Pentecost Sunday and watch the "flames" dance in the wind! 🔥',
          'BONUS: Write one Fruit of the Holy Spirit on each streamer.',
        ]
      },
      recipe: {
        title: 'Red Velvet Pentecost Cake',
        description: 'A fiery red cake to celebrate the birthday of the Church! 🎂',
        ingredients: ['2½ cups flour','1½ cups sugar','1 tsp cocoa','1 tsp salt','1 tsp baking soda','2 eggs','1½ cups vegetable oil','1 cup buttermilk','1 oz red food coloring','1 tsp vinegar','1 tsp vanilla','White cream cheese frosting'],
        steps: [
          'Preheat oven to 350°F / 175°C. Grease two 9-inch round pans.',
          'Whisk all dry ingredients (flour, sugar, cocoa, salt, baking soda) together.',
          'Beat eggs, oil, buttermilk, red coloring, vinegar, and vanilla in a large bowl.',
          'Fold wet and dry mixtures together until smooth.',
          'Pour evenly into the two pans.',
          'Bake 30–35 minutes until a toothpick comes out clean. Cool completely.',
          'Frost lavishly with cream cheese frosting.',
          'Decorate with orange and yellow sprinkles for "flames." Write "Happy Birthday, Church!" 🎉',
        ]
      },
      prayer: {
        title: 'Veni, Sancte Spiritus (Come, Holy Spirit)',
        text: 'Come, Holy Spirit,\nfill the hearts of Thy faithful\nand kindle in them the fire of Thy love.\n\nSend forth Thy Spirit\nand they shall be created,\nand Thou shalt renew the face of the earth.\n\nO God, Who by the light of the Holy Spirit\nDidst instruct the hearts of the faithful,\nGrant that by the same Holy Spirit\nWe may be truly wise\nand ever rejoice in His consolation.\nThrough Christ Our Lord. Amen.',
      }
    },
    {
      id: 'all-saints-costumes',
      title: 'All Saints Day Celebration',
      season: 'ordinary', type: 'feast', emoji: '👑', color: '#1A6B3C',
      ageRange: 'Ages 5+', duration: '30 min', feast: 'All Saints Day (Nov 1)',
      tagline: 'Who will your child be for All Saints Day?',
      description: 'Help children choose a saint to dress as, then make a "Saint ID Card" to carry with their costume. Learn what makes each saint special and why we love them!',
      whyWeCelebrate: 'All Saints Day (November 1) celebrates every single saint in heaven — named and unnamed. That\'s millions of people! Instead of spooky Halloween costumes, many Catholic families celebrate by dressing as their favorite saint. These people are our heroes. They are real people who lived real lives and now pray for us in heaven. How cool is that?',
      craft: {
        title: 'Saint ID Card & Costume',
        supplies: ['Index cards or cardstock','Markers or fine-tip pens','Stickers for decoration','Laminator or contact paper (optional)','Hole punch + colorful ribbon (to wear as a badge)'],
        steps: [
          'Pick your saint! Look them up in a saint book or on a trusted Catholic website.',
          'On the card, write: the saint\'s name, dates (born–died), feast day, patronage, and a fun fact.',
          'Draw or paste a small symbol of the saint on the card.',
          'Decorate the border with stickers or hand-drawn designs.',
          'Laminate if desired for durability; punch a hole and add ribbon to wear around your neck.',
          'Assemble your costume! Even a simple colored scarf or a symbol can work.',
          'Bring your Saint ID Card to an All Saints party or trick-or-treating! 👑',
        ]
      },
      recipe: {
        title: 'All Saints Day Party Treats',
        description: 'A fun saints-themed party spread that connects each food to a saint!',
        ingredients: ['White donuts (halos) 😇','Pretzel sticks (St. Lawrence\'s grill) 🔥','Gold coin chocolates (St. Nicholas coins) 🪙','White chocolate-dipped strawberries (St. Valentine hearts) ❤️','Blue fruit punch (color of Our Lady) 💙','Gummy fish (the Apostles!) 🐟','Star-shaped sandwiches ⭐'],
        steps: [
          'Set up a saints-themed buffet table with a beautiful tablecloth.',
          'Label each food item with a fun saint connection tag card.',
          'Make "angel hair" pasta or salad as a main dish.',
          'Display a "Litany of Saints" poster at the table.',
          'Say grace together — thank God for all the saints!',
          'Then have fun identifying each saint\'s symbol all around the room. 👑',
        ]
      },
      prayer: {
        title: 'Litany of Saints (Short Form)',
        text: 'Lord, have mercy. Lord, have mercy.\nChrist, have mercy. Christ, have mercy.\n\nSt. Michael the Archangel, pray for us.\nSt. John the Baptist, pray for us.\nSts. Peter and Paul, pray for us.\nSt. Mary Magdalene, pray for us.\nSt. Joseph, pray for us.\nSt. Francis of Assisi, pray for us.\nSt. Thérèse of Lisieux, pray for us.\nSt. Katherine Drexel, pray for us.\nAll holy men and women, pray for us.\n\nLamb of God, who takes away the sins of the world,\nspare us, O Lord. Amen.',
      }
    },
    {
      id: 'ordinary-nature',
      title: 'Catholic Nature Journal',
      season: 'ordinary', type: 'craft', emoji: '🌿', color: '#1A6B3C',
      ageRange: 'Ages 5+', duration: 'Ongoing', feast: 'Ordinary Time',
      tagline: "See God's beauty in creation all year long",
      description: 'An Ordinary Time project: a nature journal where children collect, sketch, and reflect on creation, connecting the beauty they find to our Creator.',
      whyWeCelebrate: 'Ordinary Time is not boring — it\'s the season of growth! Just as plants grow little by little, we are growing in faith and love for Jesus every single day. The green vestments remind us: we are alive in Christ, growing constantly. God is in the ordinary moments, not just the big feast days!',
      craft: {
        title: 'Creation Nature Journal',
        supplies: ['Blank sketchbook or stapled cardstock sheets','Pencils, pens, and watercolors','Glue stick','Pressed flowers and leaves (collected on walks)','Magnifying glass','Stickers: sun, moon, stars, animals'],
        steps: [
          'Decorate your cover: "God\'s Amazing Creation — My Journal" and write your name.',
          'Begin with a prayer of gratitude for creation (try the Canticle of the Sun!).',
          'On walks, collect interesting leaves, feathers, or small pebbles to examine.',
          'Press flowers and leaves between book pages for one week until flat and dry.',
          'Sketch and paint what you discover — no art skill needed. God loves grateful hearts!',
          'Write the date, location, and what this creation reminded you of about God.',
          'Share one entry per week at family dinner and see the wonder multiply! 🌿',
        ]
      },
      recipe: {
        title: 'Seasonal Fruit Salad',
        description: 'Use whatever fruit is in season — celebrate what God grows throughout the beautiful year!',
        ingredients: ['3 cups seasonal fresh fruit (whatever looks best!)','2 tbsp honey','1 tbsp lemon or lime juice','Fresh mint leaves','Optional: splash of orange juice or vanilla yogurt'],
        steps: [
          'Wash all the fruit carefully (a good habit — we care for creation!).',
          'Cut into beautiful bite-sized pieces and arrange in a colourful bowl.',
          'Drizzle with honey and citrus juice.',
          'Toss gently together — let the colors shine.',
          'Garnish with fresh mint leaves.',
          'Say grace before eating — thank God for the gift of seasons and abundance! 🌸',
        ]
      },
      prayer: {
        title: 'Morning Offering',
        text: 'O Jesus,\nthrough the Immaculate Heart of Mary,\nI offer You my prayers, works, joys\nand sufferings of this day\nin union with the Holy Sacrifice of the Mass\nthroughout the world.\n\nI offer them for all the intentions\nof Your Sacred Heart:\nthe salvation of souls,\nreparation for sin,\nand the reunion of all Christians.\nAmen.',
      }
    },
  ],

  /* ── Saints of the Month ── */
  saintOfMonth: [
    {
      month: 1, name: 'St. John Bosco', dates: '1815–1888', feast: 'January 31',
      emoji: '⚽', patronage: 'Young people, educators, editors, apprentices',
      bio: 'John Bosco grew up in poverty in northern Italy and became a priest who devoted his entire life to street boys and abandoned youth. He started schools, workshops, and playgrounds for boys at risk, with the motto: "Give me souls; keep everything else." He founded the Salesians, now one of the largest religious orders in the world.',
      funFacts: [
        { icon: '⚽', text: 'He learned juggling, acrobatics, and magic tricks to attract boys to catechism class!' },
        { icon: '🐕', text: 'He had a mysterious large dog called "Grigio" who appeared to protect him from attackers on the street.' },
        { icon: '💤', text: 'He had prophetic dreams from childhood that guided his ministry throughout his whole life.' },
        { icon: '🏫', text: 'He opened his first school in Turin at age 30 with just 4 students. By his death, he had 6,000.' },
      ],
      activity: 'Play an outdoor game together — football, hide-and-seek, or a relay race — in honor of Don Bosco. Then gather and say the Memorare for all young people in your community.',
      quote: '"Run, jump, shout, and play as much as you like — just don\'t sin."',
      color: '#1A6B3C',
    },
    {
      month: 2, name: 'St. Josephine Bakhita', dates: '1869–1947', feast: 'February 8',
      emoji: '🕊️', patronage: 'Sudan, trafficking survivors, those who have suffered',
      bio: 'Kidnapped from her home as a small child in Sudan, Bakhita was sold into slavery multiple times and suffered terrible cruelty. She eventually found her way to Italy, where she discovered Christianity. She became a Canossian Sister and radiated such joy that everyone around her was drawn to God. She is a saint of healing and of forgiveness.',
      funFacts: [
        { icon: '😊', text: 'Her name "Bakhita" means "the fortunate one" — given by her captors, yet she truly became fortunate in finding God.' },
        { icon: '🌍', text: 'She is one of only two canonized saints from Sudan.' },
        { icon: '✂️', text: 'She bore the physical scars of slavery, yet she radiated joy and peace her entire life.' },
        { icon: '🎨', text: 'She was famous for her beautiful embroidery and her gentle humor with the children she taught.' },
      ],
      activity: 'Learn about human trafficking and Catholic organizations that fight it. Make a card of encouragement for someone who is suffering, and pray for all victims of injustice.',
      quote: '"If I were to meet the kidnappers who abducted me, I would kneel and kiss their hands."',
      color: '#4A235A',
    },
    {
      month: 3, name: 'St. Patrick', dates: '385–461', feast: 'March 17',
      emoji: '☘️', patronage: 'Ireland, engineers, excluded people',
      bio: 'Patrick was born in Roman Britain and kidnapped by Irish pirates as a teenager. He spent 6 years as a slave shepherd in Ireland — cold, lonely, and far from home — where he grew deeply close to God through constant prayer. He escaped, became a priest and bishop, and then returned to Ireland — the very place of his captivity — to preach the Gospel. He converted virtually the entire island.',
      funFacts: [
        { icon: '☘️', text: 'He famously used a three-leaf shamrock to explain the mystery of the Holy Trinity — three in one!' },
        { icon: '🐍', text: 'Legend says he drove all the snakes out of Ireland. (There were never any snakes there — it\'s a symbol!)' },
        { icon: '🔥', text: 'He lit an Easter fire on the Hill of Slane in defiance of the High King\'s pagan springtime festival.' },
        { icon: '📜', text: 'His "Confessio" autobiography is one of the oldest documents written in Ireland and still exists today.' },
      ],
      activity: 'Learn St. Patrick\'s Breastplate prayer by heart (or at least the beginning!). Make a shamrock craft explaining the Trinity to your siblings or friends.',
      quote: '"Christ with me, Christ before me, Christ behind me, Christ in me…" (St. Patrick\'s Breastplate)',
      color: '#1A6B3C',
    },
    {
      month: 4, name: 'St. Gianna Beretta Molla', dates: '1922–1962', feast: 'April 28',
      emoji: '👩‍⚕️', patronage: 'Mothers, physicians, unborn children, families',
      bio: 'Gianna was a joyful Italian pediatrician, wife, and mother who loved skiing and music. When she discovered a tumor during her fourth pregnancy, she refused any treatment that would harm her unborn daughter. She died shortly after giving birth to her daughter Gianna Emanuela, having made the ultimate sacrifice out of love. She is one of the newest and most beloved saints.',
      funFacts: [
        { icon: '🎭', text: 'She loved opera, skiing, and mountain climbing — a thoroughly modern woman of faith!' },
        { icon: '👼', text: 'Her daughter, Gianna Emanuela, was present at her mother\'s canonization in Rome in 2004!' },
        { icon: '🏥', text: 'She ran a medical clinic and deeply served the poor and the needy.' },
        { icon: '💍', text: 'She believed that her vocation as a wife and mother was just as sacred as that of a nun.' },
      ],
      activity: 'As a family, pray for all expectant mothers and unborn children today. Discuss what it means to give gifts of sacrifice to those we love.',
      quote: '"The secret of happiness is to live moment by moment and to thank God for all that He, in His goodness, sends to us day after day."',
      color: '#9C1458',
    },
    {
      month: 5, name: 'Our Lady — Mary, Queen of May', dates: 'Eternal', feast: 'May — Marian Month',
      emoji: '🌹', patronage: 'The whole Church and all humanity',
      bio: 'May is the beautiful month of Mary! The Church honors the Blessed Virgin Mary throughout May with special devotions, daily Rosaries, and May crownings. Mary is the greatest saint — the Mother of God, the New Eve, the Queen of Heaven and Earth. She is our spiritual mother and intercedes for us before her son Jesus every single day.',
      funFacts: [
        { icon: '🌹', text: 'The Rosary is sometimes called "Mary\'s garden" — each prayer is like a flower offered to her.' },
        { icon: '👑', text: 'During May Crowning ceremonies, a child places a crown of flowers on a statue of Our Lady.' },
        { icon: '💙', text: 'Blue is Mary\'s color in art, representing the sky and heaven\'s infinite horizons.' },
        { icon: '⭐', text: 'Her 12-star crown in the Book of Revelation represents the 12 Apostles of the Church.' },
      ],
      activity: 'Build a small Mary garden with plants named after her: marigold (Mary\'s gold), rosemary, lily of the valley. Plant it together and say a decade of the Rosary each evening in May.',
      quote: '"Do whatever He tells you." (John 2:5)',
      color: '#4A235A',
    },
    {
      month: 6, name: 'St. Thomas More', dates: '1478–1535', feast: 'June 22',
      emoji: '⚖️', patronage: 'Lawyers, politicians, statesmen, difficult marriages',
      bio: 'Thomas More was the Lord Chancellor of England under King Henry VIII — one of the most powerful men in the kingdom. When Henry demanded that More swear an oath approving his divorce and the break with the Pope in Rome, Thomas refused — even under threat of death. He was imprisoned in the Tower of London and beheaded for following his well-formed conscience.',
      funFacts: [
        { icon: '😂', text: 'He was famous for his sharp wit and humor — even while imprisoned in the Tower of London.' },
        { icon: '📚', text: 'He wrote the famous political classic "Utopia," still read in universities today.' },
        { icon: '👨‍👧', text: 'He was devoted to his children and educated his daughters at a time when education was only for boys.' },
        { icon: '🪒', text: 'His very last words on the scaffold reportedly included a joke. He literally laughed in the face of death.' },
      ],
      activity: 'Discuss as a family: what does it mean to have a well-formed conscience? What is one thing you would refuse to do, even if everyone else was doing it?',
      quote: '"I die the King\'s good servant — but God\'s first."',
      color: '#8B6914',
    },
    {
      month: 7, name: 'St. Mary Magdalene', dates: '1st century', feast: 'July 22',
      emoji: '🌺', patronage: 'Penitents, women, hairdressers, perfumers, contemplatives',
      bio: 'Mary Magdalene was one of Jesus\'s most devoted friends and followers. Jesus had freed her from great darkness, and she followed Him faithfully — even to the foot of the Cross when the Apostles fled. She was the very first person to see the Risen Christ on Easter morning, and He sent her to tell the Apostles. She is called the "Apostle to the Apostles."',
      funFacts: [
        { icon: '🌺', text: 'She anointed Jesus\'s feet with precious, expensive perfume — an act He praised as "a beautiful thing."' },
        { icon: '📣', text: 'She was the first evangelist: "Go and tell my brothers..." Jesus said to her on Easter morning.' },
        { icon: '🏺', text: 'In art, she is always shown holding a jar of ointment (nard or myrrh) from that famous moment.' },
        { icon: '🇫🇷', text: 'A French tradition holds that she sailed to Provence, France, and preached the Gospel there for 30 years.' },
      ],
      activity: 'Journal reflection: when have you, like Mary Magdalene, been forgiven or helped — and then felt moved to follow Jesus more closely? Write a letter of gratitude to Jesus.',
      quote: '"They have taken away my Lord, and I do not know where they have laid him." (John 20:13)',
      color: '#9C1458',
    },
    {
      month: 8, name: 'St. Clare of Assisi', dates: '1194–1253', feast: 'August 11',
      emoji: '🌟', patronage: 'Television, those with eye disease, embroiderers, laundry workers',
      bio: 'Clare ran away from an arranged wealthy marriage at age 18 to follow St. Francis and live a life of radical poverty and prayer. She founded the Order of Poor Ladies (the Poor Clares), living in absolute poverty. When Saracens tried to raid her convent, she went to the gate carrying the Blessed Sacrament — and they fled in terror.',
      funFacts: [
        { icon: '📺', text: 'She\'s the patron of television! When she was too ill to attend Mass, she saw it miraculously on the wall of her cell.' },
        { icon: '🌿', text: 'She grew herbs and plants in her convent and prayed over sick children brought to her by desperate parents.' },
        { icon: '👸', text: 'She was from one of Assisi\'s wealthiest noble families and gave up enormous wealth for poverty and prayer.' },
        { icon: '✝️', text: 'She spent 40+ years in her convent without leaving — yet her prayer and influence changed the whole world.' },
      ],
      activity: 'Practice voluntary simplicity this week. Give away some toys or clothes you no longer need. Then pray the Prayer of St. Francis together as a family.',
      quote: '"Our life has no other foundation than the Spirit of the Lord."',
      color: '#7B5E00',
    },
    {
      month: 9, name: 'St. Thérèse of Lisieux', dates: '1873–1897', feast: 'October 1',
      emoji: '🌹', patronage: 'Missions, France, florists, priests, those who are ill',
      bio: 'Thérèse entered the Carmelite convent at age 15, determined with everything in her heart to become a great saint. But God showed her the "Little Way" — doing the most ordinary things with extraordinary love, moment by moment. She died of tuberculosis at only 24 years old, and her autobiography has become one of the most-read spiritual books in history.',
      funFacts: [
        { icon: '✉️', text: 'She promised she would "spend her heaven doing good on earth" — sending a shower of roses (answered prayers!) from heaven.' },
        { icon: '📖', text: 'Her autobiography "Story of a Soul" was written under obedience and almost never published. Now it\'s a classic.' },
        { icon: '🌹', text: 'Many people report receiving roses or their scent as a miraculous sign from Thérèse. Do you know someone who has?' },
        { icon: '🙏', text: 'Despite experiencing deep spiritual darkness and doubt, she never stopped trusting in God\'s love for her.' },
      ],
      activity: 'Practice Thérèse\'s "Little Way" today: do one intentionally small thing with great love — make someone\'s bed, write thank you notes, smile kindly at someone you find difficult.',
      quote: '"The little way is the way of spiritual childhood, the way of trust and absolute surrender to God\'s love."',
      color: '#9C1458',
    },
    {
      month: 10, name: 'St. Francis of Assisi', dates: '1181–1226', feast: 'October 4',
      emoji: '🐦', patronage: 'Animals, ecology, merchants, Italy, ecology',
      bio: 'Francis was a carefree young merchant\'s son in Assisi who experienced a life-changing conversion after a vision telling him to "rebuild my Church." He embraced radical, joyful poverty, preached the Gospel to birds, met with the Sultan of Egypt to try to end the Crusades peacefully, and received the stigmata — the physical wounds of Christ — on his body. He is perhaps the most universally beloved saint of all time.',
      funFacts: [
        { icon: '🐝', text: 'He called all creatures his brothers and sisters — "Brother Sun, Sister Moon, Brother Wind, Sister Water."' },
        { icon: '🎭', text: 'He invented the living Nativity scene in 1223 AD — a tradition that millions still enjoy every Christmas!' },
        { icon: '🕊️', text: 'He walked all the way to Egypt to meet the Sultan and try to end the fighting through dialogue and love.' },
        { icon: '🎵', text: 'He composed the "Canticle of the Sun" — one of the earliest surviving poems written in Italian.' },
      ],
      activity: 'Bless your family pets on or near October 4th. Make bird feeders from pinecones, peanut butter, and birdseed. Pray the Prayer of St. Francis together out loud.',
      quote: '"Lord, make me an instrument of Your peace."',
      color: '#1A6B3C',
    },
    {
      month: 11, name: 'St. Elizabeth of Hungary', dates: '1207–1231', feast: 'November 17',
      emoji: '🌹', patronage: 'Charities, hospitals, bakers, the poor and homeless',
      bio: 'Elizabeth was a princess of Hungary who married at age 14 and had three children, but her heart was always with the poor. She gave away enormous amounts from the royal treasury to feed the hungry, built hospitals, and personally cared for lepers with her own hands. When her husband died on Crusade, she was expelled from the castle by in-laws and died in poverty, aged only 24.',
      funFacts: [
        { icon: '🌹', text: 'The "Miracle of the Roses": Caught sneaking bread to the poor under her cloak, she opened it — and it was full of roses.' },
        { icon: '🏥', text: 'She built a hospital at the foot of her own castle hill so she could be near the sick people she served.' },
        { icon: '👶', text: 'She was canonized just 4 years after her death — one of the fastest canonizations in all of Church history.' },
        { icon: '🍞', text: 'She personally kneaded and baked bread for the poor with her own hands, despite being a princess.' },
      ],
      activity: 'Bake a loaf of bread together and donate it to a neighbor, food bank, or someone in need. Discuss: how can our family serve the poor like St. Elizabeth did?',
      quote: '"How could I close my heart to those in whom I can always find Christ?"',
      color: '#9C1458',
    },
    {
      month: 12, name: 'St. Nicholas of Myra', dates: '270–343', feast: 'December 6',
      emoji: '🎅', patronage: 'Children, sailors, merchants, the falsely accused, pawnbrokers',
      bio: 'Nicholas was a bishop in fourth-century Myra (now Turkey) famous for extraordinary generosity. He inherited great wealth from his parents and gave it all away. The most famous story: he heard that a poor man couldn\'t afford dowries for his three daughters. Nicholas secretly tossed bags of gold through their window at night — and they landed in stockings hanging by the fire to dry. That\'s Santa Claus!',
      funFacts: [
        { icon: '🪙', text: 'He threw gold coins through windows at night — which is exactly how Christmas stockings began!' },
        { icon: '⚓', text: 'He is said to have calmed a terrible storm at sea, and sailors still venerate him to this day.' },
        { icon: '🍖', text: 'He raised three boys back to life according to a medieval legend — becoming the patron of children everywhere.' },
        { icon: '🇮🇹', text: 'His relics are in Bari, Italy, where many still make pilgrimage each year to honor this great bishop.' },
      ],
      activity: 'Leave an anonymous gift for a neighbor or nearby family on December 5th (St. Nicholas Eve). Discuss as a family: what does it feel like to give a gift in total secret?',
      quote: '"Giving generously in secret is better than receiving the praise of the world."',
      color: '#4A235A',
    },
  ],

  /* ── Printables ── */
  printables: [
    {
      id: 'p-jesse-tree',
      title: 'Advent Calendar — Jesse Tree Daily',
      season: 'advent', emoji: '🌳', color: '#4A235A',
      desc: 'A 25-day printable Advent calendar with Jesse Tree symbols, Bible verses, and simple activity for each day. Cut, color, and hang each ornament. Perfect for ages 4–12.',
      pages: 6,
      tips: ['Print on cardstock for best results', 'Laminate the ornaments for reuse next year', 'Hole-punch and hang on a small branch from the yard']
    },
    {
      id: 'p-prayer-cards',
      title: 'Catholic Family Prayer Cards',
      season: 'ordinary', emoji: '🙏', color: '#1A6B3C',
      desc: 'Beautiful laminate-ready prayer cards: Morning Offering, Grace Before Meals, Hail Mary, Glory Be, Guardian Angel Prayer, Act of Contrition, and more. Child-friendly text.',
      pages: 2,
      tips: ['Print on cardstock, cut, and laminate', 'Post one on the fridge and one at the dinner table', 'Great for memorization — aim for one new prayer per month']
    },
    {
      id: 'p-saints-coloring',
      title: 'Saints Coloring Pages — Pack 1',
      season: 'ordinary', emoji: '🎨', color: '#1A6B3C',
      desc: 'Detailed coloring pages for St. Francis, St. Thérèse, St. Nicholas, Our Lady of Guadalupe, and St. Joseph. Each page includes a short bio and prayer. Fun for all ages.',
      pages: 5,
      tips: ['Great for feast days, All Saints Day, or quiet Sunday mornings', 'Add to a saint journal', 'Use colored pencils for finer detail']
    },
    {
      id: 'p-lenten-chart',
      title: 'Lenten Family Promise Chart',
      season: 'lent', emoji: '✝️', color: '#5C2D6E',
      desc: 'A 40-day Lenten tracking chart for prayer, fasting, and almsgiving. Includes columns for each family member, space for intentions, and a daily checkbox for the Crown of Thorns Jar.',
      pages: 1,
      tips: ['Post on the fridge at the start of Lent', 'Have each child pick their own small daily sacrifice', 'Review together each Sunday at dinner']
    },
    {
      id: 'p-placemat',
      title: 'Liturgical Year Placemat',
      season: 'ordinary', emoji: '🌿', color: '#1A6B3C',
      desc: 'A beautiful full-color liturgical year wheel designed as a family placemat. Shows all seasons, major feasts, and liturgical colors at a glance. Laminate for permanent use!',
      pages: 1,
      tips: ['Print on cardstock (8.5x11 or 11x17 for larger version)', 'Have it laminated at any office supply store', 'Use it to look up upcoming feasts at every meal!']
    },
    {
      id: 'p-triduum',
      title: 'Easter Triduum Family Prayer Booklet',
      season: 'easter', emoji: '🐣', color: '#7B5E00',
      desc: 'A printable mini-booklet with prayers, reflections, and activities for Holy Thursday, Good Friday, Holy Saturday, and Easter Sunday. Fold and staple into a nice little booklet.',
      pages: 8,
      tips: ['Print double-sided, fold and staple in the middle for a booklet', 'Each child can have their own copy', 'Use during the liturgies or at home if you cannot attend']
    },
    {
      id: 'p-rosary-cards',
      title: 'Rosary Mystery Cards',
      season: 'ordinary', emoji: '📿', color: '#1A6B3C',
      desc: 'Child-friendly meditation cards for all 20 Rosary mysteries. Each card has an illustration, Scripture quote, and a simple reflection question for younger children. Set of 20.',
      pages: 5,
      tips: ['Print and laminate for durability', 'Keep in a ziplock bag in the car for driving', 'Let children take turns choosing the mystery']
    },
    {
      id: 'p-all-saints-cards',
      title: 'All Saints Day Costume Cards',
      season: 'ordinary', emoji: '👑', color: '#B22222',
      desc: 'Design-your-own saint costume ID card plus pre-filled profiles for 24 popular saints that children love to dress as. Perfect for All Saints Day celebrations and parish parties.',
      pages: 4,
      tips: ['Print, cut, and decorate before the feast day', 'Laminate and punch a hole for a ribbon around the neck', 'Great icebreaker — others have to guess who you are!']
    },
    {
      id: 'p-stations',
      title: 'Stations of the Cross Booklet for Children',
      season: 'lent', emoji: '✝️', color: '#5C2D6E',
      desc: 'A family-friendly Stations of the Cross booklet with simple meditations, child-level reflections, and beautiful illustrations for each of the 14+1 stations. Ages 5+.',
      pages: 6,
      tips: ['Use on every Friday in Lent', 'Walk through your home or parish as you pray', 'Let each child lead one station by reading aloud']
    },
    {
      id: 'p-hymns',
      title: 'Advent & Christmas Hymn Sheet',
      season: 'advent', emoji: '🎵', color: '#4A235A',
      desc: 'Lyrics for 12 beloved Advent and Christmas hymns: O Come O Come Emmanuel, O Come All Ye Faithful, Silent Night, Lo How a Rose, Adeste Fideles, and more!',
      pages: 3,
      tips: ['Laminate and sing at the Advent wreath each Sunday', 'Post on music stand or fridge during December', 'Try singing one hymn per week to learn it by heart']
    },
    {
      id: 'p-works-of-mercy',
      title: 'Works of Mercy Activity Book',
      season: 'ordinary', emoji: '❤️', color: '#1A6B3C',
      desc: 'Activity pages for all 7 Spiritual and 7 Corporal Works of Mercy. Includes coloring, writing prompts, and discussion questions for families. Turn faith into action!',
      pages: 7,
      tips: ['Do one page per week through Ordinary Time', 'After each page, try to do that Work of Mercy together', 'Great accompaniment to religious education or First Communion prep']
    },
    {
      id: 'p-first-communion',
      title: 'First Communion Memory Book',
      season: 'ordinary', emoji: '🍞', color: '#7B5E00',
      desc: 'A beautiful fillable memory book for First Holy Communion: space for photos, special prayers, messages from family and godparents, and personal reflections from the child.',
      pages: 12,
      tips: ['Print and bind with ribbon or a simple staple through a cardstock cover', 'Let family members write in it at the reception', 'Store with the child\'s special keepsakes forever']
    },
  ]
};

/* ══════════════════════════════════════════════════════════════
   2. LITURGICAL CALENDAR ENGINE
══════════════════════════════════════════════════════════════ */

function getCurrentLiturgicalInfo(date = new Date()) {
  const iso   = toISODate(date);
  const month = date.getMonth() + 1;
  const day   = date.getDate();

  // Find today's feast (could be multiple — pick first)
  const feast = LITURGICAL_DATA.feasts.find(f => f.date === iso);

  // Determine season based on approximate 2026 calendar
  let season = 'ordinary';
  if (feast && feast.isSeasonStart) {
    season = feast.season;
  } else {
    const md = month * 100 + day;
    if (md >= 1129 || md <= 113)          season = 'advent';
    else if (md >= 114 && md <= 217)      season = 'ordinary';    // post-Baptism, pre-Lent
    else if (md >= 218 && md <= 328)      season = 'lent';
    else if (md === 301)                  season = 'laetare';
    else if (md >= 329 && md <= 516)      season = 'easter';
    else if (md >= 517 && md <= 523)      season = 'pentecost';
    else if (md >= 1225 && md <= 1231)    season = 'christmas';
    else if (md === 1213)                 season = 'gaudete';
    else if (md >= 101 && md <= 113)      season = 'christmas';
    else season = 'ordinary';
  }

  const seasonInfo = LITURGICAL_DATA.seasons[season] || LITURGICAL_DATA.seasons.ordinary;

  // Pick a relevant seasonal activity
  const seasonal = LITURGICAL_DATA.activities.filter(a => a.season === season);
  const activityHint = seasonal.length > 0
    ? seasonal[Math.floor(Math.random() * seasonal.length)]
    : LITURGICAL_DATA.activities[0];

  return { date, iso, season, seasonInfo, feast, activityHint, month, day };
}

function toISODate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${dd}`;
}

function getFeastsForMonth(year, month) {
  const prefix = `${year}-${String(month).padStart(2, '0')}`;
  return LITURGICAL_DATA.feasts.filter(f => f.date.startsWith(prefix));
}

function formatDate(date) {
  return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}
function formatDateShort(date) {
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}
function getMonthName(m) {
  return ['January','February','March','April','May','June','July','August','September','October','November','December'][m - 1];
}

/* ══════════════════════════════════════════════════════════════
   3. ROUTER
══════════════════════════════════════════════════════════════ */

const ROUTES = {
  '': renderHome,
  'home': renderHome,
  'calendar': renderCalendar,
  'activities': renderActivities,
  'saints': renderSaints,
  'parents': renderParents,
  'printables': renderPrintables,
};

let currentPage = '';

function router() {
  const hash = window.location.hash.replace('#', '').split('?')[0] || 'home';
  if (hash === currentPage) return;
  currentPage = hash;
  updateNavActive(hash);

  const app = document.getElementById('app');
  app.innerHTML = '';
  (ROUTES[hash] || renderHome)();

  // Apply season to body
  const today = getCurrentLiturgicalInfo();
  document.body.dataset.season = today.season;
  updateLogoColor(today);

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateNavActive(page) {
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
    const lp = link.dataset.page || link.getAttribute('href')?.replace('#', '');
    link.classList.toggle('active', lp === page || (page === '' && lp === 'home'));
  });
}

function updateLogoColor(today) {
  const s = LITURGICAL_DATA.seasons[today.season] || LITURGICAL_DATA.seasons.ordinary;
  const icon = document.querySelector('.logo-icon');
  if (icon) icon.style.background = `linear-gradient(135deg, ${s.color}, ${s.color}bb)`;
}

/* ══════════════════════════════════════════════════════════════
   4. PAGE RENDERERS
══════════════════════════════════════════════════════════════ */

/* ── HOME PAGE ── */
function renderHome() {
  const info    = getCurrentLiturgicalInfo();
  const s       = info.seasonInfo;
  const upcoming = getUpcomingFeasts(5);
  const featured = LITURGICAL_DATA.activities.slice(0, 4);

  const swatchColor = s.colorHex || s.color;

  document.getElementById('app').innerHTML = `

    <!-- HERO -->
    <section class="hero" id="hero-section">
      <div class="hero-inner">
        <div class="hero-content">
          <div class="hero-eyebrow">
            ${s.emoji} ${s.name} &nbsp;·&nbsp; Welcome to
          </div>
          <h1>Friends of the Saints</h1>
          <p class="hero-desc">
            A joyful, ad-free space for Catholic families to celebrate every season,
            feast, and saint — with crafts, recipes, prayers, and stories that bring faith alive.
          </p>
          <div class="hero-ctas">
            <a href="#activities" class="btn btn-primary btn-xl" id="hero-cta-activities">🎨 Explore Activities</a>
            <a href="#calendar"   class="btn btn-secondary btn-xl" id="hero-cta-calendar">📅 Open Calendar</a>
          </div>
        </div>

        <!-- TODAY CARD -->
        <div class="today-card" id="today-card" role="complementary" aria-label="Today in the Church Year">
          <div class="today-card-label">✦ Today in the Church Year</div>
          <div class="today-card-date">${formatDate(info.date)}</div>

          <div class="today-season-chip" id="today-season-chip">${s.emoji} ${s.name}</div>

          <div class="today-liturgical-color">
            <div class="today-color-swatch" style="background:${swatchColor}" aria-hidden="true"></div>
            <span>Liturgical color: <strong>${s.liturgicalColor}</strong></span>
          </div>

          ${info.feast
            ? `<div class="today-feast" id="today-feast">🌟 ${info.feast.name}</div>`
            : `<div class="today-feast" style="opacity:.55; font-size:.92rem" id="today-feast">No special feast today</div>`
          }

          <div class="today-activity-hint" id="today-activity-hint">
            ✨ Today's suggestion: <strong>${info.activityHint.title}</strong>
          </div>

          <a href="#activities" class="btn btn-primary" id="today-explore-btn">Explore Activities →</a>
        </div>
      </div>
    </section>

    <!-- SEASON BANNER -->
    <section class="section-sm" id="season-banner-section" style="background:${s.bg}; border-top:1px solid ${s.color}22; border-bottom:1px solid ${s.color}22;">
      <div class="container">
        <div class="season-banner">
          <span class="season-banner-emoji" aria-hidden="true">${s.emoji}</span>
          <div>
            <div class="season-banner-label section-label">${s.name}</div>
            <p class="season-banner-desc">${s.desc}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- FEATURED ACTIVITIES -->
    <section class="section" id="featured-activities-section">
      <div class="container">
        <div class="section-header">
          <div class="section-label">Featured This Season</div>
          <h2>Activities for the Whole Family</h2>
          <p>Crafts, recipes, and prayers to celebrate the liturgical year together at home</p>
        </div>
        <div class="grid-auto" id="home-activities-grid">
          ${featured.map(a => renderActivityCard(a)).join('')}
        </div>
        <div style="text-align:center; margin-top:2.5rem">
          <a href="#activities" class="btn btn-secondary btn-lg" id="home-see-all-btn">View All Activities →</a>
        </div>
      </div>
    </section>

    <!-- EXPLORE GRID -->
    <section class="section-sm" id="quick-links-section" style="background:var(--parchment)">
      <div class="container">
        <div class="section-header">
          <div class="section-label">Explore</div>
          <h2>What Would You Like to Do Today?</h2>
        </div>
        <div class="grid-3" style="gap:1rem" id="quick-links-grid">
          ${[
            { href:'#calendar',   emoji:'📅', title:'Liturgical Calendar',  desc:'See every feast, season, and saint for the whole year.' },
            { href:'#saints',     emoji:'⭐', title:'Saint of the Month',   desc:'Meet this month\'s saint — with fun facts, bio, and an activity.' },
            { href:'#printables', emoji:'🖨️', title:'Free Printables',      desc:'Ready-to-print coloring pages, prayer cards, and booklets.' },
            { href:'#activities', emoji:'🎨', title:'Crafts & Recipes',     desc:'Family activities tied to every feast and season.' },
            { href:'#parents',    emoji:'👨‍👩‍👧', title:'For Parents',          desc:'Season guides, tips for busy families, quick & deep activities.' },
            { href:'#activities', emoji:'🙏', title:'Prayers & Songs',      desc:'Beautiful prayers for every season in child-friendly language.' },
          ].map((item, i) => `
            <a href="${item.href}" class="quick-card" id="quick-card-${i}">
              <span class="quick-card-icon" aria-hidden="true">${item.emoji}</span>
              <div>
                <div class="quick-card-title">${item.title}</div>
                <p class="quick-card-desc">${item.desc}</p>
              </div>
            </a>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- UPCOMING FEASTS -->
    <section class="section" id="upcoming-feasts-section">
      <div class="container">
        <div class="section-header">
          <div class="section-label">Coming Up</div>
          <h2>Upcoming Feasts & Celebrations</h2>
          <p>Never miss a feast day — see what's just around the corner</p>
        </div>
        <div style="display:flex; flex-direction:column; gap:0.65rem" id="upcoming-feasts-list">
          ${upcoming.map(f => `
            <div class="feast-row" onclick="openFeastModal('${f.date}')" id="feast-row-${f.date}" role="button" tabindex="0" aria-label="${f.name}">
              <span class="feast-row-emoji" aria-hidden="true">${f.emoji}</span>
              <div class="feast-row-body">
                <div class="feast-row-name">${f.name}</div>
                <div class="feast-row-date">${formatDateShort(new Date(f.date + 'T12:00:00'))}</div>
              </div>
              <span class="badge badge-${f.season}">${LITURGICAL_DATA.seasons[f.season]?.emoji || '🌟'} ${LITURGICAL_DATA.seasons[f.season]?.name || f.season}</span>
            </div>
          `).join('')}
        </div>
        <div style="text-align:center; margin-top:1.75rem">
          <a href="#calendar" class="btn btn-ghost" id="home-see-calendar-btn">See Full Calendar →</a>
        </div>
      </div>
    </section>
  `;

  // Wire activity card click handlers
  wireActivityCards();
  addPageEnter();
}

function getUpcomingFeasts(n = 6) {
  const today = new Date(); today.setHours(0,0,0,0);
  return LITURGICAL_DATA.feasts
    .filter(f => new Date(f.date + 'T12:00:00') >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, n);
}

/* ── CALENDAR PAGE ── */
let calYear  = new Date().getFullYear();
let calMonth = new Date().getMonth() + 1;
let calFilter = 'all';

function renderCalendar() {
  document.getElementById('app').innerHTML = `
    <div class="section" id="calendar-page">
      <div class="container">
        <div class="section-header">
          <div class="section-label">Liturgical Calendar</div>
          <h1 style="font-size:clamp(1.8rem,4vw,2.5rem)">Catholic Family Calendar</h1>
          <p>Every feast day, saint's day, and liturgical season — navigate the whole year</p>
        </div>

        <!-- Filter bar -->
        <div class="cal-filter-bar" id="cal-filter-bar" role="group" aria-label="Calendar filters">
          ${[
            { val:'all',       label:'✨ All Feasts' },
            { val:'advent',    label:'🕯️ Advent' },
            { val:'lent',      label:'✝️ Lent' },
            { val:'easter',    label:'🐣 Eastertide' },
            { val:'ordinary',  label:'🌿 Ordinary Time' },
            { val:'marian',    label:'🌹 Marian Feasts' },
            { val:'solemnity', label:'👑 Solemnities' },
          ].map(f => `
            <button class="filter-btn${calFilter === f.val ? ' active' : ''}"
                    id="cal-filter-${f.val}"
                    onclick="setCalFilter('${f.val}')">${f.label}</button>
          `).join('')}
        </div>

        <div id="calendar-wrap"></div>
      </div>
    </div>
  `;

  renderCalendarMonth();
  addPageEnter();
}

function renderCalendarMonth() {
  const wrap = document.getElementById('calendar-wrap');
  if (!wrap) return;

  let allFeasts = getFeastsForMonth(calYear, calMonth);

  // Apply filter
  if (calFilter !== 'all') {
    if (calFilter === 'marian') {
      allFeasts = allFeasts.filter(f => f.isMarian);
    } else if (calFilter === 'solemnity') {
      allFeasts = allFeasts.filter(f => f.type === 'solemnity');
    } else {
      allFeasts = allFeasts.filter(f => f.season === calFilter);
    }
  }

  const firstDay    = new Date(calYear, calMonth - 1, 1);
  const daysInMonth = new Date(calYear, calMonth, 0).getDate();
  const startDow    = firstDay.getDay();
  const today       = new Date();
  const monthName   = new Date(calYear, calMonth - 1, 1)
    .toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  // All feasts for month (unfiltered for dots)
  const allFeastsMonth = getFeastsForMonth(calYear, calMonth);

  let cells = '';
  for (let i = 0; i < startDow; i++) cells += `<div class="cal-day other-month" aria-hidden="true"></div>`;

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${calYear}-${String(calMonth).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const isToday = (d === today.getDate() && calMonth === today.getMonth()+1 && calYear === today.getFullYear());
    const feast   = allFeastsMonth.find(f => f.date === dateStr);
    const isSun   = new Date(calYear, calMonth-1, d).getDay() === 0;
    const isFri   = new Date(calYear, calMonth-1, d).getDay() === 5;
    const hasFilteredFeast = calFilter === 'all'
      ? !!feast
      : allFeasts.some(f => f.date === dateStr);

    cells += `
      <div class="cal-day${isToday ? ' today' : ''}${hasFilteredFeast ? ' has-feast' : ''}${feast?.type==='solemnity' ? ' has-solemnity' : ''}${isSun ? ' sunday' : ''}"
           data-date="${dateStr}"
           id="calday-${dateStr}"
           title="${feast ? feast.name : (isSun ? 'Sunday' : (isFri ? 'Friday (day of abstinence)' : ''))}"
           ${feast ? `onclick="openFeastModal('${dateStr}')" role="button" tabindex="0" aria-label="${feast.name}"` : 'style="cursor:default"'}
           >
        <span class="cal-day-num">${d}</span>
        ${feast ? `<span class="cal-day-emoji" aria-hidden="true">${feast.emoji}</span>` : ''}
      </div>
    `;
  }

  const remaining = (7 - ((startDow + daysInMonth) % 7)) % 7;
  for (let i = 0; i < remaining; i++) cells += `<div class="cal-day other-month" aria-hidden="true"></div>`;

  wrap.innerHTML = `
    <div class="calendar-nav" role="navigation" aria-label="Month navigation">
      <button class="cal-nav-btn" id="cal-prev" onclick="calPrev()" aria-label="Previous month">‹</button>
      <span class="cal-month-title" aria-live="polite">${monthName}</span>
      <button class="cal-nav-btn" id="cal-next" onclick="calNext()" aria-label="Next month">›</button>
    </div>

    <div class="cal-weekdays" role="row">
      ${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => `<div class="cal-weekday" role="columnheader">${d}</div>`).join('')}
    </div>

    <div class="cal-grid" role="grid" id="cal-grid-main">${cells}</div>

    <!-- Feasts list this month -->
    <div style="margin-top:2.5rem" id="cal-feasts-list">
      <h3 style="margin-bottom:1rem; font-size:1.2rem">
        ${allFeasts.length > 0 ? `Feasts in ${monthName}` : `No matching feasts in ${monthName}`}
      </h3>
      ${allFeasts.length > 0 ? `
        <div style="display:flex; flex-direction:column; gap:.6rem">
          ${allFeasts.map(f => `
            <div class="feast-row" onclick="openFeastModal('${f.date}')" id="feastlist-${f.date}" role="button" tabindex="0" aria-label="${f.name}">
              <span class="feast-row-emoji" aria-hidden="true">${f.emoji}</span>
              <div class="feast-row-body">
                <div class="feast-row-name">${f.name}</div>
                <div class="feast-row-date">${formatDateShort(new Date(f.date+'T12:00:00'))}</div>
              </div>
              <span class="badge badge-${f.season}">${f.type}</span>
            </div>
          `).join('')}
        </div>
      ` : `
        <div class="empty-state" style="padding:2rem">
          <div class="empty-state-icon">🌿</div>
          <h3>Quiet Season</h3>
          <p>No feasts match your filter this month. Try changing the filter above.</p>
        </div>
      `}
    </div>

    <!-- Legend -->
    <div class="cal-legend" id="cal-legend">
      ${Object.entries(LITURGICAL_DATA.seasons).map(([k, s]) => `
        <div class="cal-legend-item">
          <div class="cal-legend-dot" style="background:${s.color}"></div>
          <span>${s.emoji} ${s.name}</span>
        </div>
      `).join('')}
    </div>
  `;
}

window.calPrev = () => { calMonth--; if (calMonth < 1)  { calMonth = 12; calYear--; } renderCalendarMonth(); };
window.calNext = () => { calMonth++; if (calMonth > 12) { calMonth = 1;  calYear++; } renderCalendarMonth(); };

window.setCalFilter = function(val) {
  calFilter = val;
  document.querySelectorAll('[id^="cal-filter-"]').forEach(b => {
    b.classList.toggle('active', b.id === `cal-filter-${val}`);
  });
  renderCalendarMonth();
};

window.openFeastModal = function(dateStr) {
  const feasts = LITURGICAL_DATA.feasts.filter(f => f.date === dateStr);
  if (!feasts.length) return;
  const feast = feasts[0];
  const s = LITURGICAL_DATA.seasons[feast.season] || LITURGICAL_DATA.seasons.ordinary;

  // Find related activity
  const relAct = LITURGICAL_DATA.activities.find(a =>
    a.season === feast.season ||
    a.feast?.toLowerCase().includes(feast.name.toLowerCase().split(' ')[0].toLowerCase())
  );

  openModal(`
    <div style="text-align:center; padding:1rem 0 1.5rem; border-bottom:1px solid var(--border-soft); margin-bottom:1.5rem">
      <div style="font-size:4rem; margin-bottom:.75rem" aria-hidden="true">${feast.emoji}</div>
      <div class="section-label" style="margin-bottom:.5rem">${s.emoji} ${s.name} · <span style="text-transform:capitalize">${feast.type}</span></div>
      <h2 id="modal-title" style="font-size:1.5rem; margin:.5rem 0; line-height:1.25">${feast.name}</h2>
      <p style="font-size:.9rem; color:var(--ink-muted); margin:.25rem 0">${formatDateShort(new Date(feast.date + 'T12:00:00'))}</p>
      <p style="font-size:.85rem; color:var(--ink-muted); margin:.5rem 0">🎨 Liturgical color: <strong>${s.liturgicalColor}</strong></p>
    </div>

    ${feasts.length > 1 ? feasts.slice(1).map(f2 => `
      <div style="background:var(--parchment); border-radius:var(--r-md); padding:.75rem 1rem; margin-bottom:1rem; font-size:.9rem; color:var(--ink-soft)">
        ${f2.emoji} Also today: <strong>${f2.name}</strong>
      </div>
    `).join('') : ''}

    ${relAct ? `
      <div style="background:var(--season-bg); border-radius:var(--r-lg); padding:1.25rem; margin-bottom:1.25rem; border:1px solid color-mix(in srgb, var(--season-primary) 20%, transparent)">
        <div style="font-size:.72rem; font-weight:700; letter-spacing:.1em; text-transform:uppercase; color:var(--season-primary); margin-bottom:.5rem">🎨 Suggested Family Activity</div>
        <div style="font-weight:600; font-size:.95rem; margin-bottom:.35rem">${relAct.title}</div>
        <div style="font-size:.85rem; color:var(--ink-soft)">${relAct.description}</div>
        <button onclick="closeModal(); setTimeout(()=>openActivityModal('${relAct.id}'),100)" class="btn btn-primary btn-sm" style="margin-top:1rem" id="modal-view-activity-btn">
          View Full Activity →
        </button>
      </div>
    ` : ''}

    <div style="text-align:center; margin-top:1rem">
      <a href="#activities" class="btn btn-ghost btn-sm" onclick="closeModal()" id="modal-browse-all-btn">Browse All Activities</a>
    </div>
  `);
};

/* ── ACTIVITIES PAGE ── */
let actFilter = 'all';
let actSearch = '';

function renderActivities() {
  document.getElementById('app').innerHTML = `
    <div class="section" id="activities-page">
      <div class="container">
        <div class="section-header">
          <div class="section-label">Crafts, Recipes & Prayers</div>
          <h1 style="font-size:clamp(1.8rem,4vw,2.5rem)">Liturgical Year Activities</h1>
          <p>Hands-on ways to celebrate every season and feast day with your family</p>
        </div>

        <!-- Search -->
        <div style="margin-bottom:1.5rem; max-width:500px; margin-left:auto; margin-right:auto">
          <input type="search" id="act-search-input" placeholder="Search activities, seasons, feast days…"
                 style="width:100%; padding:.7rem 1.25rem; border:1.5px solid var(--border); border-radius:var(--r-full); font-family:var(--font-body); font-size:.95rem; background:var(--warm-white); color:var(--ink); outline:none; transition:var(--t)"
                 oninput="filterActivities()"
                 aria-label="Search activities" />
        </div>

        <!-- Filter buttons -->
        <div class="activity-filters" style="justify-content:center" id="activity-filter-bar" role="group" aria-label="Season filters">
          ${[
            { val:'all',       label:'✨ All' },
            { val:'advent',    label:'🕯️ Advent' },
            { val:'christmas', label:'⭐ Christmas' },
            { val:'lent',      label:'✝️ Lent' },
            { val:'easter',    label:'🐣 Easter' },
            { val:'pentecost', label:'🔥 Pentecost' },
            { val:'ordinary',  label:'🌿 Ordinary Time' },
          ].map(f => `
            <button class="filter-btn${actFilter === f.val ? ' active' : ''}"
                    id="act-filter-${f.val}"
                    onclick="setActivityFilter('${f.val}')">${f.label}</button>
          `).join('')}
        </div>

        <!-- Activities grid -->
        <div class="grid-auto" id="activities-grid">
          ${renderActivityGrid()}
        </div>
      </div>
    </div>
  `;

  wireActivityCards();
  addPageEnter();
}

window.setActivityFilter = function(val) {
  actFilter = val;
  document.querySelectorAll('[id^="act-filter-"]').forEach(b => {
    b.classList.toggle('active', b.id === `act-filter-${val}`);
  });
  document.getElementById('activities-grid').innerHTML = renderActivityGrid();
  wireActivityCards();
};

window.filterActivities = function() {
  actSearch = (document.getElementById('act-search-input')?.value || '').toLowerCase();
  document.getElementById('activities-grid').innerHTML = renderActivityGrid();
  wireActivityCards();
};

function renderActivityGrid() {
  let list = LITURGICAL_DATA.activities;
  if (actFilter !== 'all') list = list.filter(a => a.season === actFilter);
  if (actSearch) list = list.filter(a =>
    a.title.toLowerCase().includes(actSearch)      ||
    a.feast?.toLowerCase().includes(actSearch)     ||
    a.description?.toLowerCase().includes(actSearch)
  );
  if (!list.length) return `
    <div class="empty-state" style="grid-column:1/-1">
      <div class="empty-state-icon">🔍</div>
      <h3>No activities found</h3>
      <p>Try a different filter or search term.</p>
    </div>`;
  return list.map(a => renderActivityCard(a)).join('');
}

function renderActivityCard(a) {
  const s = LITURGICAL_DATA.seasons[a.season];
  return `
    <div class="card activity-card" data-activity-id="${a.id}" id="act-${a.id}" role="article">
      <div class="card-banner" style="background:${a.color}18">
        <span style="font-size:3.5rem" aria-hidden="true">${a.emoji}</span>
      </div>
      <div class="card-body">
        <div class="card-tag">${s?.emoji || '🌟'} ${s?.name || a.season}</div>
        <div class="card-title">${a.title}</div>
        <p class="card-desc" style="-webkit-line-clamp:2; overflow:hidden; display:-webkit-box; -webkit-box-orient:vertical">${a.description}</p>
        <div class="activity-meta">
          <span>⏱ ${a.duration}</span>
          <span>👶 ${a.ageRange}</span>
          <span>📅 ${a.feast}</span>
        </div>
      </div>
      <div class="card-footer">
        <span class="badge badge-${a.season}">${a.type}</span>
        <button class="btn btn-primary btn-sm" data-activity-id="${a.id}" id="act-btn-${a.id}">Explore →</button>
      </div>
    </div>
  `;
}

function wireActivityCards() {
  document.querySelectorAll('[data-activity-id]').forEach(el => {
    el.addEventListener('click', e => {
      e.stopPropagation();
      const id = el.dataset.activityId;
      if (id) openActivityModal(id);
    });
  });
}

window.openActivityModal = function(id) {
  const a = LITURGICAL_DATA.activities.find(x => x.id === id);
  if (!a) return;
  const s = LITURGICAL_DATA.seasons[a.season];

  openModal(`
    <div style="background:${a.color}18; margin:-1rem -2rem 1.5rem; padding:2rem 2rem 1.75rem; border-radius:var(--r-xl) var(--r-xl) 0 0; text-align:center">
      <div style="font-size:4.5rem; margin-bottom:1rem" aria-hidden="true">${a.emoji}</div>
      <span class="badge badge-${a.season}" style="display:inline-block; margin-bottom:.75rem">${s?.emoji} ${s?.name}</span>
      <h2 id="modal-title" style="font-size:1.45rem; margin:.5rem 0; line-height:1.25">${a.title}</h2>
      <p style="font-size:.83rem; color:var(--ink-muted); margin:.3rem 0">${a.feast} &nbsp;·&nbsp; ${a.ageRange} &nbsp;·&nbsp; ${a.duration}</p>
      <p style="font-size:.9rem; color:var(--ink-soft); margin-top:.75rem; font-style:italic">"${a.tagline}"</p>
    </div>

    <div class="tabs" id="act-modal-tabs" role="tablist">
      <button class="tab-btn active" role="tab" aria-selected="true"  onclick="switchTab(event,'why')"    id="tab-btn-why">Why We Celebrate</button>
      <button class="tab-btn"        role="tab" aria-selected="false" onclick="switchTab(event,'craft')"  id="tab-btn-craft">🎨 Craft</button>
      <button class="tab-btn"        role="tab" aria-selected="false" onclick="switchTab(event,'recipe')" id="tab-btn-recipe">🍽️ Recipe</button>
      <button class="tab-btn"        role="tab" aria-selected="false" onclick="switchTab(event,'prayer')" id="tab-btn-prayer">🙏 Prayer</button>
    </div>

    <div id="tab-why" class="tab-panel active" role="tabpanel">
      <div class="detail-section">
        <h4>Why We Celebrate</h4>
        <p>${a.whyWeCelebrate}</p>
      </div>
    </div>

    <div id="tab-craft" class="tab-panel" role="tabpanel">
      <div class="detail-section">
        <h4>What You Need</h4>
        <ul>${a.craft.supplies.map(item => `<li>${item}</li>`).join('')}</ul>
      </div>
      <div class="detail-section">
        <h4>Step-by-Step Instructions</h4>
        <ol>${a.craft.steps.map(step => `<li>${step}</li>`).join('')}</ol>
      </div>
    </div>

    <div id="tab-recipe" class="tab-panel" role="tabpanel">
      <div class="detail-section">
        <h4>${a.recipe.title}</h4>
        <p style="font-style:italic">${a.recipe.description}</p>
      </div>
      <div class="detail-section">
        <h4>Ingredients</h4>
        <ul>${a.recipe.ingredients.map(item => `<li>${item}</li>`).join('')}</ul>
      </div>
      <div class="detail-section">
        <h4>Instructions</h4>
        <ol>${a.recipe.steps.map(step => `<li>${step}</li>`).join('')}</ol>
      </div>
    </div>

    <div id="tab-prayer" class="tab-panel" role="tabpanel">
      <div class="detail-section">
        <h4>${a.prayer.title}</h4>
      </div>
      <div class="prayer-text">${a.prayer.text.replace(/\n/g, '<br/>')}</div>
    </div>

    <div style="display:flex; gap:.75rem; margin-top:1.5rem; justify-content:flex-end; flex-wrap:wrap">
      <button onclick="window.print()" class="btn btn-ghost btn-sm" id="modal-print-btn">🖨️ Print This Activity</button>
      <button onclick="closeModal()"   class="btn btn-primary btn-sm" id="modal-close-act-btn">Done</button>
    </div>
  `);
};

window.switchTab = function(e, id) {
  document.querySelectorAll('.tab-btn').forEach(b => {
    b.classList.remove('active');
    b.setAttribute('aria-selected', 'false');
  });
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  e.target.classList.add('active');
  e.target.setAttribute('aria-selected', 'true');
  document.getElementById(`tab-${id}`)?.classList.add('active');
};

/* ── SAINTS PAGE ── */
let currentSaintMonth = new Date().getMonth() + 1;

function renderSaints() {
  const saint = LITURGICAL_DATA.saintOfMonth.find(s => s.month === currentSaintMonth)
    || LITURGICAL_DATA.saintOfMonth[0];

  document.getElementById('app').innerHTML = `
    <div class="section" id="saints-page">
      <div class="container">
        <div class="section-header">
          <div class="section-label">⭐ Saint of the Month</div>
          <h1 style="font-size:clamp(1.8rem,4vw,2.5rem)">${getMonthName(currentSaintMonth)}'s Saint</h1>
          <p>Get to know our heavenly friend and intercessor for this month</p>
        </div>

        <!-- Month selector -->
        <div style="display:flex; flex-wrap:wrap; gap:.5rem; justify-content:center; margin-bottom:2.5rem"
             role="group" aria-label="Select month">
          ${LITURGICAL_DATA.saintOfMonth.map(s => `
            <button class="filter-btn${s.month === currentSaintMonth ? ' active' : ''}"
                    id="saint-month-${s.month}"
                    onclick="switchSaint(${s.month})">${getMonthName(s.month).slice(0,3)}</button>
          `).join('')}
        </div>

        <div id="saint-content">
          ${renderSaintContent(saint)}
        </div>
      </div>
    </div>
  `;
  addPageEnter();
}

window.switchSaint = function(month) {
  currentSaintMonth = month;
  document.querySelectorAll('[id^="saint-month-"]').forEach(b => {
    b.classList.toggle('active', b.id === `saint-month-${month}`);
  });
  const saint = LITURGICAL_DATA.saintOfMonth.find(s => s.month === month);
  if (saint) {
    document.getElementById('saint-content').innerHTML = renderSaintContent(saint);
  }
};

function renderSaintContent(s) {
  return `
    <div class="saint-hero" id="saint-hero-panel">
      <div class="saint-avatar" style="background:linear-gradient(135deg, ${s.color}, ${s.color}88)">
        <span style="font-size:4rem" aria-hidden="true">${s.emoji}</span>
      </div>
      <div>
        <div class="saint-name">${s.name}</div>
        <div class="saint-dates">📅 ${s.dates} &nbsp;·&nbsp; Feast: <strong>${s.feast}</strong></div>
        <div class="saint-patronage">🛡️ <strong>Patron of:</strong> ${s.patronage}</div>
        <div class="saint-tags">
          <span class="badge" style="background:${s.color}18; color:${s.color}">Saint of the Month</span>
        </div>
      </div>
    </div>

    <!-- Quote -->
    <div class="prayer-text" style="margin-bottom:2.5rem; text-align:left; border-left-color:${s.color}; font-size:1.05rem">
      <span style="font-size:2rem; color:${s.color}; line-height:1; display:block; margin-bottom:.25rem" aria-hidden="true">"</span>
      ${s.quote}
    </div>

    <!-- Bio -->
    <div class="detail-section" style="margin-bottom:1.5rem" id="saint-bio-section">
      <h4>Kid-Friendly Biography</h4>
      <p>${s.bio}</p>
    </div>

    <!-- Fun Facts -->
    <h3 style="margin-bottom:1rem; font-size:1.2rem; margin-top:2.5rem">🌟 Fun Facts</h3>
    <div class="fun-facts-grid" id="saint-fun-facts">
      ${s.funFacts.map((f, i) => `
        <div class="fun-fact-card" id="fun-fact-${i}">
          <span class="fun-fact-icon" aria-hidden="true">${f.icon}</span>
          <p class="fun-fact-text">${f.text}</p>
        </div>
      `).join('')}
    </div>

    <!-- Activity -->
    <div style="background:${s.color}10; border:1px solid ${s.color}30; border-radius:var(--r-xl); padding:1.75rem; margin-top:1.5rem" id="saint-activity-box">
      <div style="font-size:.72rem; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:${s.color}; margin-bottom:.75rem">🎨 This Month's Family Activity</div>
      <p style="color:var(--ink-soft); font-size:.95rem; margin:0; line-height:1.7">${s.activity}</p>
    </div>
  `;
}

/* ── FOR PARENTS PAGE ── */
let activeTimeTab = '5min';

function renderParents() {
  const guides = [
    { season:'advent',    emoji:'🕯️', title:'Advent Guide',       desc:'Four weeks of waiting: wreath, Jesse Tree, O Antiphons, and more.' },
    { season:'christmas', emoji:'⭐', title:'Christmas Guide',     desc:'Celebrating the Twelve Days, Epiphany, and the Holy Family.' },
    { season:'lent',      emoji:'✝️', title:'Lent & Holy Week',    desc:'Ash Wednesday, Stations, Palm Sunday, and the Sacred Triduum.' },
    { season:'easter',    emoji:'🐣', title:'Easter Guide',        desc:'50 days of alleluia — from Easter Sunday to Pentecost.' },
    { season:'ordinary',  emoji:'🌿', title:'Ordinary Time Guide', desc:'The long green season: growing in faith through everyday moments.' },
    { season:'pentecost', emoji:'🔥', title:'Pentecost Guide',     desc:'The birthday of the Church — gifts and fruits of the Holy Spirit.' },
  ];

  document.getElementById('app').innerHTML = `
    <div class="section" id="parents-page">
      <div class="container">
        <div class="section-header">
          <div class="section-label">👨‍👩‍👧 Resources for Parents</div>
          <h1 style="font-size:clamp(1.8rem,4vw,2.5rem)">For Parents & Caregivers</h1>
          <p>Practical season guides and activities to live the liturgical year with your family — whatever your schedule looks like</p>
        </div>

        <div class="parents-grid" id="parents-grid">

          <!-- Sidebar -->
          <aside class="parents-sidebar" id="parents-sidebar">
            <div class="sidebar-card">
              <div class="sidebar-card-header">
                <h3>Season Guides</h3>
                <p>Click any season for practical tips</p>
              </div>
              <div class="sidebar-card-body" style="display:flex; flex-direction:column; gap:.5rem">
                ${guides.map(g => `
                  <button class="activity-list-item" onclick="openSeasonGuide('${g.season}')"
                          id="guide-btn-${g.season}"
                          style="border:none; background:none; text-align:left; cursor:pointer; width:100%">
                    <div class="activity-list-icon" aria-hidden="true">${g.emoji}</div>
                    <div class="activity-list-text">
                      <h4>${g.title}</h4>
                      <p>${g.desc}</p>
                    </div>
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="sidebar-card">
              <div class="sidebar-card-header">
                <h3>💡 Quick Tips</h3>
                <p>For busy families</p>
              </div>
              <div class="sidebar-card-body">
                ${[
                  'Start with one feast per month — done well.',
                  'Use mealtimes: a candle + saint story transforms dinner.',
                  'Let older kids lead — they learn by teaching.',
                  'Follow the colors: a colored cloth on a shelf is enough.',
                  'The calendar is an invitation, not a to-do list.',
                ].map((tip, i) => `
                  <div style="display:flex; gap:.6rem; align-items:flex-start; margin-bottom:.65rem">
                    <span style="color:var(--season-primary); flex-shrink:0; font-size:1rem">✦</span>
                    <p style="margin:0; font-size:.85rem; color:var(--ink-soft); line-height:1.5">${tip}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </aside>

          <!-- Main Content -->
          <div class="parents-content" id="parents-main-content">
            <h2 style="margin-bottom:.5rem">Family Activities by Time Available</h2>
            <p style="color:var(--ink-muted); margin-bottom:2rem">We know family life is beautifully busy. Here are liturgical activities sorted by how much time you realistically have.</p>

            <div class="time-tabs" id="time-tabs" role="tablist">
              <button class="time-tab${activeTimeTab==='5min' ? ' active' : ''}" role="tab" onclick="setTimeTab('5min')" id="tab-5min">⚡ 5 Minutes</button>
              <button class="time-tab${activeTimeTab==='30min' ? ' active' : ''}" role="tab" onclick="setTimeTab('30min')" id="tab-30min">⏰ 30 Minutes</button>
            </div>

            <div id="time-content">
              ${renderTimeContent(activeTimeTab)}
            </div>

            <!-- Season explainer -->
            <div style="margin-top:2.5rem; padding:1.75rem; background:var(--parchment); border-radius:var(--r-xl); border:1px solid var(--border-soft)" id="season-explainer">
              <h3 style="margin-bottom:1rem; font-size:1.15rem">🗓️ Understanding the Liturgical Seasons</h3>
              <div style="display:grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap:1rem">
                ${Object.entries(LITURGICAL_DATA.seasons).filter(([k]) => !['gaudete','laetare'].includes(k)).map(([k, s]) => `
                  <div style="background:${s.bg}; border-radius:var(--r-lg); padding:1rem; border:1px solid ${s.color}22">
                    <div style="font-size:1.5rem; margin-bottom:.4rem" aria-hidden="true">${s.emoji}</div>
                    <div style="font-weight:600; font-size:.9rem; color:${s.color}; margin-bottom:.3rem">${s.name}</div>
                    <div style="font-size:.75rem; color:var(--ink-muted); margin-bottom:.4rem">Color: ${s.liturgicalColor}</div>
                    <p style="font-size:.82rem; color:var(--ink-soft); margin:0; line-height:1.55">${s.desc}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  addPageEnter();
}

const FIVE_MIN_ACTIVITIES = [
  { icon: '🙏', title: 'Grace Before Meals',     desc: 'Teach a seasonal grace prayer — the one for Advent differs from Easter!' },
  { icon: '✝️', title: 'Sign of the Cross',      desc: 'Begin and end each day with a slow, reverent Sign of the Cross together.' },
  { icon: '📖', title: 'One-Verse Scripture',    desc: 'Read one Bible verse at breakfast. Just one. Then ask: "What does that mean?"' },
  { icon: '📿', title: 'One Decade of Rosary',   desc: 'Just one decade (10 Hail Marys) as a family — it takes under 3 minutes!' },
  { icon: '😇', title: 'Guardian Angel Prayer',  desc: 'Pray the Guardian Angel prayer together each morning. Then name your angel.' },
  { icon: '💡', title: 'Light a Candle',         desc: 'Light a candle and say a brief prayer intention for someone in need today.' },
  { icon: '📅', title: 'Saint of the Day',       desc: 'Look up today\'s saint and share one interesting fact at dinner.' },
  { icon: '🌿', title: 'Five-Minute Fast',       desc: 'During Lent, fast from one small pleasure this morning as an offering.' },
];

const THIRTY_MIN_ACTIVITIES = [
  { icon: '📚', title: 'Saint Story Time',        desc: 'Read a chapter from a saint\'s biography together. Great for bedtime!' },
  { icon: '🎨', title: 'Liturgical Craft',        desc: 'Pick an activity from the Activities page and sit down together. It counts!' },
  { icon: '🍳', title: 'Feast Day Recipe',         desc: 'Cook a recipe tied to an upcoming feast. Kitchen catechesis is real catechesis!' },
  { icon: '🌿', title: 'Nature Walk Rosary',      desc: 'Walk the neighborhood while praying one full Rosary. Fresh air + prayer = joy.' },
  { icon: '🎵', title: 'Hymn Learning',           desc: 'Learn one liturgical hymn per season. Print the lyrics from our Printables page.' },
  { icon: '📜', title: 'Memorize a Prayer',       desc: 'Choose one prayer to memorize this month: Morning Offering, Anima Christi, etc.' },
  { icon: '🖼️', title: 'Sacred Art Reflection',  desc: 'Find a painting of the current season or feast. Look at it silently for 3 minutes, then discuss.' },
  { icon: '✉️', title: 'Write to a Saint',        desc: 'Each child writes or draws a letter to their patron saint. A beautiful, imaginative prayer!' },
];

window.setTimeTab = function(tab) {
  activeTimeTab = tab;
  document.querySelectorAll('.time-tab').forEach(b => {
    b.classList.toggle('active', b.id === `tab-${tab}`);
    b.setAttribute('aria-selected', b.id === `tab-${tab}` ? 'true' : 'false');
  });
  document.getElementById('time-content').innerHTML = renderTimeContent(tab);
};

function renderTimeContent(tab) {
  const list = tab === '5min' ? FIVE_MIN_ACTIVITIES : THIRTY_MIN_ACTIVITIES;
  return `
    <div class="activity-list" id="time-activity-list">
      ${list.map((item, i) => `
        <div class="activity-list-item" id="time-item-${i}">
          <div class="activity-list-icon" aria-hidden="true">${item.icon}</div>
          <div class="activity-list-text">
            <h4>${item.title}</h4>
            <p>${item.desc}</p>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

window.openSeasonGuide = function(season) {
  const s        = LITURGICAL_DATA.seasons[season];
  const acts     = LITURGICAL_DATA.activities.filter(a => a.season === season);
  const tips     = getSeasonTips(season);

  openModal(`
    <div style="text-align:center; padding:1rem 0 1.5rem; border-bottom:1px solid var(--border-soft); margin-bottom:1.5rem">
      <div style="font-size:4rem; margin-bottom:.75rem" aria-hidden="true">${s.emoji}</div>
      <h2 id="modal-title" style="font-size:1.5rem; margin:.5rem 0">${s.name} Family Guide</h2>
      <p style="font-size:.9rem; color:var(--ink-muted); margin:0; font-style:italic">${s.desc}</p>
    </div>

    <div class="detail-section">
      <h4>Season at a Glance</h4>
      <p>During <strong>${s.name}</strong>, the liturgical color is <strong>${s.liturgicalColor}</strong>. ${s.desc}</p>
    </div>

    ${acts.length > 0 ? `
      <div class="detail-section">
        <h4>Activities for ${s.name}</h4>
        <div style="display:flex; flex-direction:column; gap:.6rem; margin-top:.75rem">
          ${acts.map(a => `
            <div style="display:flex; align-items:center; gap:.75rem; padding:.65rem; background:var(--cream); border-radius:var(--r-md); cursor:pointer; transition:var(--t)"
                 onclick="closeModal(); setTimeout(()=>openActivityModal('${a.id}'),150)"
                 role="button" tabindex="0">
              <span style="font-size:1.5rem" aria-hidden="true">${a.emoji}</span>
              <div>
                <div style="font-weight:600; font-size:.9rem; color:var(--ink)">${a.title}</div>
                <div style="font-size:.78rem; color:var(--ink-muted)">${a.type} · ${a.ageRange} · ${a.duration}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    ` : ''}

    <div class="detail-section">
      <h4>How to Live ${s.name} at Home</h4>
      <ul>${tips.map(tip => `<li>${tip}</li>`).join('')}</ul>
    </div>
  `);
};

function getSeasonTips(season) {
  const tips = {
    advent: [
      'Set up an Advent Wreath and light it at every family dinner, saying the weekly blessing.',
      'Put up a Jesse Tree and hang one ornament each day from December 1st.',
      'Leave shoes out on December 5th eve for St. Nicholas Day.',
      'Pray the O Antiphons together each evening from December 17–23.',
      'Keep Nativity figures wrapped in cloth until Christmas Eve — unwrap one by one.',
    ],
    christmas: [
      'Celebrate all 12 Days of Christmas from December 25 through January 6 (Epiphany).',
      'On Epiphany, write "20+C+M+B+26" in chalk above your front door (House Blessing tradition).',
      'Keep the Christmas tree lit through Candlemas (February 2nd).',
      'On the Feast of the Holy Family, do a special prayer blessing for your own family.',
    ],
    lent: [
      'Agree as a family on one thing to give up and one thing to take on for Lent.',
      'Walk the Stations of the Cross together every Friday of Lent.',
      'Use the Crown of Thorns jar for secret acts of love and sacrifice.',
      'Attend Palm Sunday and display blessed palms in your home (cross shape behind the crucifix!).',
      'Keep Holy Saturday quiet — no screens — as a joyful sacred preparation for Easter.',
    ],
    easter: [
      'Shout "Alleluia!" at every meal throughout the whole 50-day Easter season!',
      'Pray the Regina Caeli instead of the Angelus during Eastertide.',
      'Open the Resurrection Eggs together on Easter morning to re-tell the story.',
      'On Pentecost, make a red dessert and pray Veni Sancte Spiritus as a family.',
    ],
    pentecost: [
      'Wear red to Mass on Pentecost Sunday (the birthday of the Church!).',
      'Make the Pentecost Flame Windsock and hang it outside your home.',
      'Learn the 7 Gifts of the Holy Spirit as a family — wisdom, understanding, counsel, fortitude, knowledge, piety, fear of the Lord.',
      'Bake a red birthday cake for the Church. Put candles on it. Sing happy birthday!',
    ],
    ordinary: [
      'Celebrate the feast days of your family\'s patron saints — even a special meal counts!',
      'Start a creation nature journal and connect what you find to its Creator.',
      'Learn one Catholic prayer per month by heart throughout Ordinary Time.',
      'Read saints\' biographies at dinner or bedtime — one chapter at a time.',
      'Designate a "feast day shelf" in your home and decorate it with each season\'s color.',
    ],
  };
  return tips[season] || tips.ordinary;
}

/* ── PRINTABLES PAGE ── */
function renderPrintables() {
  document.getElementById('app').innerHTML = `
    <div class="section" id="printables-page">
      <div class="container">
        <div class="section-header">
          <div class="section-label">🖨️ Free Printables</div>
          <h1 style="font-size:clamp(1.8rem,4vw,2.5rem)">Printable Resources</h1>
          <p>Free, beautifully designed resources for your Catholic family — ready to print and use today</p>
        </div>

        <div style="background:var(--season-bg); border:1px solid color-mix(in srgb, var(--season-primary) 20%, transparent); border-radius:var(--r-xl); padding:1.25rem 1.75rem; margin-bottom:2.5rem; display:flex; align-items:center; gap:1rem; flex-wrap:wrap" id="print-info-banner">
          <span style="font-size:1.5rem" aria-hidden="true">💡</span>
          <div>
            <strong style="color:var(--ink); font-size:.95rem">How to use printables:</strong>
            <p style="margin:0; font-size:.85rem; color:var(--ink-muted)">Click any card to preview it. Then use <strong>Ctrl+P</strong> (Windows) or <strong>Cmd+P</strong> (Mac) to print. Select "Print Background Graphics" for full color. Cardstock paper is recommended for cards.</p>
          </div>
        </div>

        <!-- Filter by season -->
        <div class="activity-filters" style="justify-content:center; margin-bottom:2rem" role="group" aria-label="Filter printables by season">
          ${[
            { val:'all',       label:'📋 All' },
            { val:'advent',    label:'🕯️ Advent' },
            { val:'lent',      label:'✝️ Lent' },
            { val:'easter',    label:'🐣 Easter' },
            { val:'ordinary',  label:'🌿 Ordinary Time' },
          ].map(f => `
            <button class="filter-btn" id="pf-${f.val}" onclick="filterPrintables('${f.val}')">${f.label}</button>
          `).join('')}
        </div>
        <div id="pf-all" style="display:none"></div>

        <div class="printable-grid" id="printables-grid">
          ${LITURGICAL_DATA.printables.map(p => renderPrintableCard(p)).join('')}
        </div>
      </div>
    </div>
  `;

  // Mark "all" as active
  document.getElementById('pf-all').parentElement.querySelector('#pf-all')?.classList.add('active');
  document.querySelector('#pf-all')?.classList.add('active');
  document.querySelector('[id="pf-all"]')?.classList.add('active');

  // Set first filter btn active
  const firstFilter = document.querySelector('[id^="pf-"]');
  if (firstFilter) firstFilter.classList.add('active');

  document.querySelectorAll('.printable-card').forEach(card => {
    card.addEventListener('click', () => openPrintableModal(card.dataset.printableId));
  });

  addPageEnter();
}

window.filterPrintables = function(val) {
  document.querySelectorAll('[id^="pf-"]').forEach(b => b.classList.remove('active'));
  document.getElementById(`pf-${val}`)?.classList.add('active');

  let list = LITURGICAL_DATA.printables;
  if (val !== 'all') list = list.filter(p => p.season === val);
  document.getElementById('printables-grid').innerHTML = list.map(p => renderPrintableCard(p)).join('');
  document.querySelectorAll('.printable-card').forEach(card => {
    card.addEventListener('click', () => openPrintableModal(card.dataset.printableId));
  });
};

function renderPrintableCard(p) {
  const s = LITURGICAL_DATA.seasons[p.season];
  return `
    <div class="printable-card" data-printable-id="${p.id}" id="print-card-${p.id}" role="article" tabindex="0">
      <div class="printable-preview" style="background:${p.color}18">
        <span style="font-size:3.5rem" aria-hidden="true">${p.emoji}</span>
      </div>
      <div class="printable-info">
        <div class="card-tag">${s?.emoji || ''} ${s?.name || p.season}</div>
        <div class="printable-title">${p.title}</div>
        <p class="printable-desc">${p.desc}</p>
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:.5rem">
          <span style="font-size:.78rem; color:var(--ink-muted)">📄 ${p.pages} page${p.pages > 1 ? 's' : ''}</span>
          <button class="btn btn-primary btn-sm" id="print-btn-${p.id}">Preview & Print</button>
        </div>
      </div>
    </div>
  `;
}

window.openPrintableModal = function(id) {
  const p = LITURGICAL_DATA.printables.find(x => x.id === id);
  if (!p) return;
  const s = LITURGICAL_DATA.seasons[p.season];

  openModal(`
    <div style="text-align:center; padding:1rem 0 1.5rem; border-bottom:1px solid var(--border-soft); margin-bottom:1.5rem">
      <div style="font-size:4rem; margin-bottom:.75rem" aria-hidden="true">${p.emoji}</div>
      <span class="badge badge-${p.season}" style="display:inline-block; margin-bottom:.75rem">${s?.emoji} ${s?.name}</span>
      <h2 id="modal-title" style="font-size:1.3rem; margin:.5rem 0; line-height:1.25">${p.title}</h2>
      <p style="font-size:.85rem; color:var(--ink-muted); margin:.25rem 0">📄 ${p.pages} page${p.pages > 1 ? 's' : ''} &nbsp;·&nbsp; Free printable</p>
    </div>

    <div class="detail-section">
      <h4>About This Printable</h4>
      <p>${p.desc}</p>
    </div>

    <div style="background:var(--parchment); border-radius:var(--r-lg); padding:1.75rem; text-align:center; margin-bottom:1.25rem" id="print-preview-area">
      <div style="font-size:5rem; margin-bottom:1rem" aria-hidden="true">${p.emoji}</div>
      <p style="font-size:.85rem; color:var(--ink-muted); margin-bottom:1.5rem">Ready to print! Click the button below to open your browser's print dialog.</p>
      <button onclick="window.print()" class="btn btn-primary btn-lg" id="modal-print-now-btn">🖨️ Print Now</button>
    </div>

    ${p.tips ? `
      <div class="detail-section">
        <h4>Printing Tips</h4>
        <ul>
          ${p.tips.map(tip => `<li>${tip}</li>`).join('')}
          <li>Enable "Background Graphics" in your print dialog for full color.</li>
          <li>Try cardstock paper (65 lb or heavier) for prayer cards and placemats.</li>
        </ul>
      </div>
    ` : ''}
  `);
};

/* ══════════════════════════════════════════════════════════════
   5. MODAL HELPERS
══════════════════════════════════════════════════════════════ */

function openModal(html) {
  const backdrop = document.getElementById('modal-backdrop');
  const content  = document.getElementById('modal-content');
  content.innerHTML = html;
  backdrop.classList.add('open');
  backdrop.removeAttribute('aria-hidden');
  document.body.style.overflow = 'hidden';

  // Focus first focusable element
  requestAnimationFrame(() => {
    const first = backdrop.querySelector('button, [href], input, [tabindex]:not([tabindex="-1"])');
    if (first && first.id !== 'modal-close') first.focus();
  });
}

window.closeModal = function() {
  const backdrop = document.getElementById('modal-backdrop');
  backdrop.classList.remove('open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
};

/* ══════════════════════════════════════════════════════════════
   6. SEARCH SYSTEM
══════════════════════════════════════════════════════════════ */

function buildSearchIndex() {
  const idx = [];
  LITURGICAL_DATA.activities.forEach(a => {
    idx.push({ type:'Activity', name:a.title, emoji:a.emoji, season:a.season,
      action: () => { window.location.hash = '#activities'; setTimeout(() => openActivityModal(a.id), 350); }
    });
  });
  LITURGICAL_DATA.feasts.forEach(f => {
    idx.push({ type:'Feast Day', name:f.name, emoji:f.emoji, season:f.season,
      action: () => openFeastModal(f.date)
    });
  });
  LITURGICAL_DATA.saintOfMonth.forEach(s => {
    idx.push({ type:'Saint', name:s.name, emoji:s.emoji, season:'ordinary',
      action: () => { window.location.hash = '#saints'; setTimeout(() => switchSaint(s.month), 350); }
    });
  });
  LITURGICAL_DATA.printables.forEach(p => {
    idx.push({ type:'Printable', name:p.title, emoji:p.emoji, season:p.season,
      action: () => { window.location.hash = '#printables'; setTimeout(() => openPrintableModal(p.id), 350); }
    });
  });
  return idx;
}

let searchIndex = [];

function initSearch() {
  searchIndex = buildSearchIndex();

  const toggle  = document.getElementById('search-toggle');
  const box     = document.getElementById('search-box');
  const input   = document.getElementById('search-input');
  const results = document.getElementById('search-results');

  toggle.addEventListener('click', () => {
    const open = box.hidden;
    box.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (open) input.focus();
  });

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { results.innerHTML = ''; return; }
    const matches = searchIndex.filter(item =>
      item.name.toLowerCase().includes(q)
    ).slice(0, 8);

    if (!matches.length) {
      results.innerHTML = `<div class="search-no-results">No results for "<em>${escapeHtml(input.value)}</em>"</div>`;
      return;
    }
    results.innerHTML = matches.map((m, i) => `
      <div class="search-result-item" tabindex="0" id="sres-${i}" role="option">
        <span class="search-result-emoji" aria-hidden="true">${m.emoji}</span>
        <div>
          <div class="search-result-name">${m.name}</div>
          <div class="search-result-type">${m.type} · ${LITURGICAL_DATA.seasons[m.season]?.name || m.season}</div>
        </div>
      </div>
    `).join('');

    matches.forEach((m, i) => {
      const el = document.getElementById(`sres-${i}`);
      const activate = () => {
        m.action();
        box.hidden = true;
        input.value = '';
        results.innerHTML = '';
        toggle.setAttribute('aria-expanded', 'false');
      };
      el.addEventListener('click', activate);
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); } });
    });
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'Escape') { box.hidden = true; toggle.setAttribute('aria-expanded', 'false'); }
  });

  document.addEventListener('click', e => {
    if (!document.getElementById('search-wrap')?.contains(e.target)) {
      box.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}

/* ══════════════════════════════════════════════════════════════
   7. MOBILE NAV
══════════════════════════════════════════════════════════════ */

function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const nav       = document.getElementById('mobile-nav');
  const overlay   = document.getElementById('mobile-overlay');
  const closeBtn  = document.getElementById('mobile-nav-close');

  function toggleMenu(open) {
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
    nav.setAttribute('aria-hidden', String(!open));
    overlay.classList.toggle('visible', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) closeBtn.focus();
  }

  hamburger.addEventListener('click', () => toggleMenu(!hamburger.classList.contains('open')));
  overlay.addEventListener('click',   () => toggleMenu(false));
  closeBtn.addEventListener('click',  () => toggleMenu(false));
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) toggleMenu(false);
  });
}

/* ══════════════════════════════════════════════════════════════
   8. SCROLL-TO-TOP & HEADER SCROLL
══════════════════════════════════════════════════════════════ */

function initScrollTop() {
  const btn = document.createElement('button');
  btn.className = 'scroll-top';
  btn.id = 'scroll-top-btn';
  btn.innerHTML = '↑';
  btn.setAttribute('aria-label', 'Scroll to top');
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    btn.classList.toggle('visible', y > 400);
    document.getElementById('site-header')?.classList.toggle('scrolled', y > 10);
  }, { passive: true });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ══════════════════════════════════════════════════════════════
   9. UTILITIES
══════════════════════════════════════════════════════════════ */

function addPageEnter() {
  const app = document.getElementById('app');
  if (!app) return;
  app.classList.add('page-enter');
  requestAnimationFrame(() => requestAnimationFrame(() => app.classList.remove('page-enter')));
}

/* ══════════════════════════════════════════════════════════════
   10. INITIALISATION
══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  // Apply today's season immediately
  const info = getCurrentLiturgicalInfo();
  document.body.dataset.season = info.season;
  updateLogoColor(info);

  // Init subsystems
  initSearch();
  initMobileNav();
  initScrollTop();

  // Modal close handlers
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-backdrop').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // Router
  window.addEventListener('hashchange', router);
  router();
});
