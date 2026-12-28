/* The categories: their names, one line about each, and their icons */
// In the order the home screen shows them. The icon is the inside of a 24 × 24 line drawing.
const CATS = [
  {
    id: 'everyday',
    name: 'Everyday Prayers',
    about: 'The prayers every Catholic learns first',
    icon: '<path d="M12 3v18M7 8.5h10"/>',
  },
  {
    id: 'day',
    name: 'Morning & Night',
    about: 'To begin, carry and end the day',
    icon: '<path d="M5 17a7 7 0 0 1 14 0M2 20.5h20M12 3.5v3M4.2 8.2l2 2M19.8 8.2l-2 2"/>',
  },
  {
    id: 'mary',
    name: 'Our Lady',
    about: 'Antiphons, hymns and prayers to the Mother of God',
    icon: '<path d="M4 18V6.5l4.5 5L12 5l3.5 6.5 4.5-5V18zM4 21.5h16"/>',
  },
  {
    id: 'jesus',
    name: 'Jesus & the Sacred Heart',
    about: 'His Heart, His Passion, His Name, His mercy',
    icon: '<path d="M12 21.5C5.5 17 3.5 14 3.5 11.2A4.3 4.3 0 0 1 12 10a4.3 4.3 0 0 1 8.5 1.2c0 2.8-2 5.8-8.5 10.3zM12 7V2M10 3.7h4"/>',
  },
  {
    id: 'spirit',
    name: 'The Holy Spirit',
    about: 'Come, Holy Spirit',
    icon: '<path d="M12 21.5c-4 0-6.5-2.7-6.5-6.2C5.5 11 10 9 10.5 2.5c4 2 8 7.3 8 12.3 0 4-2.5 6.7-6.5 6.7zM12 21.5c-1.8 0-2.8-1.3-2.8-3 0-2 2-2.7 2.5-5 1.7 1.2 3.1 3 3.1 5 0 1.7-1 3-2.8 3z"/>',
  },
  {
    id: 'mass',
    name: 'Mass & the Eucharist',
    about: 'Before and after Communion, and in adoration',
    icon: '<circle cx="12" cy="5.5" r="3.3"/><path d="M6 11.5h12c0 3.6-2.5 5.7-6 5.7s-6-2.1-6-5.7zM12 17.2v3.3M8 21.5h8"/>',
  },
  {
    id: 'confession',
    name: 'Confession & Penance',
    about: 'Sorrow for sin, and starting again',
    icon: '<circle cx="8" cy="8" r="4.5"/><path d="m11.3 11.3 9.2 9.2M16 16l2.5-2.5M18.8 18.8l2-2"/>',
  },
  {
    id: 'rosary',
    name: 'Rosary & Chaplets',
    about: 'How to pray them, step by step',
    icon: '<circle cx="9.5" cy="9.5" r="6.5" stroke-dasharray="0.1 3.98" stroke-width="3"/><path d="M15.7 14.7h.01" stroke-width="3"/><path d="M19.3 15.2v7.3M17 17.5h4.6"/>',
  },
  {
    id: 'saints',
    name: 'Saints & Angels',
    about: 'Prayers to the saints, and prayers they wrote',
    icon: '<ellipse cx="12" cy="4" rx="5" ry="1.7"/><circle cx="12" cy="10.5" r="3.2"/><path d="M5 21.5c0-4 3-6 7-6s7 2 7 6"/>',
  },
  {
    id: 'home',
    name: 'Marriage, Family & Home',
    about: 'Husbands, wives, children, parents, the house',
    icon: '<path d="M3 11.5 12 4l9 7.5M5.5 9.8v11h13v-11M12 11.5v6M9.8 13.5h4.4"/>',
  },
  {
    id: 'needs',
    name: 'In Time of Need',
    about: 'Work, study, travel, sickness, worry, country',
    icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.7"/><path d="m5.7 5.7 3.7 3.7M18.3 5.7l-3.7 3.7M5.7 18.3l3.7-3.7M18.3 18.3l-3.7-3.7"/>',
  },
  {
    id: 'protection',
    name: 'Protection & Deliverance',
    about: 'Against evil, and for God’s safe keeping',
    icon: '<path d="M12 2.5 4.5 5.5v6c0 5 3.2 8.3 7.5 10 4.3-1.7 7.5-5 7.5-10v-6zM12 7v9M8.8 10h6.4"/>',
  },
  {
    id: 'dead',
    name: 'The Dying & the Dead',
    about: 'For a holy death, and for the souls in purgatory',
    icon: '<path d="M8.5 11h7v10.5h-7zM12 11V8.5M12 8.5c-1.7 0-2.5-1-2.5-2.3C9.5 4.7 11 4 12 1.8c1 2.2 2.5 2.9 2.5 4.4 0 1.3-.8 2.3-2.5 2.3z"/>',
  },
  {
    id: 'litanies',
    name: 'Litanies',
    about: 'Call and response, alone or together',
    icon: '<path d="M4 5h9M4 10h9M4 15h9M4 20h9M17 5h3M17 10h3M17 15h3M17 20h3"/>',
  },
  {
    id: 'psalms',
    name: 'Psalms & Canticles',
    about: 'The Church’s oldest prayer book',
    icon: '<path d="M12 6C10 4.3 7 3.8 3 4v14.5c4-.2 7 .3 9 2 2-1.7 5-2.2 9-2V4c-4-.2-7 .3-9 2zM12 6v14.5"/>',
  },
  {
    id: 'mine',
    name: 'My Prayers',
    about: 'Prayers you add yourself',
    icon: '<path d="m4 20 1-4.5L16.5 4a2 2 0 0 1 3 0l.5.5a2 2 0 0 1 0 3L8.5 19zM14.5 6l3.5 3.5"/>',
  },
];
