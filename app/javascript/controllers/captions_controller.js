import { Controller } from "@hotwired/stimulus"

// Free caption generator: no AI, no API key, nothing leaves the browser.
// Captions are built from hand-written lines. {place} and {color} are filled in
// only when the person provides them.

const VIBES = {
  soft: {
    label: "Soft",
    emoji: [ "🤍", "🌷", "☁️", "✨" ],
    lines: [
      "Soft days, slow mornings.",
      "Gentle on purpose.",
      "Quiet joy looks good on me.",
      "Small moments, big feelings.",
      "Letting things be easy.",
      "Peace is the whole point.",
      "Warm light, warm heart.",
      "Not rushing anything today.",
      "A little softer, a lot happier.",
      "Collecting the calm ones.",
      "Easy like a Sunday.",
      "Staying kind to myself."
    ],
    place: [
      "Soft days in {place}.",
      "{place} is feeling gentle.",
      "Slow mornings, {place} edition."
    ]
  },
  clean: {
    label: "Clean girl",
    emoji: [ "🤍", "🧴", "✨", "🫶" ],
    lines: [
      "Effortless is the goal.",
      "Simple, polished, done.",
      "Less noise, more glow.",
      "Neutral palette, bright mood.",
      "Minimal effort, maximum glow.",
      "Slicked back and set for the day.",
      "Fresh, clean, unbothered.",
      "Keeping it simple and keeping it good.",
      "Quiet luxury, loud confidence.",
      "Matcha, a good book and my own company.",
      "Put together, but make it easy.",
      "Good habits, good skin, good day."
    ],
    place: [
      "Clean and glowing in {place}.",
      "{place}, but make it effortless.",
      "Simple plans, {place}."
    ]
  },
  confident: {
    label: "Confident",
    emoji: [ "🔥", "😌", "👑", "💯" ],
    lines: [
      "Walk in like it's already mine.",
      "Not here to blend in.",
      "I know exactly who I am.",
      "Main character energy, no apologies.",
      "Bet on me, you'll win.",
      "Different level, same me.",
      "Do it with confidence or don't do it.",
      "They'll catch up eventually.",
      "Calm, cool and certain.",
      "Wearing confidence like it's custom.",
      "I showed up, so the room got better.",
      "Decided, and that's that."
    ],
    place: [
      "{place} looks better with me in it.",
      "Took over {place} for the day.",
      "{place}, I'm here."
    ]
  },
  funny: {
    label: "Funny",
    emoji: [ "😂", "💀", "🫠", "🤷" ],
    lines: [
      "Photo dump because my camera roll was full of this.",
      "I'd say I'm photogenic but the evidence is mixed.",
      "Posting this before I change my mind.",
      "Do not ask how many takes it was.",
      "My therapist said to put myself out there, so here I am.",
      "Looking this good should require a permit.",
      "Not a model, but I did stand very still.",
      "Caption pending, vibes confirmed.",
      "Out of the house and honestly shocked.",
      "Trust me, the other 40 pictures were worse.",
      "Dressed up, nowhere to be. Perfect.",
      "I look like I have my life together. Looks can lie."
    ],
    place: [
      "{place}, you're welcome.",
      "Went to {place} and all I got was this photo.",
      "{place} didn't ask for this but here we are."
    ]
  },
  mysterious: {
    label: "Mysterious",
    emoji: [ "🖤", "🌙", "👁️", "🕶️" ],
    lines: [
      "Some stories aren't told.",
      "You wouldn't understand, and that's okay.",
      "Quiet doesn't mean empty.",
      "More than meets the eye.",
      "Ask me later.",
      "Keep guessing.",
      "Not everything needs an explanation.",
      "Out of sight, never out of mind.",
      "Dark mood, bright plans.",
      "Say less. Know more.",
      "A little secret goes a long way.",
      "The details are mine to keep."
    ],
    place: [
      "{place} knows what happened.",
      "What happens in {place} stays in {place}.",
      "Somewhere in {place}."
    ]
  },
  sentimental: {
    label: "Sentimental",
    emoji: [ "🥹", "🤍", "📷", "🫶" ],
    lines: [
      "Grateful for every version of this year.",
      "Some days you just want to remember exactly like this.",
      "Good people make good memories.",
      "Look how far we've come.",
      "Life is made of moments like this one.",
      "I'd live this day again.",
      "Thankful for all of it, even the hard parts.",
      "Hold on to the people who feel like home.",
      "Time moves fast, so I took a picture.",
      "My heart is full.",
      "This one's for the memory box.",
      "Everything felt right for a minute."
    ],
    place: [
      "{place} will always feel like this.",
      "Leaving a piece of my heart in {place}.",
      "Memories made in {place}."
    ]
  },
  drake: {
    label: "Drake-style",
    emoji: [ "🦉", "🌙", "🥂", "💯" ],
    lines: [
      "Late nights, clear head, bigger plans.",
      "Quiet about it, loud on the results.",
      "Same circle, better year.",
      "Reflecting between the wins.",
      "The goal never changed, the budget did.",
      "Moving different because I decided to.",
      "Real ones know, the rest can watch.",
      "Too focused to celebrate loudly.",
      "Not the same as last year, and not done yet.",
      "Money's tight, standards aren't.",
      "Humble in public, hungry in private.",
      "They counted me out, I kept the receipts.",
      "Thinking out loud at 2 a.m.",
      "Said I'd make it, so I'm making it."
    ],
    place: [
      "Late night in {place}, thinking about the next move.",
      "{place} after midnight hits different.",
      "{place}, where the plan came together."
    ]
  }
}

