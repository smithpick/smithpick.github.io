// Step guides. Claude adds a new guide here each week. Old guides stay in this list
// and show up under "Past guides" on the board, newest first.
//
// To show a guide on the plan, add this to plans.js:
//   { label: "Short label", type: "guide", guide: "<guide id>" }
//
// Pictures go in guides/<guide id>/1.jpg, 2.jpg, ...
// Optional on a step: link: "https://..." makes that step's picture (and an Open button) open the page.
// Optional practice: "page.html" adds a Practice button to the guide, and a Steps button on that page.
// Public repo: no student names, class lists, or class codes in screenshots or text.

const GUIDES = [
  {
    id: "2026-12-14-typing-arcade",
    title: "Typing Arcade",
    date: "2026-12-14",
    steps: [
      { img: "guides/classlink.jpg", say: "Open Classlink" },
      { img: "guides/2026-11-11-taplights/1.jpg", say: "Tap Google Classroom" },
      { img: "guides/2026-11-11-taplights/2.jpg", say: "Tap Technology" },
      { img: "guides/2026-12-14-typing-arcade/1.jpg", say: "Tap the game link" },
      { img: "guides/2026-12-14-typing-arcade/2.jpg", say: "Tap your name" },
      { img: "guides/2026-12-14-typing-arcade/3.jpg", say: "Type your name" },
      { img: "guides/2026-12-14-typing-arcade/4.jpg", say: "Stop. Eyes on Mr. Smith" },
      { img: "guides/2026-12-14-typing-arcade/5.jpg", say: "Press the letter you see" },
      { img: "guides/2026-12-14-typing-arcade/6.jpg", say: "Pick a game" }
    ]
  },
  {
    id: "2026-12-10-classroom",
    title: "How to open Classroom",
    date: "2026-12-10",
    steps: [
      { img: "guides/classlink.jpg", say: "Open Classlink" },
      { img: "guides/2026-11-11-taplights/1.jpg", say: "Tap Google Classroom" },
      { img: "guides/2026-11-11-taplights/2.jpg", say: "Tap Technology" }
    ]
  },
  {
    id: "2026-12-07-tech-warmup",
    title: "Tech Warmup",
    date: "2026-12-07",
    steps: [
      { img: "guides/classlink.jpg", say: "Open Classlink" },
      { img: "guides/2026-11-11-teach-your-monster/1.jpg", say: "Tap Google Classroom" },
      { img: "guides/2026-11-11-teach-your-monster/2.jpg", say: "Tap Technology" },
      { img: "guides/2026-12-07-tech-warmup/1.jpg", say: "Tap the link", link: "https://sites.google.com/plsd.us/pkc-tech-warmup" }
    ]
  },
  {
    id: "2026-11-30-how-to-play-key-practice",
    title: "How to play Key Practice",
    date: "2026-11-30",
    steps: [
      { img: "guides/2026-11-30-how-to-play-key-practice/1.jpg", say: "Type your name" },
      { img: "guides/2026-11-30-how-to-play-key-practice/2.jpg", say: "Tap Start" },
      { img: "guides/2026-11-30-how-to-play-key-practice/3.jpg", say: "Tap Play All" },
      { img: "guides/2026-11-30-how-to-play-key-practice/4.jpg", say: "Tap between the words" },
      { img: "guides/2026-11-30-how-to-play-key-practice/5.jpg", say: "Press the space bar" },
      { img: "guides/2026-11-30-how-to-play-key-practice/6.jpg", say: "Tap Next key" },
      { img: "guides/2026-11-30-how-to-play-key-practice/7.jpg", say: "Press backspace" },
      { img: "guides/2026-11-30-how-to-play-key-practice/8.jpg", say: "Hold shift. Press the letter" },
      { img: "guides/2026-11-30-how-to-play-key-practice/9.jpg", say: "Press esc" },
      { img: "guides/2026-11-30-how-to-play-key-practice/10.jpg", say: "Press the full screen key" },
      { img: "guides/2026-11-30-how-to-play-key-practice/11.jpg", say: "Show Mr. Smith!" }
    ]
  },
  {
    id: "2026-11-30-key-practice",
    title: "Key Practice",
    date: "2026-11-30",
    steps: [
      { img: "guides/classlink.jpg", say: "Open Classlink" },
      { img: "guides/2026-11-11-teach-your-monster/1.jpg", say: "Tap Google Classroom" },
      { img: "guides/2026-11-11-teach-your-monster/2.jpg", say: "Tap Technology" },
      { img: "guides/2026-11-30-key-practice/1.jpg", say: "Tap Key Practice", link: "https://sites.google.com/plsd.us/key-practice/home" }
    ]
  },
  {
    id: "2026-11-24-switch-tabs",
    title: "Switch tabs",
    date: "2026-11-24",
    steps: [
      { img: "guides/2026-11-24-switch-tabs/1.jpg", say: "Look at the tabs at the top" },
      { img: "guides/2026-11-24-switch-tabs/2.jpg", say: "Tap the name. NOT the X" }
    ]
  },
  {
    id: "2026-11-23-choice-board",
    title: "Choice Board",
    date: "2026-11-23",
    steps: [
      { img: "guides/classlink.jpg", say: "Open Classlink" },
      { img: "guides/2026-11-11-teach-your-monster/1.jpg", say: "Tap Google Classroom" },
      { img: "guides/2026-11-11-teach-your-monster/2.jpg", say: "Tap Technology" },
      { img: "guides/2026-11-23-choice-board/1.jpg", say: "Tap the Choice Board" },
      { img: "guides/2026-11-23-choice-board/2.jpg", say: "Pick one", link: "https://docs.google.com/presentation/d/19czg1aMIvAXk5d72q3IF7mgucqQdpOa36Fav-xCBa2I/present?slide=id.cb_slide" }
    ]
  },
  {
    id: "2026-11-16-name-typing",
    title: "Name Typing and Tap Lights",
    date: "2026-11-16",
    steps: [
      { img: "guides/classlink.jpg", say: "Open Classlink" },
      { img: "guides/2026-11-11-teach-your-monster/1.jpg", say: "Tap Google Classroom" },
      { img: "guides/2026-11-11-teach-your-monster/2.jpg", say: "Tap Technology" },
      { img: "guides/2026-11-16-name-typing/1.jpg", say: "Tap Google Forms" },
      { img: "guides/2026-11-16-name-typing/2.jpg", say: "Tap the box" },
      { img: "guides/2026-11-16-name-typing/3.jpg", say: "Type your name" },
      { img: "guides/2026-11-16-name-typing/4.jpg", say: "Tap Submit" },
      { img: "guides/2026-11-16-name-typing/6.jpg", say: "Tap the Tap Lights link" },
      { img: "guides/2026-11-16-name-typing/7.jpg", say: "Tap Keyboard" }
    ]
  },
  {
    id: "2026-11-11-teach-your-monster",
    title: "Log in to Teach Your Monster",
    date: "2026-11-11",
    practice: "login-practice.html",
    steps: [
      { img: "guides/classlink.jpg", say: "Open Classlink" },
      { img: "guides/2026-11-11-teach-your-monster/1.jpg", say: "Tap Google Classroom" },
      { img: "guides/2026-11-11-teach-your-monster/2.jpg", say: "Tap Technology" },
      { img: "guides/2026-11-11-teach-your-monster/3.jpg", say: "Tap Player login" },
      { img: "guides/2026-11-11-teach-your-monster/4.jpg", say: "Tap the box" },
      { img: "guides/2026-11-11-teach-your-monster/5.jpg", say: "Tap your name" },
      { img: "guides/2026-11-11-teach-your-monster/6.jpg", say: "Type your teacher's letter" },
      { img: "guides/2026-11-11-teach-your-monster/7.jpg", say: "Tap Login" },
      { img: "guides/2026-11-11-teach-your-monster/8.jpg", say: "Tap Monster to Read" },
      { img: "guides/2026-11-11-teach-your-monster/9.jpg", say: "Tap your monster. NOT Practice" }
    ]
  },
  {
    id: "2026-11-11-seesaw",
    title: "How to open Seesaw",
    date: "2026-11-11",
    steps: [
      { img: "guides/classlink.jpg", say: "Open Classlink" },
      { img: "guides/2026-11-11-seesaw/1.jpg", say: "Find the purple S" },
      { img: "guides/2026-11-11-seesaw/2.jpg", say: "Find the green robot" },
      { img: "guides/2026-11-11-seesaw/3.jpg", say: "Tap Start" }
    ]
  },
  {
    id: "2026-11-11-taplights",
    title: "How to open Tap Lights",
    date: "2026-11-11",
    steps: [
      { img: "guides/classlink.jpg", say: "Open Classlink" },
      { img: "guides/2026-11-11-taplights/1.jpg", say: "Tap Google Classroom" },
      { img: "guides/2026-11-11-taplights/2.jpg", say: "Tap Technology" },
      { img: "guides/2026-11-11-taplights/3-full.jpg", say: "Tap the stars" },
      { img: "guides/2026-11-11-taplights/4-v2.jpg", say: "Pick one", link: "https://sites.google.com/plsd.us/taplights-pkc/home" }
    ]
  },
  {
    id: "2026-11-11-typetastic",
    title: "How to open TypeTastic",
    date: "2026-11-11",
    steps: [
      { img: "guides/classlink.jpg", say: "Open Classlink" },
      { img: "guides/2026-11-11-typetastic/1.jpg", say: "Tap Google Classroom" },
      { img: "guides/2026-11-11-typetastic/2.jpg", say: "Tap Technology" },
      { img: "guides/2026-11-11-typetastic/3.jpg", say: "Tap TypeTastic" },
      { img: "guides/2026-11-11-typetastic/4.jpg", say: "Tap the red fox" },
      { img: "guides/2026-11-11-typetastic/5.jpg", say: "Pick a game" }
    ]
  },
  {
    id: "2026-11-11-infohio",
    title: "How to open INFOhio",
    date: "2026-11-11",
    steps: [
      { img: "guides/classlink.jpg", say: "Open Classlink" },
      { img: "guides/2026-11-11-infohio/1.jpg", say: "Tap Infohio" },
      { img: "guides/2026-11-11-infohio/2.jpg", say: "Tap Grades K-5" },
      { img: "guides/2026-11-11-infohio/3.jpg", say: "Scroll down" },
      { img: "guides/2026-11-11-infohio/4.jpg", say: "Tap the apple" },
      { img: "guides/2026-11-11-infohio/5.jpg", say: "Pick one" }
    ]
  },
  // {
  //   id: "2026-11-16-taplights",
  //   title: "How to open TapLights",
  //   date: "2026-11-16",
  //   steps: [
  //     { img: "guides/2026-11-16-taplights/1.jpg", say: "Tap Google Classroom" },
  //     { img: "guides/2026-11-16-taplights/2.jpg", say: "Tap TapLights" }
  //   ]
  // }
];
