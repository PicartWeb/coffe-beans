const header = document.querySelector('.header');
const navbar = document.querySelector('.header .navbar');
const searchForm = document.querySelector('.header .search-form');
const contactInfo = document.querySelector('.contact-info');
const progressBar = document.querySelector('.scroll-progress');
const modal = document.querySelector('#menu-modal');
const modalPanel = modal?.querySelector('.modal-panel');
const modalImage = document.querySelector('#modal-image');
const modalCategory = document.querySelector('#modal-category');
const modalTitle = document.querySelector('#modal-title');
const modalDescription = document.querySelector('#modal-description');
const modalPrice = document.querySelector('#modal-price');
const modalList = document.querySelector('#modal-list');
const languageKey = 'another-coffee-language';

let lastFocusedElement = null;
let currentLanguage = 'en';
let activeModal = null;

const menuImages = {
   coffee: 'https://images.unsplash.com/photo-1521302080334-4bebac2763a6?auto=format&fit=crop&w=1000&q=85',
   desserts: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=1000&q=85',
   snacks: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1000&q=85',
   retail: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=85',
   all: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=85'
};

const productImages = {
   espresso: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=1000&q=85',
   'flat-white': 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=1000&q=85',
   'iced-latte': 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1000&q=85',
   'filter-coffee': 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1000&q=85',
   tiramisu: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=1000&q=85',
   'butter-croissant': 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=85',
   'chocolate-cake': 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=1000&q=85',
   cheesecake: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=1000&q=85',
   'avocado-toast': 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1000&q=85',
   'focaccia-sandwich': 'https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=1000&q=85',
   'granola-bowl': 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=1000&q=85',
   'toast-egg': 'https://images.unsplash.com/photo-1525351326368-efbb5cb6814d?auto=format&fit=crop&w=1000&q=85',
   'house-espresso-beans': 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&w=1000&q=85',
   'one-kg-coffee-bag': 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=85',
   'capsule-box-10': 'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?auto=format&fit=crop&w=1000&q=85',
   'capsule-box-30': 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=85'
};

