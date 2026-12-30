/* ------------------------------------------------------------------
   THE ONLY FILE YOU NEED TO EDIT

   Replace every ____ with your own words. Rewrite whole sentences too.
   Blanks you miss are underlined on the page, and a "Draft" note stays
   at the bottom of the screen until none are left.

   Keep the backticks ` ` around each piece of text.
   A blank line inside the text starts a new paragraph.
   To change a photo, put it in the pictures folder and edit the name.
------------------------------------------------------------------- */

const PAGE = {
  title: `Merry Christmas Sahana!!`,
  intro: `Twelve presents, one for each thing I wanted to tell you. Open them in any order your heart desires!`,

  // Shown under the tree once every present is open
  finale: `That's all of them. The best part of my year was growing with you, learning from you, and getting to experience loving you. Merry Christmas Sahana, I love you so much my pretty girl.`,
};

/* Where you met. The sky is recalculated from these numbers.
   Latitude and longitude: right-click the spot in Google Maps and click
   the numbers to copy them. (West and south are negative.)
   These are for Oakes College, UC Santa Cruz. */
const MET = {
  place: `Oakes Upper Lawn at UCSC`,                      // e.g. `Golden Gate Park`
  latitude: 36.9895,
  longitude: -122.0635,
  timeZone: `America/Los_Angeles`,    // e.g. America/New_York, America/Chicago, Asia/Kolkata
  date: `2025-09-19`,
  time: `21:50`,                      // 9:50 pm, local time where you met
};

const GIFTS = [
  {
    title: `Our Don Toliver concert`,
    photo: `pictures/IMG_0955.jpg`,
    alt: `The two of us at the Don Toliver concert`,
    text: `We went to the Don Toliver concert, and it was such a crazy, amazing experience. I'm so thankful you took me.

I hope to take you to a nice concert in the future that you'll enjoy just as much.`,
  },
  {
    title: `Being silly with you`,
    photo: `pictures/IMG_8065 copy.jpg`,
    alt: `The two of us making silly faces`,
    text: `I love being a silly, goofy dude with you and making you giggle and laugh.

Your laugh gives me life, and I can't wait to laugh with you for the rest of my life.`,
  },
  {
    title: `The night we met`,
    sky: true,                        // draws the real sky from MET, above
    text: `Last Christmas, you gave me the night sky. You know how much I love the stars, so this year I wanted to give it back to you.

This is the real sky above us the night we met, with every star right where it was.

I'll never forget that night, and I'm so grateful to the universe for letting us meet.`,
  },
  {
    title: `Your birthday`,
    photo: `pictures/IMG_0958.jpg`,
    alt: `A kiss on the head in the car on your birthday`,
    text: `Your birthday is the best day ever, and I can't wait to spend many more with you. You are the biggest gift to me, and I'm always so happy to celebrate your day.

Next year, I intend on getting us some gelato again as well.`,
  },
  {
    title: `Exploring SF`,
    photo: `pictures/IMG_0956.jpg`,
    alt: `The two of us with the sun behind us in San Francisco`,
    text: `Exploring SF with you was so awesome. We saw so many places together, and that was just a taste of all the traveling we'll do in the future. I can't wait to explore so many beautiful places with my beautiful lady.

Next year, I hope to go on a road trip with you to a national park or some fun city.`,
  },
  {
    title: `Our Milk and Mocha`,
    photo: `pictures/milk-mocha-christmas.jpeg`,
    alt: `Milk and Mocha!`,
    text: `If we were these two, you'd be Milk and I'd be Mocha because you always protect me hehe.

One day I want our own Christmas to look like this picture. We can dress all cozy and warm and open gifts together, bake, watch movies, play in the snow and so much more.`,
  },
  {
    title: `Halloween`,
    photo: `pictures/IMG_0952.jpg`,
    alt: `The two of us in our Halloween costumes`,
    text: `Halloween this year was so fun. I loved dressing up with you, and I can't wait to dress up together for the rest of our lives.

P.S. Dancing and partying with you was so so so awesome sauce hehe.`,
  },
  {
    title: `Finger hearts!!`,
    photo: `pictures/IMG_0954.jpg`,
    alt: `The two of us making finger hearts on the beach at sunset`,
    text: `I finger heart you so much, baby girl.

Let's go on more beach trips and take more pics while the sun sets!`,
  },
  {
    title: `The day I keep going back to: March 24, 2026`,
    photo: `pictures/IMG_8068 copy.jpg`,
    text: `We were at a random beach in Half Moon Bay and all we craved was to be with each other and cuddle away in our own world.`,
  },
  {
    title: `Our sunrise`,
    photo: `pictures/IMG_0951.jpg`,
    alt: `The two of us in the light of the sunrise`,
    text: `This was such a small moment, but I really enjoyed waking up early and watching the sunrise with you, and I'd love to do that again and again.

This upcoming year, I hope to go on more side quests with you and spend more quality time together.`,
  },
  {
    title: `SOULJA BOY TELL EMM!`,
    photo: `pictures/IMG_0953.jpg`,
    alt: `The two of us doing our finger dab`,
    text: `Such a fun concert too! I really enjoy moshing with you and screaming to songs together.

Our finger dab is so cute too hehe.`,
  },
  {
    title: `I LOVE THIS PIC!`,
    photo: `pictures/IMG_0957.jpg`,
    alt: `The two of us sticking our tongues out in matching browns`,
    text: `Let's take more pics like this in the upcoming year. I love matching with you and mogging next to you, because you are so beautiful, so elegant, and you look like more than a wow.

Your beauty, both inside and out, never fails to stun me, and loving a beautiful woman like you is such a blessing.`,
  },
];
