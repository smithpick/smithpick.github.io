# Tech Board: notes for Claude

## Who and what
- Mr. Smith, kindergarten technology teacher. Moving from a travel cart to his own room with a Newline board.
- Teacher-only display board, projected in class. Replaces Classroomscreen.
- Live at https://smithpick.github.io (repo smithpick/smithpick.github.io, GitHub Pages from main, root).
- The smithpick org is his personal org, not the district's. No school name in the org name on purpose (may change positions).

## Project ledger
- Google Sheet "Tech Board Project Ledger", ID 1A_WV2cVxPLcna4PdZG8rXBI3eRj2CTDGuQBbsJu-4lw (his district Drive, not shared publicly).
- Use the project-ledger skill: read State at the start of a session, log ideas/issues/decisions/done as they happen, update State and add a Changes row at the end. Build state only, never student data.

## Rules
- Public repo and site. No student names, class lists, class codes, or student faces in screenshots. Teacher's own name and avatar: keep out where easy. Exception he asked for: avatar.png (MS tiger logo) next to the clock.
- Kid-facing visuals use real screenshots, not drawings. Kindergartners need to see the exact thing they tap. Exception he approved: the generic Seesaw "Tech Activity" card (guides/2026-11-11-seesaw/3.jpg).
- Low maintenance. Has to survive a low-prep week.
- No em dashes. Short labels. Big text for a projector.
- Work step by step. Don't rework finished parts unless asked. Commit and push after each change.
- Original login-steps.html and login-practice.html stay untouched.