const translations = {
   en: {
      nav: ['Home', 'Coffee', 'Menu', 'Products', 'Shop', 'Contact'],
      search: 'Search...',
      aria: {
         home: 'Another Coffee home',
         nav: 'Primary navigation',
         actions: 'Header actions',
         menu: 'Open navigation',
         info: 'Open contact information',
         search: 'Open search',
         contact: 'Jump to contact',
         closeInfo: 'Close contact information',
         contactInfo: 'Contact information',
         closeMenu: 'Close menu',
         credit: 'Website by Picart Web'
      },
      contactPanel: ['Phone', 'E-mail', 'Address'],
      hero: {
         eyebrow: 'Think coffee. Think another.',
         title: 'Another<br>Coffee.',
         lead: 'Another espresso. Another filter. Another way to start the day.',
         primary: 'View full menu',
         secondary: 'Visit us',
         scroll: 'Scroll'
      },
      about: {
         eyebrow: 'Not another workspace.',
         title: 'For pause.<br>For presence.',
         text: 'Dark roasted espresso, quiet corners, slow conversations and a menu made for people who care how a day begins.',
         stories: [
            ['01', 'Precision coffee', 'Seasonal beans, dialed-in extraction and milk texture with a clean, sweet finish.'],
            ['02', 'Cafe ritual', 'No loud chaos. No empty promises. Just a warm room, strong cups and considered details.'],
            ['03', 'Take it home', 'Capsules, whole beans and retail products ready for your morning counter.']
         ]
      },
      menuSection: {
         eyebrow: 'Coffee menu',
         title: 'Hot. Cold.<br>Never ordinary.',
         button: 'View full menu',
         cards: [
            ['Coffee', 'Espresso, flat white, iced latte and filter coffee.', 'From CHF 4.50'],
            ['Desserts', 'Tiramisu, croissants, cake and cheesecake.', 'From CHF 3.80'],
            ['Snacks', 'Toast, focaccia, granola and egg plates.', 'From CHF 9.80'],
            ['Retail', 'Beans, capsules and home coffee essentials.', 'From CHF 7.90']
         ]
      },
      productsSection: {
         eyebrow: 'Featured products',
         title: 'Retail coffee<br>with gravity.',
         button: 'Explore products',
         cards: [
            ['Whole beans', 'House Espresso Beans 250g', 'Dark chocolate, hazelnut and caramel finish.', 'CHF 14.90'],
            ['Capsules', 'Capsule Box 30 pcs', 'Dense crema and a clean bittersweet edge.', 'CHF 21.90'],
            ['Home brew', '1kg Coffee Bag', 'A larger format for serious home rituals.', 'CHF 34.90']
         ]
      },
      shop: {
         eyebrow: 'Coffee capsules and retail',
         title: 'Brew the cafe<br>at home.',
         text: 'Choose a weekly bag, a capsule box or a full home ritual kit. Designed for strong mornings and late-night deadlines.',
         button: 'Explore products',
         marquee: 'ANOTHER COFFEE ANOTHER COFFEE ANOTHER COFFEE'
      },
      contact: {
         eyebrow: 'Find another',
         title: 'Visit, contact or shop coffee.',
         placeholders: ['Name', 'Email', 'Phone', 'Message'],
         submit: 'Send message',
         mapTitle: 'Another Coffee location map'
      },
      footer: {
         brandText: 'Premium coffee, desserts, light food and retail coffee for Zurich mornings and slow evenings.',
         columns: ['Visit', 'Explore', 'Social'],
         links: ['Menu', 'Retail products', 'Contact', 'Instagram', 'Facebook', 'LinkedIn'],
         credit: 'Website by Picart Web'
      },
      modal: {
         category: 'Another Coffee',
         fullTitle: 'Full Menu',
         fullDescription: 'Explore coffee, desserts, snacks, capsules and retail products with CHF pricing.',
         items: 'items',
         contact: 'Contact / Visit',
         fullMenu: 'View full menu',
         initialCategory: 'Menu',
         initialTitle: 'Another Coffee Menu',
         initialDescription: 'Choose a category to explore the menu.'
      },
      catalog: {
         coffee: {
            label: 'Coffee',
            description: 'Dialed-in espresso, textured milk drinks and clean filter brews served with a dark, sweet profile.',
            items: [
               ['espresso', 'Espresso', 'CHF 4.50', 'A short, intense house espresso with dark chocolate, roasted almond and a clean crema.'],
               ['flat-white', 'Flat White', 'CHF 5.90', 'Double espresso folded into silky milk for a balanced, creamy cup.'],
               ['iced-latte', 'Iced Latte', 'CHF 6.50', 'Cold milk, espresso and slow-melting ice for a smooth afternoon lift.'],
               ['filter-coffee', 'Filter Coffee', 'CHF 5.50', 'A clean seasonal brew with gentle acidity and a long sweet finish.']
            ]
         },
         desserts: {
            label: 'Desserts',
            description: 'Small-batch desserts made for espresso pairings and slow cafe afternoons.',
            items: [
               ['tiramisu', 'Tiramisu', 'CHF 7.90', 'Mascarpone cream, espresso-soaked layers and a bitter cocoa finish.'],
               ['butter-croissant', 'Butter Croissant', 'CHF 3.80', 'Flaky butter pastry baked golden and served warm in the morning.'],
               ['chocolate-cake', 'Chocolate Cake', 'CHF 6.90', 'Dense cocoa cake with a soft crumb and espresso-friendly bitterness.'],
               ['cheesecake', 'Cheesecake', 'CHF 7.50', 'Creamy vanilla cheesecake with a crisp base and a light citrus edge.']
            ]
         },
         snacks: {
            label: 'Snacks',
            description: 'Light food built for late breakfast, lunch breaks and easy cafe meetings.',
            items: [
               ['avocado-toast', 'Avocado Toast', 'CHF 12.50', 'Sourdough, crushed avocado, lemon, herbs and chili oil.'],
               ['focaccia-sandwich', 'Focaccia Sandwich', 'CHF 11.90', 'Soft focaccia with seasonal filling, greens and house dressing.'],
               ['granola-bowl', 'Granola Bowl', 'CHF 9.80', 'Greek yogurt, toasted granola, fruit and a little honey.'],
               ['toast-egg', 'Toast & Egg', 'CHF 10.50', 'Buttered toast with soft egg, sea salt and cracked pepper.']
            ]
         },
         retail: {
            label: 'Retail / Capsules',
            description: 'Cafe-quality beans and capsules for home, office and gifting.',
            items: [
               ['house-espresso-beans', 'House Espresso Beans 250g', 'CHF 14.90', 'A compact bag of the house espresso blend with chocolate, hazelnut and caramel notes.'],
               ['one-kg-coffee-bag', '1kg Coffee Bag', 'CHF 34.90', 'A larger format for daily brewers, small offices and weekend brunches.'],
               ['capsule-box-10', 'Capsule Box 10 pcs', 'CHF 7.90', 'Ten compatible capsules with dense crema and a bold house profile.'],
               ['capsule-box-30', 'Capsule Box 30 pcs', 'CHF 21.90', 'A stocked capsule box for smooth mornings through the week.']
            ]
         }
      }
   },
   de: {
      nav: ['Start', 'Kaffee', 'Menu', 'Produkte', 'Shop', 'Kontakt'],
      search: 'Suchen...',
      aria: {
         home: 'Another Coffee Startseite',
         nav: 'Hauptnavigation',
         actions: 'Kopfbereich Aktionen',
         menu: 'Navigation offnen',
         info: 'Kontaktinformationen offnen',
         search: 'Suche offnen',
         contact: 'Zum Kontakt springen',
         closeInfo: 'Kontaktinformationen schliessen',
         contactInfo: 'Kontaktinformationen',
         closeMenu: 'Menu schliessen',
         credit: 'Website von Picart Web'
      },
      contactPanel: ['Telefon', 'E-Mail', 'Adresse'],
      hero: {
         eyebrow: 'Denk Kaffee. Denk Another.',
         title: 'Another<br>Coffee.',
         lead: 'Noch ein Espresso. Noch ein Filter. Noch ein Start in den Tag.',
         primary: 'Ganzes Menu ansehen',
         secondary: 'Besuchen',
         scroll: 'Scrollen'
      },
      about: {
         eyebrow: 'Nicht noch ein Arbeitsplatz.',
         title: 'Fur Pause.<br>Fur Prasenz.',
         text: 'Dunkel gerosteter Espresso, ruhige Ecken, langsame Gesprache und ein Menu fur Menschen, denen der Start in den Tag wichtig ist.',
         stories: [
            ['01', 'Praziser Kaffee', 'Saisonale Bohnen, sauber eingestellte Extraktion und feine Milchtextur mit sussem Finish.'],
            ['02', 'Cafe Ritual', 'Kein lautes Chaos. Keine leeren Versprechen. Nur ein warmer Raum, starke Tassen und gute Details.'],
            ['03', 'Fur zuhause', 'Kapseln, ganze Bohnen und Shop-Produkte bereit fur deine Morgenroutine.']
         ]
      },
      menuSection: {
         eyebrow: 'Kaffee Menu',
         title: 'Heiss. Kalt.<br>Nie gewohnlich.',
         button: 'Ganzes Menu ansehen',
         cards: [
            ['Kaffee', 'Espresso, Flat White, Iced Latte und Filterkaffee.', 'Ab CHF 4.50'],
            ['Desserts', 'Tiramisu, Croissants, Kuchen und Cheesecake.', 'Ab CHF 3.80'],
            ['Snacks', 'Toast, Focaccia, Granola und Eiergerichte.', 'Ab CHF 9.80'],
            ['Shop', 'Bohnen, Kapseln und Kaffee fur zuhause.', 'Ab CHF 7.90']
         ]
      },
      productsSection: {
         eyebrow: 'Ausgewahlte Produkte',
         title: 'Shop Kaffee<br>mit Charakter.',
         button: 'Produkte entdecken',
         cards: [
            ['Ganze Bohnen', 'House Espresso Beans 250g', 'Dunkle Schokolade, Haselnuss und Karamell im Finish.', 'CHF 14.90'],
            ['Kapseln', 'Kapselbox 30 Stk.', 'Dichte Crema und eine klare bittersusse Kante.', 'CHF 21.90'],
            ['Fur zuhause', '1kg Kaffeebeutel', 'Das grosse Format fur ernsthafte Kaffee-Rituale zuhause.', 'CHF 34.90']
         ]
      },
      shop: {
         eyebrow: 'Kaffeekapseln und Shop',
         title: 'Cafe fur<br>zuhause.',
         text: 'Wahle eine Wochenpackung, eine Kapselbox oder ein komplettes Home-Ritual-Kit. Gemacht fur starke Morgen und lange Abende.',
         button: 'Produkte entdecken',
         marquee: 'ANOTHER COFFEE ANOTHER COFFEE ANOTHER COFFEE'
      },
      contact: {
         eyebrow: 'Besuch planen',
         title: 'Besuchen, kontaktieren oder Kaffee kaufen.',
         placeholders: ['Name', 'E-Mail', 'Telefon', 'Nachricht'],
         submit: 'Nachricht senden',
         mapTitle: 'Another Coffee Standortkarte'
      },
      footer: {
         brandText: 'Premium Kaffee, Desserts, leichte Speisen und Shop-Kaffee fur Zurcher Morgen und ruhige Abende.',
         columns: ['Besuchen', 'Entdecken', 'Social'],
         links: ['Menu', 'Shop Produkte', 'Kontakt', 'Instagram', 'Facebook', 'LinkedIn'],
         credit: 'Website von Picart Web'
      },
      modal: {
         category: 'Another Coffee',
         fullTitle: 'Ganzes Menu',
         fullDescription: 'Entdecke Kaffee, Desserts, Snacks, Kapseln und Shop-Produkte mit Preisen in CHF.',
         items: 'Produkte',
         contact: 'Kontakt / Besuch',
         fullMenu: 'Ganzes Menu ansehen',
         initialCategory: 'Menu',
         initialTitle: 'Another Coffee Menu',
         initialDescription: 'Wahle eine Kategorie, um das Menu zu entdecken.'
      },
      catalog: {
         coffee: {
            label: 'Kaffee',
            description: 'Praziser Espresso, feine Milchgetranke und klare Filterkaffees mit dunklem, sussem Profil.',
            items: [
               ['espresso', 'Espresso', 'CHF 4.50', 'Ein kurzer, intensiver House Espresso mit dunkler Schokolade, gerosteter Mandel und sauberer Crema.'],
               ['flat-white', 'Flat White', 'CHF 5.90', 'Doppelter Espresso mit seidiger Milch fur eine runde, cremige Tasse.'],
               ['iced-latte', 'Iced Latte', 'CHF 6.50', 'Kalte Milch, Espresso und langsam schmelzendes Eis fur einen ruhigen Nachmittagsschub.'],
               ['filter-coffee', 'Filterkaffee', 'CHF 5.50', 'Ein klarer saisonaler Brew mit feiner Saure und langem sussem Finish.']
            ]
         },
         desserts: {
            label: 'Desserts',
            description: 'Kleine Desserts fur Espresso-Pairings und langsame Cafe-Nachmittage.',
            items: [
               ['tiramisu', 'Tiramisu', 'CHF 7.90', 'Mascarpone-Creme, Espresso-Schichten und ein bitteres Kakao-Finish.'],
               ['butter-croissant', 'Buttercroissant', 'CHF 3.80', 'Blattriges Buttergeback, goldbraun gebacken und morgens warm serviert.'],
               ['chocolate-cake', 'Schokoladenkuchen', 'CHF 6.90', 'Dichter Schokoladenkuchen mit weicher Krume und espressofreundlicher Bitterkeit.'],
               ['cheesecake', 'Kaesekuchen', 'CHF 7.50', 'Cremiger Kaesekuchen mit knusprigem Boden und leichter Zitrusnote.']
            ]
         },
         snacks: {
            label: 'Snacks',
            description: 'Leichte Speisen fur spates Fruhstuck, Lunchpausen und entspannte Cafe-Treffen.',
            items: [
               ['avocado-toast', 'Avocado-Toast', 'CHF 12.50', 'Sauerteig, zerdrueckte Avocado, Zitrone, Krauter und Chiliol.'],
               ['focaccia-sandwich', 'Focaccia Sandwich', 'CHF 11.90', 'Weiche Focaccia mit saisonaler Fullung, Greens und House Dressing.'],
               ['granola-bowl', 'Granola Bowl', 'CHF 9.80', 'Griechischer Joghurt, gerostetes Granola, Fruchte und etwas Honig.'],
               ['toast-egg', 'Toast & Ei', 'CHF 10.50', 'Gebutterter Toast mit weichem Ei, Meersalz und schwarzem Pfeffer.']
            ]
         },
         retail: {
            label: 'Shop / Kapseln',
            description: 'Cafe-Qualitat als Bohnen und Kapseln fur zuhause, Office und Geschenke.',
            items: [
               ['house-espresso-beans', 'House Espresso Beans 250g', 'CHF 14.90', 'Eine kompakte Packung House Espresso mit Noten von Schokolade, Haselnuss und Karamell.'],
               ['one-kg-coffee-bag', '1kg Kaffeebeutel', 'CHF 34.90', 'Das grossere Format fur tagliche Brewer, kleine Buros und Wochenend-Brunches.'],
               ['capsule-box-10', 'Kapselbox 10 Stk.', 'CHF 7.90', 'Zehn kompatible Kapseln mit dichter Crema und kraftigem House-Profil.'],
               ['capsule-box-30', 'Kapselbox 30 Stk.', 'CHF 21.90', 'Eine gut gefullte Kapselbox fur ruhige Morgen durch die ganze Woche.']
            ]
         }
      }
   }
};

