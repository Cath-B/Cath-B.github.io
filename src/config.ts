// Site-wide settings. Change contact details here and they update everywhere.

// Create a form at https://formspree.io and paste its endpoint here,
// e.g. "https://formspree.io/f/abcdwxyz". All three forms on the site
// (group workshops, lessons, shop reservations) send to this one endpoint;
// each message says which form it came from.
export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xpppkopw';

// The shop is hidden for now. Change false to true to bring back its pages,
// its menu item and its places on the home page.
export const SHOP_OPEN: boolean = false;

// Where the events (workshops people book seats for) are held and booked.
// Every booking link on the site goes to the `workshops` address.
export const presentmakeriet = {
  name: 'Presentmakeriet',
  address: 'Östgötagatan 39, Stockholm',
  map: 'https://maps.app.goo.gl/uM9WMxv7UxDoUgGRA',
  workshops: 'https://presentmakeriet.se/vad-hander/kurser-workshops/',
};

export const contact = {
  email: 'catherine@inkling.se',
  phoneDisplay: '072-568 51 60',
  phoneLink: 'tel:+46725685160',
  instagramHandle: '@theinklinglab',
  instagram: 'https://www.instagram.com/theinklinglab',
  facebook: 'https://www.facebook.com/profile.php?id=61550958267142',
  pinterest: 'https://se.pinterest.com/artful_sprite/',
  whatsapp: 'https://wa.me/46725685160',
};
