/* =====================================================================
   ALL THE WORDS, PHOTOS AND SETTINGS FOR THE BIRTHDAY SITE
   ---------------------------------------------------------------------
   You can edit anything in this file safely:
   - Change the text between the quotes "like this".
   - Keep the commas at the end of each line.
   - To add a photo: put the file in  site/assets/img/  and add a line
     to the "photos" list below.
   Everything else (animations, music, effects) lives in main.js.
   ===================================================================== */

window.BIRTHDAY = {
  name: "Pradnya",          // shown in big letters
  initial: "P",             // on the envelope's wax seal
  from: "Anil",             // your name, signs the letter
  birthdayText: "9 December",

  // The surprise stays locked behind a countdown until this moment.
  // Format: year-month-dayThour:minute:second+timezone (India = +05:30)
  // While testing, add  ?preview  to the end of the link to skip it.
  unlockAt: "2026-12-09T00:00:00+05:30",

  // Secret code she types to open it. Leave "" for no code.
  passcode: "",
  passcodeHint: "Hint: ask the person who sent you this link 😉",

  candles: 5,               // candles on the cake (1–7 looks best)

  // Song: put an MP3 at site/assets/music/song.mp3
  // If the file is missing, a soft music-box "Happy Birthday" plays instead.
  music: "assets/music/song.mp3",

  // WhatsApp "reply to me" button at the very end.
  // Your number with country code, digits only, e.g. "919876543210". "" hides it.
  whatsappNumber: "",
  whatsappMessage: "I just opened my birthday surprise 🥹 Thank you!",

  /* ---------------- The story part ---------------- */

  gate: {
    tag: "psst… a little note for you",
    title: "Hey Pradnya",
    text: "Someone made something special for you.",
    prompt: "Enter the secret code",
  },

  countdown: {
    title: "Not yet, birthday girl!",
    text: "Your surprise unlocks in",
    note: "Come back at midnight",
  },

  ready: {
    title: "Ready to open it?",
    yes: "Yes!",
    no: "No",
    noLines: ["Nope, not an option", "Try again 😜", "Nice try!", "Wrong button, cutie", "Still no? 🙃"],
  },

  party: {
    darkTag: "shhh…",
    darkTitle: "The room is waiting for you.",
    darkText: "Someone left the lights off on purpose.",
    steps: ["Turn on the lights", "Play the music", "Decorate the room", "Release the balloons", "One more surprise…"],
    cardTitle: "Happy Birthday",
    cardText: "A tiny celebration made with a lot of love.",
  },

  // Pop-the-balloons game (before the cake). One word hides in each balloon.
  pop: {
    tag: "wait, one more thing…",
    title: "Pop all 4 balloons",
    hint: "Tap each balloon",
    words: ["You", "are", "so", "special"],
    line: "…and today is all about you 💖",
    button: "Now, make a wish 🎂",
  },

  wish: {
    title: "Close your eyes…",
    text: "Hold the button and make a wish. Don't tell anyone (except maybe me).",
    holdLabel: "hold to wish",
    blowTitle: "Now blow out the candles!",
    blowText: "Blow into your phone's mic, or tap each flame.",
    doneTag: "yay!",
    doneText: "I hope every wish you just made comes true.",
  },

  letter: {
    tag: "you've got mail",
    greeting: "Dear Pradnya,",
    paragraphs: [
      "Happy birthday to the one person who knows all my stories — the good ones, the silly ones, and the ones I'd never tell anyone else.",
      "Thank you for every long talk, for laughing at my worst jokes, and for always telling me the truth when I needed to hear it. You make ordinary days feel lighter just by being in them.",
      "I hope this year brings you everything you quietly wish for — good health, big wins, peaceful mornings, and plenty of reasons to laugh that laugh of yours.",
      "Wherever life takes us, I'm always just one call away. Always.",
    ],
    signoff: "Happy birthday, bestie.",
  },

  /* ---------------- The memory page ---------------- */

  hero: {
    tag: "it's your special day",
    text: "Today the whole world pauses for a moment, just to celebrate you.",
    photo: "assets/img/20220503-133205-cutout.png",   // cut-out photo at the top ("" = cat only)
  },

  // Photo album (polaroid stack). Order = the order she swipes through them.
  photos: [
    { src: "assets/img/e44d14d28386eecbcfaa59496a9150db.jpg", caption: "That smile ☀️" },
    { src: "assets/img/20220514-140637.jpg", caption: "College girl era 🎓" },
    { src: "assets/img/20220514-141143.jpg", caption: "Backpack & big dreams" },
    { src: "assets/img/img-20260121-153714.jpg", caption: "Study mode: ON 📚" },
    { src: "assets/img/img-20260510-132607.jpg", caption: "Deadline face" },
    { src: "assets/img/img-20260510-160326.jpg", caption: "This face 😂" },
    { src: "assets/img/img-20260510-160331.jpg", caption: "Lost in her playlist 🎧" },
    { src: "assets/img/img-20260528-133809.jpg", caption: "Caught smiling" },
    { src: "assets/img/img-20260601-183141.jpg", caption: "Pretending to study 😌" },
    { src: "assets/img/img-20260608-140050.jpg", caption: "That smug smile" },
    { src: "assets/img/snapchat-635325656.jpg", caption: "Library vibes" },
    { src: "assets/img/snapchat-381104546.jpg", caption: "Her day ✨" },
    { src: "assets/img/snapchat-1171445065.jpg", caption: "Office girl now 💼" },
    { src: "assets/img/still-snapchat-425883417.jpg", caption: "Mirror, mirror 🤳" },
    { src: "assets/img/still-snapchat-1320211197.jpg", caption: "Salon day glow 💇‍♀️" },
    { src: "assets/img/still-snapchat-121791900.jpg", caption: "Saree look 🥻" },
    { src: "assets/img/still-snapchat-2095732549.jpg", caption: "Gym, but make it saree" },
    { src: "assets/img/still-snapchat-900457121.jpg", caption: "Late-night vibes 🌙" },
    { src: "assets/img/img-20261024-172518.jpg", caption: "Video-call queen 📱" },
    { src: "assets/img/file-0000000002e482118c5bba7b20d647e7.jpg", caption: "Main character energy" },
    { src: "assets/img/file-00000000a53c821195f65244ffa77714.jpg", caption: "Vintage queen 📻" },
    { src: "assets/img/file-00000000e80c8211b054ea5ff26bbd4f.jpg", caption: "Simply gorgeous 💛" },
  ],

  // Video reel ("Little moments"). Tap = full screen with sound, like stories.
  videos: [
    { src: "assets/video/snapchat-1320211197.mp4", poster: "assets/video/posters/snapchat-1320211197.jpg", caption: "Salon day 💇‍♀️" },
    { src: "assets/video/snapchat-425883417.mp4", poster: "assets/video/posters/snapchat-425883417.jpg", caption: "Mirror selfie queen" },
    { src: "assets/video/snapchat-566997137.mp4", poster: "assets/video/posters/snapchat-566997137.jpg", caption: "Office mirror moment" },
    { src: "assets/video/snapchat-121791900.mp4", poster: "assets/video/posters/snapchat-121791900.jpg", caption: "Saree look 🥻" },
    { src: "assets/video/snapchat-2095732549.mp4", poster: "assets/video/posters/snapchat-2095732549.jpg", caption: "Gym? In a saree? Iconic." },
    { src: "assets/video/snapchat-153834384.mp4", poster: "assets/video/posters/snapchat-153834384.jpg", caption: "Pure chaos 😂" },
    { src: "assets/video/snapchat-900457121.mp4", poster: "assets/video/posters/snapchat-900457121.jpg", caption: "Late-night vibes 🌙" },
    { src: "assets/video/snapchat-1646001937.mp4", poster: "assets/video/posters/snapchat-1646001937.jpg", caption: "One more memory" },
  ],

  // "Our story" timeline. Change the years, titles and text to your real memories.
  // "photo" is optional.
  story: [
    { when: "The beginning", title: "The day we met", text: "Two strangers, one random conversation, and somehow it never stopped.", photo: "assets/img/the-day-we-met.jpg" },
    { when: "Soon after", title: "Officially best friends", text: "The moment I realised you were stuck with me for life.", photo: "assets/img/officially-best-friends.jpg" },
    { when: "Library days", title: "Study partners", text: "Long hours, too many notes, headphones on — and somehow always laughing.", photo: "assets/img/img-20260601-183132.jpg" },
    { when: "Every day", title: "Through everything", text: "Good days, bad days, and every random conversation in between.", photo: "assets/img/img-20260528-133809.jpg" },
    { when: "Today ✨", title: "Your birthday", text: "Celebrating the wonderful person you are, and everything you're still becoming." },
  ],

  // "Our friendship, Wrapped" cards (like Spotify Wrapped). Make them funny and true!
  wrapped: [
    { label: "Years of putting up with me", value: "∞", note: "and counting" },
    { label: "Inside jokes nobody else gets", value: "999+", note: "we lost count" },
    { label: "Times you said \"5 minutes, I'm coming\"", value: "1,000", note: "it was never 5 minutes" },
    { label: "Late-night talks that fixed everything", value: "Too many", note: "worth every lost hour of sleep" },
    { label: "Days you were the main character", value: "365", note: "no breaks, no notes" },
  ],

  // Flip cards — each one hides a little wish.
  wishes: [
    "May your day be full of laughter, cake, and small moments that feel unforgettable.",
    "May this year be kind to you, the way you are kind to everyone.",
    "May all your hard work finally pay off — big time.",
    "May you always have people who love you as much as I do (good luck finding them 😌).",
    "May you never stop being exactly you.",
  ],

  openWhen: [
    { title: "Open when you're sad", message: "Hey. It's okay to have a bad day — you don't have to be strong every minute. Call me and we'll talk nonsense until you laugh. This feeling is temporary. You are not." },
    { title: "Open when you miss me", message: "Scroll back up to the photos. I'm probably missing you too, so text me \"hi\" right now. Yes, right now." },
    { title: "Open when you need a laugh", message: "Fun fact: your laugh is so ridiculous that everyone around you starts laughing too. Go find a mirror and try not to smile. I'll wait. 😄" },
    { title: "Open when you doubt yourself", message: "Read this slowly: you are kind, you are smart, you are brave, and you are so much more than enough. I've seen it every single day." },
  ],

  reasons: [
    "You listen, even when I talk way too much.",
    "You never judge — you just understand.",
    "You remember the tiny things nobody else notices.",
    "Your laugh is the most contagious thing on earth.",
    "You tell me the truth, even when it's hard.",
    "You're the first person I want to tell good news to.",
    "You've stayed through every version of me.",
    "You make the simplest plans feel like the best ones.",
    "You're so much stronger than you think.",
    "You're simply the best. No competition.",
  ],

  // "How well do you know me?" quiz. "answer" is the number of the right option (0 = first).
  quiz: [
    { q: "What is my lucky number?", options: ["7", "21", "57", "99"], answer: 2 },
    { q: "What do I order when we go out to eat?", options: ["Pizza", "Biryani", "Whatever Pradnya likes — the same food 😄", "Momos"], answer: 2 },
    { q: "Who is always late?", options: ["Me", "You", "Both of us", "We don't talk about it"], answer: 1 },
    { q: "Who said sorry first after our last fight?", options: ["Me, obviously", "You", "Nobody — we just forgot", "The cat"], answer: 0 },
    { q: "My favourite thing about you?", options: ["Your laugh", "Your kindness", "Your craziness", "All of the above"], answer: 3 },
  ],

  gifts: [
    { label: "Gift 1", message: "A promise: one full day of whatever YOU want to do. No complaints from me. 🤝" },
    { label: "Gift 2", message: "Unlimited free advice, valid forever. (Quality not guaranteed.) 😌" },
    { label: "Gift 3", message: "Me, as your best friend, for life. No returns or exchanges accepted. 💛" },
  ],

  scratch: {
    title: "Scratch to reveal your real gift",
    reveal: "A birthday treat at your favourite place — on me! 🍰",
  },

  card: {
    photo: "assets/img/file-00000000e80c8211b054ea5ff26bbd4f.jpg",   // the main poster photo
    frontLine: "Happy Birthday",
    insideTitle: "To my favourite human,",
    insideText: "May this year be as beautiful, kind and bright as you are. Keep shining, keep laughing, and never stop being exactly you.",
  },

  // Tap the little cat at the top of the memory page 5 times to find this.
  secret: {
    title: "You found the secret! 🤫",
    message: "Confession: I planned this surprise for days, and I'd happily do it a hundred more times for you.",
  },

  finale: {
    title: "Happy Birthday,",
    line: "Here's to you, to us, and to many more birthdays together.",
  },
};