function getCatalog() {
   return translations[currentLanguage].catalog;
}

function getAllItems() {
   return Object.values(getCatalog()).flatMap((category) =>
      category.items.map(([id, name, price, description]) => ({
         id,
         name,
         price,
         description,
         image: productImages[id],
         category: category.label
      }))
   );
}

function getItem(productId) {
   return getAllItems().find((item) => item.id === productId);
}

function setText(selector, value, html = false) {
   const element = document.querySelector(selector);
   if (!element) return;
   if (html) element.innerHTML = value;
   else element.textContent = value;
}

function setTextList(selector, values) {
   document.querySelectorAll(selector).forEach((element, index) => {
      if (values[index] !== undefined) element.textContent = values[index];
   });
}

function setCardContent(selector, values) {
   document.querySelectorAll(selector).forEach((card, index) => {
      const content = values[index];
      if (!content) return;
      const span = card.querySelector('span');
      const title = card.querySelector('h3');
      const text = card.querySelector('p');
      const price = card.querySelector('strong');
      if (span) span.textContent = content[0];
      if (title) title.textContent = content[1];
      if (text) text.textContent = content[2];
      if (price && content[3]) price.textContent = content[3];
   });
}

function applyLanguage(language) {
   currentLanguage = translations[language] ? language : 'en';
   const t = translations[currentLanguage];

   document.documentElement.lang = currentLanguage;
   setTextList('.navbar a', t.nav);
   document.querySelector('.logo')?.setAttribute('aria-label', t.aria.home);
   document.querySelector('.navbar')?.setAttribute('aria-label', t.aria.nav);
   document.querySelector('.icons')?.setAttribute('aria-label', t.aria.actions);
   document.querySelector('#menu-btn')?.setAttribute('aria-label', t.aria.menu);
   document.querySelector('#info-btn')?.setAttribute('aria-label', t.aria.info);
   document.querySelector('#search-btn')?.setAttribute('aria-label', t.aria.search);
   document.querySelector('#login-btn')?.setAttribute('aria-label', t.aria.contact);
   document.querySelector('#close-contact-info')?.setAttribute('aria-label', t.aria.closeInfo);
   document.querySelector('.contact-info')?.setAttribute('aria-label', t.aria.contactInfo);
   document.querySelector('.modal-close')?.setAttribute('aria-label', t.aria.closeMenu);
   document.querySelector('.footer-credit')?.setAttribute('aria-label', t.aria.credit);
   document.querySelector('#search-box')?.setAttribute('placeholder', t.search);
   setTextList('.contact-info .info h3', t.contactPanel);

   setText('.hero .eyebrow', t.hero.eyebrow);
   setText('.hero-title', t.hero.title, true);
   setText('.hero-copy p', t.hero.lead);
   setText('.hero-actions [data-open-menu]', t.hero.primary);
   setText('.hero-actions .ghost', t.hero.secondary);
   setText('.scroll-cue', t.hero.scroll);

   setText('.sticky-copy .eyebrow', t.about.eyebrow);
   setText('.sticky-copy .heading', t.about.title, true);
   setText('.sticky-copy p:not(.eyebrow)', t.about.text);
   document.querySelectorAll('.story-card').forEach((card, index) => {
      const story = t.about.stories[index];
      if (!story) return;
      card.querySelector('span').textContent = story[0];
      card.querySelector('h3').textContent = story[1];
      card.querySelector('p').textContent = story[2];
   });

   setText('.menu-board .section-intro .eyebrow', t.menuSection.eyebrow);
   setText('.menu-board .section-intro .heading', t.menuSection.title, true);
   setText('.menu-board .section-intro [data-open-menu]', t.menuSection.button);
   setCardContent('.menu-card', t.menuSection.cards);

   setText('.featured .section-intro .eyebrow', t.productsSection.eyebrow);
   setText('.featured .section-intro .heading', t.productsSection.title, true);
   setText('.featured .section-intro [data-open-menu]', t.productsSection.button);
   setCardContent('.product-card', t.productsSection.cards);

   setText('.shop-content .eyebrow', t.shop.eyebrow);
   setText('.shop-content .heading', t.shop.title, true);
   setText('.shop-content p:not(.eyebrow)', t.shop.text);
   setText('.shop-content [data-open-menu]', t.shop.button);
   setText('.marquee span', t.shop.marquee);

   setText('.contact form .eyebrow', t.contact.eyebrow);
   setText('.contact form h2', t.contact.title);
   document.querySelector('.map')?.setAttribute('title', t.contact.mapTitle);
   document.querySelectorAll('.contact form .box').forEach((field, index) => {
      field.setAttribute('placeholder', t.contact.placeholders[index]);
   });
   setText('.contact form button[type="submit"]', t.contact.submit);

   setText('.footer-grid > div:first-child p', t.footer.brandText);
   setTextList('.footer h3', t.footer.columns);
   setTextList('.footer-grid a:not(.footer-brand)', t.footer.links);
   setText('.footer-credit span', t.footer.credit);

   setText('#modal-category', t.modal.initialCategory);
   setText('#modal-title', t.modal.initialTitle);
   setText('#modal-description', t.modal.initialDescription);
   setText('.modal-actions a', t.modal.contact);
   setText('.modal-actions [data-open-menu]', t.modal.fullMenu);

   document.querySelectorAll('.lang-btn').forEach((button) => {
      button.classList.toggle('active', button.dataset.lang === currentLanguage);
   });

   localStorage.setItem(languageKey, currentLanguage);

   if (modal?.classList.contains('open') && activeModal) {
      if (activeModal.type === 'product') openProduct(activeModal.key, false);
      if (activeModal.type === 'menu') openMenu(activeModal.key, false);
   }
}