const OCCASIONS = {
  trip: {
    label: "Trip",
    lines: [
      "Out of office, into the moment.",
      "Passport stamped, mind refreshed.",
      "Take me anywhere but my inbox.",
      "Found the view worth the flight.",
      "Collecting places, not things.",
      "Wish you were here, or at least tagged.",
      "Plans changed, memories upgraded."
    ],
    place: [
      "Take me back to {place}.",
      "{place} in my camera roll for life.",
      "Out of office in {place}."
    ]
  },
  night: {
    label: "Night out",
    lines: [
      "Night out, no regrets.",
      "Dressed up, going out, home late.",
      "Good music, good company, good night.",
      "The group chat made the plan.",
      "Lights low, spirits high.",
      "Out past my bedtime and it was worth it.",
      "Tonight was the plan."
    ],
    place: [
      "{place} after dark.",
      "Out in {place} and not going home yet.",
      "Night out in {place}."
    ]
  },
  because: {
    label: "Just because",
    lines: [
      "No reason, just felt like it.",
      "Posting because I can.",
      "Just a regular day with a good angle.",
      "Randomly happy.",
      "No occasion needed.",
      "Being here is enough."
    ],
    place: [
      "Just another day in {place}.",
      "Nothing special in {place}, and I love it."
    ]
  },
  update: {
    label: "Life update",
    lines: [
      "Quick life update: doing better than ever.",
      "New chapter, same me, better pages.",
      "Big things coming, more soon.",
      "Plot twist: it worked out.",
      "Starting something new and I'm excited.",
      "A lot has changed and I'm grateful for it.",
      "Hi, it's been a minute. Here's where I am."
    ],
    place: [
      "New chapter, new city: {place}.",
      "Update from {place}: all good."
    ]
  },
  dump: {
    label: "Photo dump",
    lines: [
      "Recent happenings, in no particular order.",
      "A little bit of everything lately.",
      "Camera roll cleanout.",
      "Swipe for the full story.",
      "Highlights from the last few weeks.",
      "The unfiltered recap.",
      "Pictures that didn't make the cut, until now."
    ],
    place: [
      "{place} photo dump, swipe through.",
      "Everything that happened in {place}."
    ]
  },
  milestone: {
    label: "Milestone",
    lines: [
      "Did it. Still processing.",
      "Years of work, one big moment.",
      "Proud of how far I've come.",
      "A big one for the books.",
      "Couldn't have done it without my people.",
      "Another level unlocked.",
      "Celebrating the work nobody saw."
    ],
    place: [
      "Made it happen in {place}.",
      "A big day in {place}."
    ]
  },
  birthday: {
    label: "Birthday",
    lines: [
      "Another trip around the sun, and I'm still shining.",
      "Birthday mode: on.",
      "New age, same energy, better taste.",
      "Cake first, questions later.",
      "Feeling grateful, feeling loved, feeling another year older.",
      "Birthday me is the best me.",
      "Level up, loading complete."
    ],
    place: [
      "Celebrating in {place}.",
      "Birthday in {place}, let's go."
    ]
  },
  outfit: {
    label: "Outfit / fit",
    lines: [
      "The fit did the talking.",
      "Dress for the mood you want.",
      "Fit check, passed.",
      "Got dressed, got confident.",
      "When the outfit comes together just right.",
      "Wearing the vibe today.",
      "If the fit works, the day works."
    ],
    place: [
      "Today's fit, brought to you by {place}.",
      "Fit check in {place}."
    ]
  }
}

const COLORS = {
  black: "Black", white: "White", cream: "Cream", brown: "Brown", red: "Red",
  pink: "Pink", blue: "Blue", green: "Green", yellow: "Yellow", orange: "Orange",
  purple: "Purple", denim: "Denim"
}

