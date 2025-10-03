// Make related books clickable and redirect to the correct book.html page
document.addEventListener('DOMContentLoaded', function() {
  var relatedCards = document.querySelectorAll('.related-card');
  relatedCards.forEach(function(card) {
    card.style.cursor = 'pointer';
    card.addEventListener('click', function() {
      var title = card.querySelector('.related-title')?.textContent?.trim() || 'unknown';
      var author = card.querySelector('.related-author')?.textContent?.trim() || 'unknown';
      var bookId = encodeURIComponent(title.replace(/\s+/g, '_') + '-' + author.replace(/\s+/g, '_'));
      window.location.href = 'book.html?book=' + bookId;
    });
  });
});
// Book data (add more books as needed)
const books = [
  // Format for id: Title_With_Underscores-Author_With_Underscores
  // Example: The_Great_Gatsby-F_Scott_Fitzgerald
  // Ensure each id is unique
  // --- POPULAR SERIES & CATEGORY: DRAMA ---
  {
    id: 'Bilionaires_Secret-Dreamer_Jeonfics',
    title: 'Bilionaires Secret',
    author: 'Dreamer Jeonfics',
    image: 'images/drama1.jpg',
    rating: '8.2',
    genre: 'Drama',
    state: 'Unknown',
    pages: '410',
    year: '2021',
    language: 'English',
    about: `In a world where wealth and power dictate the rules, one family’s secrets threaten to unravel the very fabric of their legacy. 'Bilionaires Secret' follows the journey of a young heir as he uncovers hidden truths, forbidden love, and the sacrifices made to protect a dynasty. With every revelation, the stakes grow higher, and the line between loyalty and betrayal blurs. This gripping drama explores the cost of ambition and the lengths people will go to keep their secrets buried.`
  },
  {
    id: 'Scandal_Of_The_Night-Piscat',
    title: 'Scandal Of The Night',
    author: 'Piscat',
    image: 'images/drama2.jpg',
    rating: '8.0',
    genre: 'Drama',
    state: 'Unknown',
    pages: '390',
    year: '2017',
    language: 'English',
    about: `A scandal rocks a quiet town when a secret affair is exposed, setting off a chain of events that will change lives forever. 'Scandal Of The Night' is a tale of passion, betrayal, and the search for redemption in the face of public scrutiny.`
  },
  {
    id: 'Crown_of_Midnight-Sarah_J_Maas',
    title: 'Crown of Midnight',
    author: 'Sarah J. Maas',
    image: 'images/drama3.jpg',
    rating: '8.6',
    genre: 'Drama',
    state: 'Unknown',
    pages: '420',
    year: '2013',
    language: 'English',
    about: `Celaena Sardothien, the kingdom’s most feared assassin, returns in this breathtaking sequel. As she navigates the deadly intrigues of the royal court, she must choose between loyalty and justice, love and duty. 'Crown of Midnight' is a story of power, sacrifice, and the fight for freedom.`
  },
  {
    id: 'The_Thirteenth_Hour-Quinn_Sosna_Spear',
    title: 'The Thirteenth Hour',
    author: 'Quinn Sosna-Spear',
    image: 'images/drama4.jpg',
    rating: '8.3',
    genre: 'Drama',
    state: 'Unknown',
    pages: '400',
    year: '2019',
    language: 'English',
    about: `When the clock strikes thirteen, the world changes for a young protagonist who must unravel the mystery behind the lost hour. This haunting drama explores time, memory, and the power of second chances.`
  },
  {
    id: 'Bitter_Medecine-Mia_Tsai',
    title: 'Bitter Medecine',
    author: 'Mia Tsai',
    image: 'images/drama5.jpg',
    rating: '8.1',
    genre: 'Drama',
    state: 'Unknown',
    pages: '415',
    year: '2023',
    language: 'English',
    about: `A powerful story of healing, forgiveness, and the bitter pills we must swallow to move forward. 'Bitter Medecine' follows a healer who must confront her own past to save those she loves most.`
  },
  {
    id: 'Angel_of_Death-JT_Turner',
    title: 'Angel of Death',
    author: 'J.T. Turner',
    image: 'images/drama6.jpg',
    rating: '7.8',
    genre: 'Drama',
    state: 'Unknown',
    pages: '405',
    year: '2015',
    language: 'English',
    about: `A mysterious figure known as the Angel of Death haunts a city plagued by crime. As the body count rises, a determined detective races to uncover the truth behind the legend and stop the killings before it’s too late.`
  },
  {
    id: 'The_Shattered_Vows-Lilly_Adellea',
    title: 'The Shattered Vows',
    author: 'Lilly Adellea',
    image: 'images/drama7.jpg',
    rating: '7.9',
    genre: 'Drama',
    state: 'Unknown',
    pages: '395',
    year: '2016',
    language: 'English',
    about: `A heart-wrenching tale of love, loss, and the promises we break. 'The Shattered Vows' explores the aftermath of a broken marriage and the journey to forgiveness.`
  },
  {
    id: 'Shadow_Girl-Liana_Liu',
    title: 'Shadow Girl',
    author: 'Liana Liu',
    image: 'images/drama8.jpg',
    rating: '8.0',
    genre: 'Drama',
    state: 'Unknown',
    pages: '400',
    year: '2017',
    language: 'English',
    about: `A young girl with a mysterious past must confront the shadows that haunt her. 'Shadow Girl' is a moving story about identity, resilience, and the search for belonging.`
  },
  // --- CATEGORY: FANTASY ---
  {
    id: 'Peter_Pan_in_Wonderland-Jeni_Conrad',
    title: 'Peter Pan in Wonderland',
    author: 'Jeni Conrad',
    image: 'images/fantasy1.jpg',
    rating: '8.5',
    genre: 'Fantasy',
    state: 'Unknown',
    pages: '390',
    year: '2018',
    language: 'English',
    about: `Peter Pan finds himself lost in Wonderland, where the rules of Neverland no longer apply. Teaming up with Alice, he must navigate a world of talking flowers, mad tea parties, and a Queen with a heart of stone. Together, they embark on a quest to restore balance to both their worlds, discovering the true meaning of courage, friendship, and imagination.`
  },
  {
    id: 'Lost_in_the_Never_Woods-Aiden_Thomas',
    title: 'Lost in the Never Woods',
    author: 'Aiden Thomas',
    image: 'images/fantasy2.jpg',
    rating: '7.6',
    genre: 'Fantasy',
    state: 'Unknown',
    pages: '370',
    year: '2021',
    language: 'English',
    about: 'A modern fantasy retelling inspired by Peter Pan. It follows Wendy, years after her brothers disappeared in the woods. When children start going missing again, Wendy is drawn into a mysterious and dark magical world to uncover the truth.'
  },
  {
    id: 'Sorcery_of_Shadows-Seraphina_Thorne',
    title: 'Sorcery of Shadows',
    author: 'Seraphina Thorne',
    image: 'images/fantasy3.jpg',
    rating: '7.7',
    genre: 'Fantasy',
    state: 'Unknown',
    pages: '380',
    year: '2019',
    language: 'English',
    about: 'Dark magic and adventure. A dark fantasy tale centered on forbidden magic, shadow sorcery, and a protagonist who must confront dangerous powers while battling enemies in a world full of secrets and betrayal.'
  },
  {
    id: 'A_Dragons_Hide-Gerry_Winston',
    title: "A Dragon's Hide",
    author: 'Gerry Winston',
    image: 'images/fantasy4.jpg',
    rating: '7.8',
    genre: 'Fantasy',
    state: 'Unknown',
    pages: '390',
    year: '2017',
    language: 'English',
    about: 'A high fantasy adventure about dragon lore, courage, and survival. It focuses on a protagonist who must face deadly creatures and uncover the mysteries behind a powerful dragon’s hide.'
  },
  {
    id: 'The_lost_Emerald_of_Briarwood-Vona_Stewart',
    title: 'The lost Emerald of Briarwood',
    author: 'Vona Stewart',
    image: 'images/fantasy5.jpg',
    rating: '8.4',
    genre: 'Fantasy',
    state: 'Unknown',
    pages: '385',
    year: '2020',
    language: 'English',
    about: `A legendary emerald is said to grant unimaginable power, but only to those pure of heart. As rival factions race to claim it, a young adventurer must decide what they’re willing to risk for a chance at greatness. Magic, betrayal, and destiny collide in this epic fantasy.`
  },
  {
    id: 'Desent_of_Lighting-AL_Man',
    title: 'Desent of Lighting',
    author: 'A.L. Man',
    image: 'images/fantasy6.jpg',
    rating: '7.5',
    genre: 'Fantasy',
    state: 'Unknown',
    pages: '360',
    year: '2018',
    language: 'English',
    about: 'A fantasy adventure of storms and power. The first book of the Myrad Worlds Series. A lightning-powered hero must master his abilities while confronting ancient evils and unraveling secrets that threaten his world.'
  },
  {
    id: 'Harry_Potter_and_the_Goblet_of_Fire-JK_Rowling',
    title: 'Harry Potter and the Goblet of Fire',
    author: 'J.K. Rowling',
    image: 'images/fantasy7.jpg',
    rating: '9.0',
    genre: 'Fantasy',
    state: 'Unknown',
    pages: '636',
    year: '2000',
    language: 'English',
    about: 'The Triwizard Tournament comes to Hogwarts.Harry competes in the dangerous Triwizard Tournament, uncovering deadly plots that signal the return of Lord Voldemort.'
  },
  {
    id: 'Harry_Potter_and_the_Chamber_of_Secret-JK_Rowling',
    title: 'Harry Potter and the Chamber of Secret',
    author: 'J.K. Rowling',
    image: 'images/fantasy8.jpg',
    rating: '9.0',
    genre: 'Fantasy',
    state: 'Unknown',
    pages: '341',
    year: '1998',
    language: 'English',
    about: 'The second Harry Potter book. Strange events plague Hogwarts as students are mysteriously petrified. Harry must uncover the truth behind the fabled Chamber of Secrets and face a deadly monster within.'
  },
  // --- POPULAR SERIES ---
  {
    id: 'Bilionaires_Secret-Dreamer_Jeonfics',
    title: 'Bilionaires Secret',
    author: 'Dreamer Jeonfics',
    image: 'images/drama1.jpg',
    rating: '8.2',
    genre: 'Drama',
    state: 'Unknown',
    pages: '410',
    year: '1998',
    language: 'English',
    about: `In a world where wealth and power dictate the rules, one family’s secrets threaten to unravel the very fabric of their legacy. 'Bilionaires Secret' follows the journey of a young heir as he uncovers hidden truths, forbidden love, and the sacrifices made to protect a dynasty. With every revelation, the stakes grow higher, and the line between loyalty and betrayal blurs. This gripping drama explores the cost of ambition and the lengths people will go to keep their secrets buried.`
  },
  {
    id: 'Peter_Pan_in_Wonderland-Jeni_Conrad',
    title: 'Peter Pan in Wonderland',
    author: 'Jeni Conrad',
    image: 'images/fantasy1.jpg',
    rating: '8.5',
    genre: 'Fantasy',
    state: 'Unknown',
    pages: '390',
    year: '1998',
    language: 'English',
    about: `Peter Pan finds himself lost in Wonderland, where the rules of Neverland no longer apply. Teaming up with Alice, he must navigate a world of talking flowers, mad tea parties, and a Queen with a heart of stone. Together, they embark on a quest to restore balance to both their worlds, discovering the true meaning of courage, friendship, and imagination.`
  },
  {
    id: 'The_Last_Boyfriend_Rules_for_Reveng-Mattew_Hubberd',
    title: 'The Last Boyfriend Rules for Reveng',
    author: 'Mattew Hubberd',
    image: 'images/comedy4.jpg',
    rating: '7.9',
    genre: 'Comedy',
    state: 'Unknown',
    pages: '320',
    year: '1998',
    language: 'English',
    about: `After a messy breakup, a group of friends creates a hilarious set of rules for getting revenge on ex-boyfriends. But when their antics spiral out of control, they must learn that the best revenge is moving on and finding happiness. Packed with witty banter, laugh-out-loud moments, and heartwarming lessons about love and friendship.`
  },
  {
    id: 'Detective_Stories-Ken_Adams',
    title: 'Detective Stories',
    author: 'Ken Adams',
    image: 'images/action4.jpg',
    rating: '8.0',
    genre: 'Action',
    state: 'Unknown',
    pages: '350',
    year: '1998',
    language: 'English',
    about: `A collection of thrilling detective tales featuring Ken Adams, a sharp-witted investigator with a knack for solving the most puzzling crimes. From high-profile heists to mysterious disappearances, each story is a race against time, filled with twists, turns, and unforgettable characters.`
  },
  {
    id: 'The_Absurd_life_of_Barry_White-Rob_Harris',
    title: 'The Absurd life of Barry White',
    author: 'Rob Harris',
    image: 'images/comedy2.jpg',
    rating: '7.7',
    genre: 'Comedy',
    state: 'Unknown',
    pages: '315',
    year: '1998',
    language: 'English',
    about: `Barry White’s life is anything but ordinary. From bizarre jobs to awkward encounters, Barry’s misadventures will leave you in stitches. This comedic romp explores the chaos of everyday life and the joy of embracing your quirks.`
  },
  {
    id: 'Run_on_Red-Noelle_WIhli',
    title: 'Run on Red',
    author: 'Noelle W.Ihli',
    image: 'images/action3.jpg',
    rating: '8.1',
    genre: 'Action',
    state: 'Unknown',
    pages: '370',
    year: '1998',
    language: 'English',
    about: `A high-octane thriller about a getaway driver who finds herself on the run from both the law and a dangerous criminal syndicate. With every red light, the tension mounts, and survival means trusting the unlikeliest of allies.`
  },
  {
    id: 'The_Thirteenth_Hour-Quinn_Sosna_Spear',
    title: 'The Thirteenth Hour',
    author: 'Quinn Sosna-Spear',
    image: 'images/drama4.jpg',
    rating: '8.3',
    genre: 'Drama',
    state: 'Unknown',
    pages: '400',
    year: '1998',
    language: 'English',
    about: `When the clock strikes thirteen, the world changes for a young protagonist who must unravel the mystery behind the lost hour. This haunting drama explores time, memory, and the power of second chances.`
  },
  // --- CATEGORY: COMEDY ---
  {
    id: 'Becoming_Richard_Pryor-author_name',
    title: "Becoming Richard Pryor",
    author: "author name",
    image: "images/comedy1.jpg",
    rating: '6.7',
    genre: 'Comedy',
    state: 'Unknown',
    pages: '309',
    year: '2010',
    language: 'English',
    about: 'A biography that dives deep into the life of legendary comedian Richard Pryor. It explores his groundbreaking comedy, personal struggles, and the cultural impact he made by using humor to challenge race, class, and social issues in America.'
  },
  {
    id: 'The_Absurd_life_of_Barry_White-author_name',
    title: "The Absurd life of Barry White",
    author: "author name",
    image: "images/comedy2.jpg",
    rating: '6.8',
    genre: 'Comedy',
    state: 'Unknown',
    pages: '310',
    year: '2011',
    language: 'English',
    about: 'A humorous fictional account that exaggerates the ups and downs of Barry White’s eccentric lifestyle. Through quirky storytelling, it delivers absurd scenarios full of satire, wit, and over-the-top comedic moments.'
  },
  {
    id: 'Not_The_Girl_You_Marry-author_name',
    title: "Not The Girl You Marry",
    author: "Andie J. Christopher",
    image: "images/comedy3.jpg",
    rating: '6.9',
    genre: 'Comedy',
    state: 'Unknown',
    pages: '320',
    year: '2012',
    language: 'English',
    about: 'A rom-com novel with a modern twist on love and relationships. It follows Hannah, a woman navigating career and romance, while juggling witty banter, awkward situations, and the comedic chaos of falling for someone unexpectedly.'
  },
  {
    id: 'The_Last_Boyfriend_Rules_for_Reveng-author_name',
    title: "The Last Boyfriend Rules for Reveng",
    author: "author name",
    image: "images/comedy4.jpg",
    rating: '7.0',
    genre: 'Comedy',
    state: 'Unknown',
    pages: '330',
    year: '2013',
    language: 'English',
    about: 'A comedic novel centered around breakups, payback, and self-discovery. With humor and sass, it follows characters who turn heartbreak into hilarious revenge schemes, highlighting the messiness of modern dating.'
  },
  {
    id: 'The_Roommate-Rosie_Danan',
    title: "The Roommate",
    author: "Rosie Danan",
    image: "images/comedy5.jpg",
    rating: '7.1',
    genre: 'Comedy',
    state: 'Unknown',
    pages: '340',
    year: '2014',
    language: 'English',
    about: 'A romantic comedy that explores love, temptation, and unexpected connections. When Clara moves in with a stranger, her life takes an uproarious turn full of awkward encounters, laugh-out-loud moments, and heartfelt discoveries.'
  },
  {
    id: 'Born_A_Crime-Trevor_Noah',
    title: "Born A Crime",
    author: "Trevor Noah",
    image: "images/comedy6.jpg",
    rating: '7.2',
    genre: 'Comedy',
    state: 'Unknown',
    pages: '350',
    year: '2015',
    language: 'English',
    about: 'Trevor Noah’s bestselling memoir tells his unbelievable yet comedic journey growing up in apartheid and post-apartheid South Africa. With humor and heart, he shares stories of survival, identity, and resilience, all while making readers laugh.'
  },
  {
    id: 'Insane_city-Dave_Barry',
    title: "Insane city",
    author: "Dave Barry",
    image: "images/comedy7.jpg",
    rating: '7.3',
    genre: 'Comedy',
    state: 'Unknown',
    pages: '360',
    year: '2016',
    language: 'English',
    about: 'A satirical comedy novel about Seth, a groom-to-be whose wedding in Miami spirals into chaos. Between bizarre characters, alligators, and wild adventures, Dave Barry crafts a hilarious and unpredictable story about love and madness.'
  },
  {
    id: 'Furiously_Happy-Jenny_Lawson',
    title: "Furiously Happy",
    author: "Jenny Lawson",
    image: "images/comedy8.jpg",
    rating: '7.4',
    genre: 'Comedy',
    state: 'Unknown',
    pages: '370',
    year: '2017',
    language: 'English',
    about: 'A quirky memoir blending comedy with mental health struggles. Lawson uses outrageous humor and absurd stories to tackle topics like depression and anxiety, creating a funny yet touching exploration of finding joy in chaos.'
  },
  // --- CATEGORY: ACTION ---
  {
    id: 'Thats_Not_My_Name-Megan_Lally',
    title: "That's Not My Name",
    author: "Megan Lally",
    image: "images/action1.jpg",
    rating: '7.5',
    genre: 'Action',
    state: 'Unknown',
    pages: '380',
    year: '2020',
    language: 'English',
    about: 'A fast-paced action thriller where secrets, mistaken identities, and survival collide. The protagonist must fight to uncover the truth while being hunted, leading to heart-pounding suspense and shocking twists.'
  },
  {
    id: 'Echoes_of_War-Robert_J_Scott',
    title: "Echoes of War",
    author: "Robert J.Scott",
    image: "images/action2.jpg",
    rating: '7.6',
    genre: 'Action',
    state: 'Unknown',
    pages: '390',
    year: '2021',
    language: 'English',
    about: 'A gripping war-action novel that follows soldiers navigating brutal battles and personal demons. It blends explosive combat with deep emotional struggles, painting a raw picture of loyalty, sacrifice, and survival in wartime.'
  },
  {
    id: 'Run_on_Red-Noelle_WIhli',
    title: "Run on Red",
    author: "Noelle W.Ihli",
    image: "images/action3.jpg",
    rating: '7.7',
    genre: 'Action',
    state: 'Unknown',
    pages: '400',
    year: '2022',
    language: 'English',
    about: 'A tense action thriller about two women pursued by a relentless enemy after a seemingly ordinary drive goes wrong. With chilling suspense and breakneck pacing, it’s a fight for their lives against a deadly pursuer.'
  },
  {
    id: 'Detective_Stories-Ken_Adams',
    title: "Detective Stories",
    author: "Ken Adams",
    image: "images/action4.jpg",
    rating: '7.8',
    genre: 'Action',
    state: 'Unknown',
    pages: '410',
    year: '2023',
    language: 'English',
    about: 'An anthology-style collection of gritty detective action tales. Full of suspense, mystery, and noir-style confrontations, it highlights clever investigators taking on dangerous criminals in a shadowy world of crime.'
  },
  {
    id: 'The_List-Yomi_Adegoke',
    title: "The List",
    author: "Yomi Adegoke",
    image: "images/action5.jpg",
    rating: '7.9',
    genre: 'Action',
    state: 'Unknown',
    pages: '420',
    year: '2024',
    language: 'English',
    about: 'A sharp, modern thriller where power, secrets, and reputations collide. A controversial list exposes scandals, leading to chaos, revenge, and a desperate struggle for truth and survival in a cutthroat world.'
  },
  {
    id: 'The_Asset-Saul_Herzog',
    title: "The Asset",
    author: "Saul Herzog",
    image: "images/action6.jpg",
    rating: '8.0',
    genre: 'Action',
    state: 'Unknown',
    pages: '430',
    year: '2024',
    language: 'English',
    about: 'A high-stakes spy-action thriller. An elite agent becomes “the asset,” caught in a dangerous mission involving betrayal, global conspiracies, and enemies who will stop at nothing. Packed with espionage, fights, and adrenaline-filled twists.'
  },
  {
    id: 'Victor-Sacha_Black',
    title: "Victor",
    author: "Sacha Black",
    image: "images/action7.jpg",
    rating: '8.1',
    genre: 'Action',
    state: 'Unknown',
    pages: '440',
    year: '2024',
    language: 'English',
    about: 'Part of The Eden East Fantasy Series, this action-packed novel blends fantasy with relentless battles. The story follows Victor, a character entangled in war, betrayal, and power struggles while fighting to control his destiny.'
  },
  {
    id: 'Ninety_Three-Victor_Hugo',
    title: "Ninety-Three",
    author: "Victor Hugo",
    image: "images/action8.jpg",
    rating: '8.2',
    genre: 'Action',
    state: 'Unknown',
    pages: '450',
    year: '2025',
    language: 'English',
    about: 'Originally published in 1874, this historical action-drama set during the French Revolution portrays brutal battles, rebellion, and human resilience. It’s a powerful mix of history and action, showcasing the chaos of 1793 in France.'
  },
  // Add more book objects here, matching the id format
];