function closeFloatingPanels() {
   navbar?.classList.remove('active');
   searchForm?.classList.remove('active');
   contactInfo?.classList.remove('active');
}

document.querySelector('#menu-btn')?.addEventListener('click', () => {
   navbar?.classList.toggle('active');
   searchForm?.classList.remove('active');
});

document.querySelector('#search-btn')?.addEventListener('click', () => {
   searchForm?.classList.toggle('active');
   navbar?.classList.remove('active');
});

document.querySelector('#login-btn')?.addEventListener('click', () => {
   document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
   closeFloatingPanels();
});

document.querySelector('#info-btn')?.addEventListener('click', () => {
   contactInfo?.classList.add('active');
});

document.querySelector('#close-contact-info')?.addEventListener('click', () => {
   contactInfo?.classList.remove('active');
});

document.querySelectorAll('.navbar a, .footer a[href^="#"]').forEach((link) => {
   link.addEventListener('click', closeFloatingPanels);
});

function renderModalList(items) {
   if (!modalList) return;
   modalList.innerHTML = items.map((item) => `
      <button type="button" class="modal-item" data-product="${item.id}">
         <span>${item.name}</span>
         <strong>${item.price}</strong>
      </button>
   `).join('');
}

function showItem(item) {
   if (!item || !modalImage || !modalCategory || !modalTitle || !modalDescription || !modalPrice) return;

   modalImage.src = item.image;
   modalImage.alt = item.name;
   modalCategory.textContent = item.category || translations[currentLanguage].modal.category;
   modalTitle.textContent = item.name;
   modalDescription.textContent = item.description;
   modalPrice.textContent = item.price;
}

