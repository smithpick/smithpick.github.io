// Home screen tiles (the big buttons under the clock). Same every week.
// type: "guide" opens a step guide, "link" opens a page in a new tab,
// "frame" opens the page inside the board (Home comes back, small Open in new tab button if the site will not load inside),
// "dash" opens a board page full screen with only Home (Typing Arcade dashboard),
// "keyboard" opens the projected keyboard, "show" fills the screen with a picture (img) or a big sign (emoji + color).
// bare: true shows the icon as is (no white backing), for icons that already have their own rounded frame.
// Public repo: no student names in pictures.

const TILES = [
  { label: "Classlink",      type: "show",  icon: "icons/classlink.jpg", img: "guides/classlink.jpg", say: "Classlink" },
  { label: "Classroom",      type: "guide", icon: "icons/classroom.png", guide: "2026-12-10-classroom" },
  { label: "INFOhio",        type: "guide", icon: "icons/infohio.png",   guide: "2026-11-11-infohio" },
  { label: "Tap Lights",     type: "guide", icon: "icons/taplights.png", guide: "2026-11-11-taplights" },
  { label: "Keyboard",       type: "keyboard" },
  { label: "Typing Arcade",  type: "dash",   icon: "icons/typingarcade.png", bare: true, url: "arcade.html" },
  { label: "Headphones on",  type: "show",  emoji: "\u{1F3A7}", color: "#4cc96a", say: "Headphones on" },
  { label: "Headphones off", type: "show",  emoji: "\u{1F3A7}", color: "#ff6b6b", say: "Headphones off" }
];