const COLOR_LINES = [
  "All {color} everything.",
  "{color}, because why not.",
  "{color} looks good on me.",
  "Mood: {color}.",
  "Can't go wrong with {color}.",
  "{color} on {color}, no notes.",
  "In my {color} era."
]

const GENERIC = [
  "This is the moment.",
  "Just me being me.",
  "Good vibes only.",
  "Caught in the moment.",
  "Today felt like this."
]

function shuffle(list) {
  const copy = list.slice()
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ copy[i], copy[j] ] = [ copy[j], copy[i] ]
  }
  return copy
}

export default class extends Controller {
  static targets = [ "vibes", "occasions", "colors", "place", "results", "list" ]

  connect() {
    this.vibe = null
    this.occasion = null
    this.color = null
    this.renderChips(this.vibesTarget, VIBES, "vibe")
    this.renderChips(this.occasionsTarget, OCCASIONS, "occasion")
    const colorEntries = {}
    Object.keys(COLORS).forEach((key) => { colorEntries[key] = { label: COLORS[key] } })
    this.renderChips(this.colorsTarget, colorEntries, "color")
  }

  renderChips(container, entries, field) {
    container.innerHTML = ""
    Object.keys(entries).forEach((key) => {
      const chip = document.createElement("button")
      chip.type = "button"
      chip.className = "cap-chip"
      chip.textContent = entries[key].label
      chip.addEventListener("click", () => {
        this[field] = this[field] === key ? null : key
        container.querySelectorAll(".cap-chip").forEach((el) => el.classList.remove("selected"))
        if (this[field]) chip.classList.add("selected")
      })
      container.appendChild(chip)
    })
  }

  generate() {
    const place = this.placeTarget.value.trim()
    const color = this.color ? COLORS[this.color] : null
    const vibe = this.vibe ? VIBES[this.vibe] : null
    const occasion = this.occasion ? OCCASIONS[this.occasion] : null

    // Build themed pools. Each pool is shuffled, then we deal from them in turn
    // so every choice the person made shows up in the results.
    const pools = []
    if (vibe) pools.push(shuffle(vibe.lines))
    if (occasion) pools.push(shuffle(occasion.lines))
    if (place) {
      const placeLines = []
      if (vibe) placeLines.push(...vibe.place)
      if (occasion) placeLines.push(...occasion.place)
      if (!vibe && !occasion) placeLines.push(...Object.values(VIBES).flatMap((v) => v.place))
      pools.push(shuffle(placeLines).map((line) => line.replaceAll("{place}", place)))
    }
    if (color) {
      pools.push(shuffle(COLOR_LINES).map((line) => line.replaceAll("{color}", color)))
    }
    if (!vibe) {
      // No vibe picked: mix a little of everything.
      const mixed = Object.values(VIBES).flatMap((v) => v.lines)
      pools.push(shuffle(mixed))
    }
    if (!occasion && !vibe) pools.push(shuffle(GENERIC))

    const target = 8
    const picked = []
    const seen = new Set()
    let guard = 0
    while (picked.length < target && guard < 500) {
      guard++
      let progressed = false
      for (const pool of pools) {
        if (picked.length >= target) break
        while (pool.length) {
          const line = pool.shift()
          if (!seen.has(line)) {
            seen.add(line)
            picked.push(line)
            progressed = true
            break
          }
        }
      }
      if (!progressed) break
    }

    const emojiSet = vibe ? vibe.emoji : [ "✨", "🤍", "📷", "🔥" ]
    const finals = shuffle(picked).map((line) => {
      return Math.random() < 0.5 ? `${line} ${emojiSet[Math.floor(Math.random() * emojiSet.length)]}` : line
    })

    this.renderResults(finals)
  }

  renderResults(captions) {
    this.listTarget.innerHTML = ""
    captions.forEach((text) => {
      const button = document.createElement("button")
      button.type = "button"
      button.className = "cap-option"
      const span = document.createElement("span")
      span.textContent = text
      const hint = document.createElement("small")
      hint.textContent = "Tap to copy"
      button.appendChild(span)
      button.appendChild(hint)
      button.addEventListener("click", () => this.copy(text, hint))
      this.listTarget.appendChild(button)
    })
    this.resultsTarget.classList.add("show")
    this.resultsTarget.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  async copy(text, hint) {
    try {
      await navigator.clipboard.writeText(text)
    } catch (e) {
      const area = document.createElement("textarea")
      area.value = text
      document.body.appendChild(area)
      area.select()
      try { document.execCommand("copy") } catch (err) { /* ignore */ }
      document.body.removeChild(area)
    }
    hint.textContent = "Copied"
    setTimeout(() => { hint.textContent = "Tap to copy" }, 1500)
  }
}