function openMenu(categoryKey = 'all', setFocus = true) {
   const t = translations[currentLanguage];
   const catalog = getCatalog();
   const category = catalog[categoryKey];
   const items = category
      ? category.items.map(([id, name, price, description]) => ({ id, name, price, description, image: productImages[id], category: category.label }))
      : getAllItems();

   activeModal = { type: 'menu', key: categoryKey };
   if (setFocus) lastFocusedElement = document.activeElement;

   if (category && modalImage && modalCategory && modalTitle && modalDescription && modalPrice) {
      modalCategory.textContent = category.label;
      modalTitle.textContent = category.label;
      modalDescription.textContent = category.description;
      modalPrice.textContent = `${items.length} ${t.modal.items}`;
      modalImage.src = menuImages[categoryKey];
      modalImage.alt = category.label;
   } else if (modalImage && modalCategory && modalTitle && modalDescription && modalPrice) {
      modalCategory.textContent = t.modal.category;
      modalTitle.textContent = t.modal.fullTitle;
      modalDescription.textContent = t.modal.fullDescription;
      modalPrice.textContent = `${items.length} ${t.modal.items}`;
      modalImage.src = menuImages.all;
      modalImage.alt = t.modal.fullTitle;
   }

   renderModalList(items);
   modal?.classList.add('open');
   modal?.setAttribute('aria-hidden', 'false');
   document.body.classList.add('modal-locked');
   if (setFocus) modalPanel?.focus();
}