## Files
- Favicon: avatar.png (his tiger) on index, keyboard and sub pages, plus apple-touch-icon for phone home screens. He picked it over an emoji.
- index.html: the board. Clock (compact, with his MS tiger avatar, avatar.png; tap the tiger for a 4 second celebration: big tiger, confetti, fanfare), home tiles under the clock (8 big buttons from tiles.js; redesign Dec 10, they replaced the big timer he never used), timer behind the Timer button in the top bar (opens full screen, Close timer; button shows time left while running; 1/2/3/5/10 min, +/-1, chime), weekly plan panel, steps viewer, guide viewer (Wall / Big; big round Back/Next arrows fixed bottom right for his high-mounted board, hidden in Edit, practice and keyboard; 9-10 steps go 5 per row, 11+ go 6 per row so the wall fits 720p; Edit button lets him tap steps to hide or show them, saved on that device only, remaining steps renumber), All pages list, backgrounds (Black + purple is default: avatar purple cards #2a0f58 / #391273 with white accents; Black + green still an option), Draw layer (pen/arrow/circle; its white bar uses fixed dark text so it reads in every theme), big Home button on full-screen pages. Next activity: anything opened from the weekly plan shows a yellow "Next: <label>" pill bottom right (above the arrows in guides) that jumps to the next plan item without going Home; links open in a new tab and the pill moves on; hidden on the last item, in Draw, keyboard, practice and Edit, and for things opened from All pages.
- tiles.js: home tiles, same every week. Classlink (show: full-screen guides/classlink.jpg), Classroom (guide 2026-12-10-classroom: Open Classlink, Tap Google Classroom, Tap Technology), INFOhio (guide), Tap Lights (guide; last step Pick one now has Open to https://sites.google.com/plsd.us/taplights-pkc/home), Keyboard (overlay), Typing Arcade (renamed from Tech Warmup Dec 11; type frame since Dec 11: opens his Google Site pkc-tech-warmup/home INSIDE the board in the steps viewer, so no tab flipping; small Open in new tab button bottom right as fallback; board buttons sit 62px up while framed so the arcade's 46px teacher push bar stays clear. Dec 11 test: Google Sites refused to connect inside the board. Never copy the arcade code into this public repo as is: it holds his demo code and the Control Form ID (anyone could push to kids' screens), plus Picker/Check-in/Log IDs. Fallback if Sites blocks framing: board-only copy that pushes through the PIN-protected Links web app; icon icons/typingarcade.png is his own app icon, shown with bare: true so no white backing; old icons/techwarmup.jpg unused), Headphones on / off (show: big green / red headphones emoji sign + words; placeholder until he sends a photo of the class headphones). Icons: icons/classlink.jpg, icons/infohio.png (cropped from classlink.jpg).
- plans.js: one block per week, keyed by that week's Monday (YYYY-MM-DD). Optional icon: "icons/name.png" (real app icon cropped from screenshots, rounded square) replaces the number. Board opens to the newest week that has started. Future weeks can be added ahead. Old weeks stay.
- guides.js: step guides. id format YYYY-MM-DD-name. Optional link on a step: its picture and an Open button open that page in a new tab (Slides open in present mode). Choice Board's Pick one step uses it. Optional practice: "page.html" adds a yellow Practice button on the guide and a Steps button on that page (Teach Your Monster uses login-practice.html). Images in guides/<guide id>/1.jpg, 2.jpg... Old guides stay and show in All pages.
- keyboard.html: projected Chromebook keyboard (lowercase keys, search key, Chromebook top row). Tap a key to light it orange (tap again to unlight, Clear resets). Typing on a real keyboard flashes that key. Opens as an overlay from anywhere: Keyboard button in the home top bar and next to Draw on guide/practice pages; Close keyboard returns to the same spot. Also works alone at smithpick.github.io/keyboard.html. Drawn, not a screenshot: he asked for it.
- Quick links (teacher only): Links button in the home top bar opens his list. Links live in HIS Google Sheet, read and written through an Apps Script web app (links-apps-script.gs, he deploys it). links-config.js holds only the web app URL. PIN checked server-side, remembered per device. + Add and Remove on the board write to the sheet, so every device sees the same list. Never put the links or the PIN in this public repo. Working: his Links sheet is "Tech Board Links" (Drive ID 1eVQZ_UmPXTiIcXCkkze_DHNmThjnQuvGJmCDIGcvb30, tab Links); Claude can add a row there with the Sheets connector when he asks.
- Class chips (plan card): today's classes as chips above the week list (start time, teacher, team color dot; class in session lit, earlier ones faded). From his gradebook Config via the same Links web app (action=today in links-apps-script.gs, GRADEBOOK_ID set in his copy only; reads ONLY Weeks, Plan, MD Plan, Config, never writes). The list under the chips is still this week's plans.js list (guides matter most to him). He tried a Planner-activities view with day arrows and didn't want it; removed. No chips if the web app isn't set up or no PIN on that device. Never touch his gradebook project or its doGet (it serves his phone app with student data, access MYSELF).
- sub.html, sub-note.pdf, sub-qr.svg: printable half-sheet sub note with QR code to the board.
- Google Slides links auto-open in present mode.

## Building a guide
- He uploads screenshots and says what kids tap.
- All app guides start from Classlink (kids get there on their own). Google Classroom based guides start "Tap Google Classroom", "Tap Technology", then Quick Links.
- Shared first step: guides/classlink.jpg, "Open Classlink". His full Classlink page (teacher view, staff apps left in because he wants the full screen), Frontline tooltip removed and the Google Classroom / Seesaw labels rebuilt. It is step 1 of all five guides; new guides start with it too.
- Google Classroom screenshots (from Nov 13 on): keep most of the Classroom screen so kids see where they are; mark the tap target with a big orange arrow (white outline) plus an orange box instead of cropping tight. He said teacher-only Classroom UI (banner edit/info buttons, New announcement, Repost, Quick Links X's) can stay; don't spend time removing it.
- Crop to what kids need. If an icon sits in a different place for kids, crop tight to the icon only.
- Box tap targets in orange (#ff7a00 style rounded box). A big orange arrow is fine for "Scroll down".
- Cover teacher-only UI (remove buttons, tooltips, gradebook stats) with plain background.
- Kid-friendly words: "Tap the apple", "Find the purple S", "Find the green robot", "Pick one".
- Test in Playwright (Wall and Big, desktop and phone), then push.

## Current guides
- Log in to Teach Your Monster (10 steps: Open Classlink full page, original login page images, then Monster to Read tile, then your monster, NOT Practice)
- How to open INFOhio (Open Classlink, Infohio tile, Grades K-5, Scroll down, Tap the apple, Pick one)
- How to open TypeTastic (Open Classlink, Classroom, Technology, Quick Links TypeTastic, red fox, Pick a game)
- How to open Tap Lights (Open Classlink, Classroom, Technology, Tap the stars (full Classroom screen, 3-full.jpg), Pick one (new 14-tile Tap Lights home, 4-v2.jpg, Nov 18))
- Name Typing and Tap Lights (guide id 2026-11-16-name-typing; 9 steps: Open Classlink, Classroom, Technology, Tap Google Forms, Tap the box (email checkbox), Type your name, Tap Submit, Tap the Tap Lights link (form's confirmation message links to Tap Lights), Tap Keyboard (new Tap Lights home screen, other tiles dimmed). Closing the form tab was too hard for K on Nov 16, so the form's done page now carries the next link instead. Form pictures: his bookmarks bar and email covered.)
- Choice Board (2026-11-23-choice-board: Open Classlink, Classroom, Technology, Tap the Choice Board (Slides card in a Classroom post), Pick one (the choice slide))
- Switch tabs (2026-11-24-switch-tabs: Look at the tabs at the top (tab row boxed), Tap the name. NOT the X (Classroom tab name boxed, X left outside the box). From his form screenshot, bookmarks covered. Kids struggled with tab X on Nov 16.)
- Key Practice (2026-11-30-key-practice: Open Classlink, Classroom, Technology, Tap Key Practice (Google Sites card in a Classroom post; step has link https://sites.google.com/plsd.us/key-practice/home so Open launches it). In-game steps are in the separate How to play Key Practice guide. Kid flow: name + Start, pick a key (Space, Backspace, Shift, Escape, Full Screen, Play All), 5 questions each, star results, end screen 'Show Mr. Smith!', teacher holds done 1.5 s to reset.)
- How to play Key Practice (2026-11-30-how-to-play-key-practice, 11 steps: Type your name, Tap Start, Tap Play All, Tap between the words, Press the space bar, Tap Next key, Press backspace, Hold shift. Press the letter (cat, not his name), Press esc, Press the full screen key, Show Mr. Smith!. His name, teacher skip, 'hold: done' and the Sites edit pencil covered. Used 11 of the 18 screenshots; Great job / You did screens after Space left out on purpose.)
- Tech Warmup (2026-12-07-tech-warmup: Open Classlink, Classroom, Technology, Tap the link (Classroom card shows a plain 'Link' title for now; he chose to use it as is; swap the screenshot if the card later shows 'Tech Warmup'). Open button launches the site.)
- How to open Seesaw (Open Classlink, purple S, green robot, Tap Start on generic card)

## Weekly plan
- Week of Nov 9, 2026: Dance Slides, Teach Your Monster, Login Practice, Classroom, TapLights.
- Week of Nov 16, 2026: Alphatrain Story (Vooks read aloud, he projects), Name Typing and Tap Lights (one guide, ends in Tap Lights). Board switches on Monday Nov 16.
- Week of Nov 23, 2026: Choice Board (opens the Choice Board guide; turkey icon cropped from his slide). Slide link: https://docs.google.com/presentation/d/19czg1aMIvAXk5d72q3IF7mgucqQdpOa36Fav-xCBa2I/present?slide=id.cb_slide Choices: Teach Your Monster, Tap Lights, PBS Kids, Typetastic, Once Upon a Farm, Turkey Feathers. Also Switch tabs (added Nov 24).
- Week of Nov 30, 2026: Baker Backspace (read-aloud book, Google Slides, present mode), Key Practice (opens the Key Practice guide; its Open button launches the site, which is also his demo site with a code). How to play Key Practice taken off the plan Dec 1: game changed (no Play All or full screen key; added Enter and a Stop screen) and he demos it live instead.
- Week of Dec 7, 2026: Tech Warmup (opens the Tech Warmup guide; last step's Open launches https://sites.google.com/plsd.us/pkc-tech-warmup), INFOhio (opens the How to open INFOhio guide). A Tech Warmup site plan item was added then removed Dec 10; the site lives on the Tech Warmup home tile instead.

## Open items
- Class chips: waiting on him to paste the updated links-apps-script.gs, set GRADEBOOK_ID, and deploy a new version. Not confirmed on the real board yet.
- Typing Arcade in the board: tested Dec 11, Google Sites 'refused to connect' inside the board. He said HOLD on the board-only copy. Tile still type frame (shows the error; Open in new tab works) until he decides.
- Headphones tiles: placeholder emoji until he sends a photo of the class headphones.
- Sub access: he can't share his Newline password. Check whether the board's built-in browser works without login; if so bookmark the site. Phone + QR is the fallback.
- After the move: confirm Pages serves at smithpick.github.io, regenerate sub-qr.svg and sub-note.pdf with that URL, update README links.
