// Shared facts used across pages. Edit here to update every page.

export const book = {
  title: 'ReactJS Foundations',
  subtitle: 'Building User Interfaces with ReactJS: An Approachable Guide',
  fullTitle:
    'Beginning ReactJS Foundations: Building User Interfaces with ReactJS, An Approachable Guide',
  author: 'Chris Minnick',
  publisher: 'Wiley',
  isbn: '978-1-119-68554-8',
  cover: '/images/cover.jpg',
  coverWebp: '/images/cover.webp',
  amazon: 'https://www.amazon.com/dp/1119685540?tag=chrismincom-20',
  reviews:
    'https://www.amazon.com/React-Foundations-Building-Interfaces-ReactJS/product-reviews/1119685540',
  googleBooks:
    'https://www.google.com/books/edition/Beginning_ReactJS_Foundations_Building_U/J89cEAAAQBAJ?hl=en&gbpv=0',
  github: 'https://github.com/chrisminnick/react-js-foundations',
  codesandbox: 'https://codesandbox.io/s/react-js-foundations-9mbn3',
};

export const retailers = [
  { name: 'Amazon', url: book.amazon },
  {
    name: 'Wiley',
    url: 'https://www.wiley.com/en-us/React+JS+Foundations+Building+User+Interfaces+with+ReactJS%3A+An+Approachable+Guide-p-9781119685548',
  },
  {
    name: 'Barnes & Noble',
    url: 'https://www.barnesandnoble.com/w/react-js-foundations-building-user-interfaces-with-reactjs-chris-minnick/1140168465?ean=9781119685548',
  },
  {
    name: "Powell's Books",
    url: 'https://www.powells.com/book/react-js-foundations-building-user-interfaces-with-reactjs-9781119685548',
  },
  { name: 'Books-A-Million', url: 'https://www.booksamillion.com/product/9781119685548' },
];

export const reviews = [
  // Quoted exactly as written by Amazon reviewers.
  "It's not only the best book on React, it's probably one of the best tech books I've ever cracked open. It's reads really well and is formatted really nicely.",
  'Best ReactJS book I have come across. Simply the best. This book is well structured and detailed for absolute beginner to a professional. I am impressed to be honest',
  'It is rare to find it hard to put down a programming book but it is the case for me with this one. It should be the textbook for any React course and for anyone learning react.',
  'This is a wonderfully researched, impeccably written book meticulously covering the all the key, core concepts involved in developing application with React.',
  'The details inside are perfectly explained, organized in perfect order, and explained completely.',
];

export const chapters = [
  'Hello, World!',
  'The Foundation of React',
  'JSX',
  'All About Components',
  'React DevTools',
  'React Data Flow',
  'Events',
  'Forms',
  'Refs',
  'Styling React',
  'Introducing Hooks',
  'Routing',
  'Error Boundaries',
  'Deploying React',
  'Initialize a React Project from Scratch',
  'Fetching and Caching Data',
  'Context API',
  'React Portals',
  'Accessibility in React',
  'Going Further',
];

export const social = {
  linkedin: 'https://www.linkedin.com/in/chrisminnick/',
  github: 'https://github.com/chrisminnick',
  website: 'https://chrisminnick.com',
  watzthis: 'https://www.watzthis.com',
};

// JavaScript All-in-One For Dummies, shown on /javascript/.
// To announce a new edition, fill in `newEdition` (for example
// { title: '2nd edition', when: 'coming in 2027', note: 'Sign up to hear when it ships.' })
// and a banner appears at the top of the page and on the home page card.
export const jsAio = {
  title: 'JavaScript All-in-One For Dummies',
  author: 'Chris Minnick',
  publisher: 'Wiley',
  isbn: '978-1-119-90683-4',
  pages: 816,
  amazon: 'https://www.amazon.com/dp/1119906830?tag=chrismincom-20',
  dummies: 'https://www.dummies.com/book/javascript-all-in-one-for-dummies-298232',
  booksAMillion: 'https://www.booksamillion.com/p/JavaScript-All-One-Dummies/Chris-Minnick/9781119906834',
  newEdition: null,
  books: [
    {
      name: 'JavaScript Fundamentals',
      summary: 'Data, operators, flow control, arrays, objects, functions, classes, events, async code, and modules.',
    },
    { name: 'Meet Your Web Browser', summary: 'What a browser does and how to program it.' },
    {
      name: 'React',
      summary: 'Getting started, JSX, components, and working with data and events.',
      react: true,
    },
    { name: 'Vue', summary: 'Components, templates, data and reactivity, and events.' },
    { name: 'Svelte', summary: 'Components, templates, directives, lifecycle, and reactivity.' },
    { name: 'Sharpening Your Tools', summary: 'Building from scratch, optimizing and bundling, and testing.' },
    {
      name: 'Node.js',
      summary: 'Streams, buffers, the file system, networking, databases, Express, and authentication.',
    },
  ],
};