function openProduct(productId, setFocus = true) {
   const item = getItem(productId);
   if (!item) return;

   activeModal = { type: 'product', key: productId };
   if (setFocus) lastFocusedElement = document.activeElement;
   showItem(item);
   renderModalList(getAllItems().filter((entry) => entry.category === item.category));
   modal?.classList.add('open');
   modal?.setAttribute('aria-hidden', 'false');
   document.body.classList.add('modal-locked');
   if (setFocus) modalPanel?.focus();
}

function closeModal() {
   activeModal = null;
   modal?.classList.remove('open');
   modal?.setAttribute('aria-hidden', 'true');
   document.body.classList.remove('modal-locked');

   if (lastFocusedElement instanceof HTMLElement) {
      lastFocusedElement.focus();
   }
}

document.addEventListener('click', (event) => {
   const menuButton = event.target.closest('[data-open-menu]');
   const productButton = event.target.closest('[data-product]');
   const closeButton = event.target.closest('[data-close-modal]');

   if (menuButton) openMenu(menuButton.dataset.openMenu);
   if (productButton) openProduct(productButton.dataset.product);
   if (closeButton) closeModal();
});

document.addEventListener('keydown', (event) => {
   if (event.key === 'Escape' && modal?.classList.contains('open')) {
      closeModal();
   }
});