// Get book id (decoded) from URL
function getBookIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const val = params.get('book');
  return val ? decodeURIComponent(val) : null;
}

function normalizeText(s) {
  return (s || '').toString().toLowerCase().replace(/<br\s*\/?>(\s*)/gi, ' ').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

function showBookDetails() {
  const bookId = getBookIdFromUrl();
  let book = null;

  if (bookId) {
    // 1) try exact id match
    book = books.find(b => b.id === bookId);

    if (!book) {
      // 2) try decode into title-author (script.js creates Title_With_Underscores-Author_With_Underscores)
      let titlePart = bookId;
      let authorPart = null;
      const dashIndex = bookId.indexOf('-');
      if (dashIndex !== -1) {
        titlePart = bookId.slice(0, dashIndex);
        authorPart = bookId.slice(dashIndex + 1);
      }

      const normTitlePart = titlePart.replace(/_/g, ' ').toLowerCase();
      const normAuthorPart = authorPart ? authorPart.replace(/_/g, ' ').toLowerCase() : null;

      book = books.find(b => {
        const normTitle = normalizeText(b.title);
        const normAuthor = normalizeText(b.author);
        if (normAuthorPart) {
          return normTitle === normTitlePart || normAuthor === normAuthorPart || normTitle.includes(normTitlePart) || normAuthor.includes(normAuthorPart);
        }
        return normTitle === normTitlePart || normTitle.includes(normTitlePart);
      });
    }
  }

  // 3) fallback: if no book param or still not found, try matching by title query param or default to nothing
  if (!book) {
    // try ?title= fallback
    const params = new URLSearchParams(window.location.search);
    const titleParam = params.get('title');
    if (titleParam) {
      const normTitleParam = normalizeText(decodeURIComponent(titleParam));
      book = books.find(b => normalizeText(b.title) === normTitleParam || normalizeText(b.title).includes(normTitleParam));
    }
  }

  if (!book) {
    console.warn('No matching book found for', bookId);
    return; // leave default content intact
  }

  // Update book details
  const imgEl = document.querySelector('.book-img img');
  if (imgEl && book.image) imgEl.src = book.image;
  const titleEl = document.querySelector('.book-title');
  if (titleEl) titleEl.textContent = book.title;
  const authorEl = document.querySelector('.book-author');
  if (authorEl) authorEl.textContent = 'By ' + book.author;
  const ratingEl = document.querySelector('.rating');
  if (ratingEl) ratingEl.textContent = '⭐ ' + book.rating;
  const genreEl = document.querySelector('.genre');
  if (genreEl) genreEl.textContent = book.genre;
  const stateEl = document.querySelector('.state');
  if (stateEl) stateEl.textContent = book.state;
  const cards = document.querySelectorAll('.cards .box');
  if (cards && cards.length >= 3) {
    const p0 = cards[0].querySelector('p'); if (p0) p0.textContent = book.pages;
    const p1 = cards[1].querySelector('p'); if (p1) p1.textContent = book.year;
    const p2 = cards[2].querySelector('p'); if (p2) p2.textContent = book.language;
  }
  const aboutEl = document.querySelector('.about-text');
  if (aboutEl) aboutEl.textContent = book.about;
}

document.addEventListener('DOMContentLoaded', showBookDetails);
