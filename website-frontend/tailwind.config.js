/** @type {import('tailwindcss').Config} */
// const scrollbarHidePlugin = require('tailwind-scrollbar-hide');

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    screens: {
      xs: "480px",   // Extra small devices
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
      "3xl": "1920px",
      // If you want a dpi-based query, use raw:
      "2md": { raw: "(min-resolution: 144dpi)" },
    },

    colors: {
      transparent: "transparent",
      current: "currentColor",
      white: "#fff",
      black: "#000",
      grey: "#ebecf0",
      MetallicBlue: "#235D71",
      darkblue: "#09384f",
      darkorange: "#F3B32B",
      lightblue: "#76b5d4",

      green: "#47f4c7",
      darkgreen: "#19AD95",
      lavender: "#E6E6FA",
      lightsteelblue: "#B0C4DE",
      darkred: "#8B0000",
      dodgerblue: "#1E90FF",
      violet: "#EE82EE",
      tahiti: {
        100: "#cffafe",
        200: "#a5f3fc",
        300: "#67e8f9",
        400: "#22d3ee",
        500: "#06b6d4",
        600: "#0891b2",
        700: "#0e7490",
        800: "#155e75",
        900: "#164e63",
      },
    },
    extend: {
      fontFamily: {
        barlow: ["Barlow Semi Condensed", "sans-serif"],
        noto: ["Noto Sans Ethiopic", "sans-serif"],
        chiret: ['Chiret-Regular', 'sans-serif'],

      },
      animation: {
        'infinite-scrollLeft': 'infinite-scrollL 75s linear infinite',
        'infinite-scrollLeftL': 'infinite-scrollL 50s linear infinite',
        'infinite-scrollLeft2': 'infinite-scrollL 50s linear infinite',


        'infinite-scrollRight': 'infinite-scrollR 75s linear infinite',
        'infinite-scrollRightL': 'infinite-scrollR 50s linear infinite',
        'infinite-scrollRight2': 'infinite-scrollL 50s linear infinite',


      },
      keyframes: {
        'infinite-scrollL': {
          from: { transform: 'translateX(0%)' },
          to: {
            transform: 'translate(-100%)'
          }
        }, 'infinite-scrollR': {
          from: { transform: 'translateX(-100%)' },
          to: {
            transform: 'translate(0%)'
          }
        }
      }
    },

    backgroundImage: {

      "landing-image": "url('../src/assets/principle-bg.JPG')",
      "landing-mobile-background": "url('../src/assets/mobile_landing.jpg')",
      "career-background": "url('../src/assets/team.jpg')",
      "Fayda-on-digital-copy1": "url('../src/assets/middle section-01.jpg')",
      "Fayda-on-digital-copy":
        "linear-gradient(to right, rgba(0, 50, 60, 0.3), rgba(0, 50, 60, 0.3), rgba(0, 50, 60, 0.3)), url('../src/assets/middle section-01.jpg')",
      "Fayda-id-card": "url('../src/assets/suit guy-01.png')",
      "Enrollment-b": "url('../src/assets/7G4A2376_2.jpg')",


      "landing-background": "url('../src/assets/nid_video.mp4')",
      "update-services": "url('../src/assets/background-2.jpg')",
      "id-services": "url('../src/assets/suitbackground.jpg')",
      "404gif": "url('../src/assets/NL 39_1.gif')",
      "404-background": "url('../src/assets/404full.jpg')",
      "404-glass-background":
        "url('../src/assets/Glass_Text_Effect copy-01-01.png')",
      "404-cord": "url('../src/assets/4040 cord _new.png')",
      principle: "url('../src/assets/principle-bg.JPG')",
      "principle-hero": "url('../src/assets/7G4A2728(1).jpg')",
      "faq-background": "url('../src/assets/faq_background.jpg')",
      "resources-hero": "url('../src/assets/resources-hero-background.jpg')",
      "training-hero": "url('../src/assets/training-2.jpg')",
      "qrscanner-hero": "url('../src/assets/op3 copy 2-01.jpg')",
      "blur-news": "url('../src/assets/blur-news-img.jpg')",
      "id-services-hero": "url('../src/assets/services-hero-background.JPG')",
      "card-print-hero": "url('../src/assets/cardprint/awert.png')",
      "media-hero": "url('../src/assets/newsbg.jpg')",

      "podcast-hero": "url('../src/assets/Screenshot 2023-09-22 155524.png')",
      "podcast-title": "url('../src/assets/full logo-fayda podcast-01.png')",
      "Bg2": "url('../src/assets/bg2.jpg')",

      "landing-podcast-hero": "url('../src/assets/Screenshot 2023-09-22 155524.png')",

      footer: "url('../src/assets/footer_3-01.jpg')",
      ContactUsHero: "url('../src/assets/photo_2023-05-08_12-44-31 copy.jpg')",
      //'faq': "url('../src/assets/7G4A2376.JPG')",
      "faq-card": "url('../public/faq_card.jpg')",
      "gallery-hero": "url('../src/assets/Group 74 copy.jpg')",
      "benefits-hero": "url('../src/assets/Group 74 copy-crop.jpg')",
      webinar: "url('../public/event.jpg')",
      // 'vacancy': "url('../src/assets/diverse-businesspeople-having-meeting.jpg')",
      "vacancy-career":
        "url('../src/assets/diverse-businesspeople-having-meeting copy 2.jpg')",
      "app-launch":
        "url('../src/assets/app launch/background.jpg')",

      'gradient-bottom-to-top':
        'linear-gradient(to top, white, rgba(255, 255, 255, 0))',
      'id4africa-gradient':
        'linear-gradient(90deg, #1F2883 0%, #FFC501 50%, #1F2883 100%)',

      "mobile-footer-gradient":
        "linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(25,83,103,0.70640756302521) 1%, rgba(36,88,110,0.70640756302521) 100%)",
      "green-top-bottom-gradient":
        "linear-gradient(to bottom, rgb(112, 244, 198,0.4), rgb(112, 244, 198,0.2), rgb(112, 244, 198,0.3),rgb(112, 244, 198,0.9))",
      "green-bottom-gradient":
        "linear-gradient(to bottom, rgb(112, 244, 198,0), rgb(112, 244, 198,0.2), rgb(112, 244, 198,0.3),rgb(112, 244, 198,0.9))",
      "news-gradient":
        "linear-gradient(to bottom, rgb(35,93,113, 0) , rgb(35,93,113,1))",
      "ethiotele-gradient":
        "linear-gradient(to bottom, rgb(139,195,68, 1) , rgb(0,0,0,0.05))",
      "ethiopost-gradient":
        "linear-gradient(to bottom, rgb(252,198,1, 1) , rgb(0,0,0,0.05))",
      "enrollment-gradient":
        "linear-gradient(to top, rgb(35,93,113, 0) , rgb(35,93,113,1))",
      "news-mobile-gradient":
        "linear-gradient(to bottom, rgb(49, 93, 113, 0) , rgba(49, 93, 113, 1))",
      "about-hero":
        "linear-gradient(180deg, rgba(78,120,138,0.6671918767507004) 5%, rgba(14,60,79,0.7876400560224089) 100%);",
      "about-pilot":
        "linear-gradient(180deg, rgba(14,60,79,0.8156512605042017) 100%, rgba(14,60,79,1) 100%);",
      "news-load-more-gradient":
        "linear-gradient(to bottom, rgb(49, 93, 113, 0) , rgba(49, 93, 113, 0.6), rgba(49, 93, 113, 0.9), rgba(49, 93, 113, 0))",
      "top-bot-gradient":
        "linear-gradient(to bottom,  rgb(49, 93, 113,0.5), rgb(49, 93, 113, 0.6), rgba(49, 93, 113, 1))",
      "button-gradient":
        "linear-gradient(to bottom,  rgb(75, 109, 128,1),rgb(75, 100, 120,1), rgba(49, 93, 113, 1))",
      "hero-gradient":
        "linear-gradient(to left,  rgb(49, 93, 113,0), rgb(49, 93, 113,0),rgb(49, 93, 113,0.10), rgb(49, 93, 113, 0.25), rgba(49, 93, 113, 0.50), rgba(49, 93, 113, 1))",
      "term-hero-gradient":
        "linear-gradient(to left,  rgb(49, 93, 113,0.50), rgb(49, 93, 113,0.50),rgb(49, 93, 113,0.50), rgb(49, 93, 113, 0.50), rgba(49, 93, 113, 0.50), rgba(49, 93, 113, 0.50))",
      "copy-hero-gradient":
        "linear-gradient(to left,  rgb(49, 93, 113,0.50), rgb(49, 93, 113,0.50),rgb(49, 93, 113,0.50), rgb(49, 93, 113, 0.50), rgba(49, 93, 113, 0.50), rgba(49, 93, 113, 0.50))",
      "policy-hero-gradient":
        "linear-gradient(to left,  rgb(49, 93, 113,0.50), rgb(49, 93, 113,0.50),rgb(49, 93, 113,0.50), rgb(49, 93, 113, 0.50), rgba(49, 93, 113, 0.50), rgba(49, 93, 113, 0.50))",
      "hero-gradient-none":
        "linear-gradient(to left,  rgb(49, 93, 113,0), rgb(49, 93, 113,0),rgb(49, 93, 113,0), rgb(49, 93, 113, 0), rgba(49, 93, 113, 0), rgba(49, 93, 113, 0))",
      "hero-gradient-toBottom":
        "linear-gradient(to bottom,  rgb(49, 93, 113,0), rgb(49, 93, 113,0),rgb(49, 93, 113,0.20), rgb(49, 93, 113, 0.60), rgba(49, 93, 113, 0.80), rgba(49, 93, 113, 1))",
      "hero-gradient-toBottom-metallic":
        "linear-gradient(to bottom, rgba(49, 93, 113, 0.7), rgba(49, 93, 113, 0.7))",
      "hero-gradient_n":
        "linear-gradient(to bottom,  rgb(75, 109, 128, 0.95), rgb(75, 109, 128, 0.95), rgb(75, 100, 120, 1), rgba(49, 93, 113, 1), rgba(49, 93, 113, 1), rgba(49, 93, 113, 0.95), rgb(75, 109, 128, 0.95))",
      "podcast-gradient":

        "linear-gradient(to top, rgba(49, 93, 113, 0.6), rgba(49, 93, 113, 0))",

      "landing-podcast-gradient":
        "linear-gradient(to top, rgba(49, 93, 113, 0.8), rgba(49, 93, 113, 0))",
      "card-print": "url('../src/assets/ffffffffffff.jpg')",
      "partners-bg": "url('../src/assets/seg.jpg')"

    },
  },
  //   plugins: [
  // // scrollbarHidePlugin
  //   ]
  // plugins:[]
  plugins: [require("tailwind-scrollbar-hide")],
};