document.querySelectorAll('img').forEach((image) => {
   image.addEventListener('error', () => image.classList.add('image-failed'), { once: true });
});

document.querySelectorAll('.lang-btn').forEach((button) => {
   button.addEventListener('click', () => applyLanguage(button.dataset.lang));
});

const revealObserver = new IntersectionObserver((entries) => {
   entries.forEach((entry) => {
      if (entry.isIntersecting) {
         entry.target.classList.add('visible');
         revealObserver.unobserve(entry.target);
      }
   });
}, { threshold: .18, rootMargin: '0px 0px -8% 0px' });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.header .navbar a')];
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateScrollEffects() {
   const scrollTop = window.scrollY || document.documentElement.scrollTop;
   const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
   const progress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;

   if (progressBar) progressBar.style.width = `${progress}%`;
   header?.classList.toggle('scrolled', scrollTop > 24);

   if (!prefersReducedMotion.matches) {
      document.querySelectorAll('.parallax-bg').forEach((element) => {
         const rect = element.parentElement.getBoundingClientRect();
         element.style.transform = `translate3d(0, ${rect.top * -0.09}px, 0) scale(1.08)`;
      });

      document.querySelectorAll('.kinetic-title').forEach((title) => {
         const rect = title.getBoundingClientRect();
         const center = rect.top + rect.height / 2;
         const distance = Math.abs(window.innerHeight / 2 - center);
         const strength = Math.max(0, 1 - distance / window.innerHeight);
         const scale = 1 + strength * 0.07;
         const y = (window.innerHeight / 2 - center) * 0.04;
         title.style.transform = `translate3d(0, ${y}px, 0) scale(${scale})`;
      });

      document.querySelectorAll('.float-media').forEach((media, index) => {
         const rect = media.getBoundingClientRect();
         const travel = (window.innerHeight - rect.top) * 0.022;
         const rotate = (index % 2 === 0 ? 1 : -1) * Math.min(6, Math.max(-6, travel * .16));
         media.style.transform = `translate3d(0, ${travel}px, 0) rotate(${rotate}deg)`;
      });
   }

   const activeSection = sections.find((section) => {
      const rect = section.getBoundingClientRect();
      return rect.top <= window.innerHeight * .45 && rect.bottom >= window.innerHeight * .45;
   });

   if (activeSection) {
      navLinks.forEach((link) => {
         link.classList.toggle('active', link.getAttribute('href') === `#${activeSection.id}`);
      });
   }
}

let ticking = false;
window.addEventListener('scroll', () => {
   closeFloatingPanels();

   if (!ticking) {
      window.requestAnimationFrame(() => {
         updateScrollEffects();
         ticking = false;
      });
      ticking = true;
   }
}, { passive: true });

window.addEventListener('resize', updateScrollEffects);
applyLanguage(localStorage.getItem(languageKey) || 'en');
updateScrollEffects();
