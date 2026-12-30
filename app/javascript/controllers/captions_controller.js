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
    label: "Drake",
    emoji: [ "🦉", "🌙", "🥂", "💯" ],
    lines: [
      "Reflecting between the wins.",
      "Real ones know, the rest can watch.",
      "Too focused to celebrate loudly.",
      "Not the same as last year, and not done yet.",
      "Humble in public, hungry in private.",
      "They counted me out, I kept the receipts.",
      "Thinking out loud at 2 a.m."
    ],
    place: [
      "Late night in {place}, thinking about the next move.",
      "{place} after midnight hits different.",
      "{place}, where the plan came together."
    ]
  },
  scenery: {
    label: "Scenery",
    emoji: [ "🌅", "🌿", "🌊", "✨" ],
    lines: [
      "Golden hour did the work.",
      "The view needed no filter.",
      "Worth the walk.",
      "Quiet places, loud memories.",
      "Skies like this don't wait.",
      "Found the good light.",
      "Nature's best set design.",
      "Blue hour, full heart."
    ],
    place: [
      "The view in {place}.",
      "{place} in good light.",
      "Found this corner of {place}."
    ]
  },
  creative: {
    label: "Creative",
    emoji: [ "🎞️", "📷", "🎨", "✨" ],
    lines: [
      "Frame by frame.",
      "Made this one slowly.",
      "Shot it the way I saw it.",
      "Work in progress, always.",
      "Composition over everything.",
      "Light, shadow, repeat.",
      "A scene I couldn't leave alone.",
      "Notes from the editing room."
    ],
    place: [
      "Shot in {place}.",
      "Scouting {place}.",
      "A frame from {place}."
    ]
  },
  group: {
    label: "Group",
    emoji: [ "🫶", "👯", "🥂", "📸" ],
    lines: [
      "Better together, always.",
      "Full table, full hearts.",
      "Same crew, better stories.",
      "Group project, A+.",
      "My people, my favorite place.",
      "Everyone showed up and showed out.",
      "Core group, core memories.",
      "The squad is complete."
    ],
    place: [
      "The crew takes {place}.",
      "Everybody in {place}."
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
      "More soon.",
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
  food: {
    label: "Food / drinks",
    lines: [
      "Table for one, thank you.",
      "Good food, better company.",
      "Reservation made, standards high.",
      "Eat well, live well."
    ],
    place: [
      "Eating well in {place}.",
      "{place} on the menu."
    ]
  },
  back: {
    label: "Been a minute",
    lines: [
      "Been a minute, still got it.",
      "Missed me? Don't answer that.",
      "Gone quiet, not gone."
    ],
    place: [
      "Back from {place}.",
      "Resurfacing after {place}."
    ]
  },
  outfit: {
    label: "Outfit / fit",
    lines: [
      "The fit did the talking.",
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


// Miles's own captions. [text, vibes, occasions]. Empty list = fits anything.
const BANK = [
  [ "Better him than me", [ "funny", "mysterious" ], [] ],
  [ "Back by popular demand", [ "confident", "funny" ], [ "back", "dump" ] ],
  [ "Better and wiser", [ "sentimental", "confident" ], [ "birthday", "update" ] ],
  [ "Two birds one stone", [ "confident" ], [] ],
  [ "For the love of all things chrome", [ "confident" ], [ "because" ] ],
  [ "The road less traveled", [ "mysterious", "sentimental" ], [ "trip", "update" ] ],
  [ "Sundays best", [ "soft", "clean", "sentimental" ], [ "outfit" ] ],
  [ "Energy shifter", [ "mysterious", "confident" ], [] ],
  [ "Part of the game", [ "mysterious", "confident" ], [] ],
  [ "Boston's finest", [ "confident", "sentimental" ], [ "because", "outfit" ] ],
  [ "Birth of the cool", [ "confident" ], [ "birthday", "outfit" ] ],
  [ "Lisan Al Gaib", [ "mysterious" ], [] ],
  [ "Simple as that", [ "clean", "soft" ], [] ],
  [ "A beautiful mind", [ "sentimental", "confident" ], [] ],
  [ "Due at 11:59", [ "funny" ], [ "back", "milestone" ] ],
  [ "Too late to drop out", [ "funny", "confident" ], [ "milestone" ] ],
  [ "The question and the answer", [ "mysterious", "confident" ], [] ],
  [ "Layers on layers", [ "mysterious", "clean" ], [ "outfit", "dump" ] ],
  [ "Sun and rain", [ "sentimental", "soft" ], [ "dump", "trip" ] ],
  [ "Work hard, fit harder", [ "confident", "funny" ], [ "outfit" ] ],
  [ "Second to none", [ "confident" ], [ "milestone", "outfit" ] ],
  [ "It's nothing personal", [ "mysterious", "funny" ], [] ],
  [ "Keep the family close", [ "sentimental" ], [ "dump", "birthday" ] ],
  [ "Currently", [ "clean", "soft" ], [ "dump", "because" ] ],
  [ "Live and direct", [ "confident" ], [ "night", "update" ] ],
  [ "Thank me later", [ "confident", "funny" ], [] ],
  [ "Thank me now", [ "confident", "funny" ], [ "outfit", "dump" ] ],
  [ "Nothing was the same", [ "sentimental", "mysterious" ], [ "update", "milestone" ] ],
  [ "Not worried about fitting in when you're custom made", [ "confident" ], [ "outfit" ] ],
  [ "No rain, no flowers", [ "sentimental", "soft" ], [ "milestone", "update" ] ],
  [ "8 more than 92", [ "confident", "funny" ], [] ],
  [ "Water your flowers", [ "soft", "sentimental", "clean" ], [ "because", "update" ] ],
  [ "Thought it was luck, then I did it again", [ "confident" ], [ "milestone" ] ],
  [ "Used to this", [ "confident" ], [ "milestone", "night" ] ],
  [ "Euro stepping like Ginobili did", [ "funny", "confident" ], [ "trip" ] ],
  [ "Not new to this", [ "confident" ], [ "milestone", "night" ] ],
  [ "Burning bread like I'm making toast", [ "funny" ], [ "food", "because" ] ],
  [ "Au revoir", [ "funny", "mysterious" ], [ "trip", "night" ] ],
  [ "Ls come with a V", [ "funny" ], [ "milestone", "update" ] ],
  [ "Championship celebrations during regular season", [ "confident", "funny" ], [ "milestone", "night", "birthday" ] ],
  [ "Got a nice ring to it", [ "funny", "confident" ], [ "milestone", "update" ] ],
  [ "Put a ring on it", [ "funny", "confident" ], [ "milestone", "update" ] ],
  [ "Top striker like Mbappé", [ "confident", "funny" ], [ "outfit", "milestone" ] ],
  [ "Once in a lifetime, till I say I want it twice", [ "confident" ], [ "birthday", "milestone" ] ],
  [ "02", [ "mysterious" ], [] ],
  [ "Banners ready", [ "confident" ], [ "milestone", "birthday" ] ],
  [ "My life's a completed checklist", [ "confident" ], [ "milestone", "update" ] ],
  [ "How can I address you when you don't own property", [ "funny", "confident" ], [] ],
  [ "No secret", [ "mysterious", "confident" ], [] ],
  [ "With all due respect, my respect due", [ "confident" ], [] ],
  [ "Live a little", [ "soft", "sentimental", "funny" ], [ "night", "trip", "dump", "because" ] ],
  [ "I'd hate me too", [ "funny", "confident" ], [] ],
  [ "Keep it lowkey", [ "mysterious", "clean" ], [ "night", "because" ] ],
  [ "WWMD", [ "funny", "confident" ], [] ],
  [ "Homer hanging on my neck", [ "funny", "mysterious" ], [ "outfit" ] ],
  [ "Free throws", [ "funny", "confident" ], [] ],
  [ "To whom it may concern", [ "confident", "mysterious" ], [ "update", "milestone", "back" ] ],
  [ "I am > I was", [ "sentimental", "confident" ], [ "update", "milestone", "birthday" ] ],
  [ "Feelings mutual", [ "sentimental", "soft" ], [ "because", "dump" ] ],
  [ "Flights booked", [ "confident", "funny" ], [ "trip", "update" ] ],
  [ "Hazy", [ "mysterious", "soft" ], [ "night", "dump" ] ],
  [ "Phenom", [ "confident" ], [ "milestone", "outfit" ] ],
  // Fit / dump
  [ "Is my color", [ "confident" ], [ "outfit" ], "color" ],
  [ "Just so you know", [ "confident", "mysterious" ], [ "dump", "outfit", "update" ] ],
  [ "A gentle reminder", [ "soft", "clean" ], [ "dump", "outfit", "because" ] ],
  [ "Law of attraction", [ "confident", "soft" ], [ "outfit", "update", "dump" ] ],
  [ "Not an era, it's my life", [ "confident" ], [ "dump", "update", "outfit" ] ],
  [ "As good as it gets", [ "confident", "sentimental" ], [ "dump", "night", "trip" ] ],
  [ "Dress code", [ "confident", "clean" ], [ "outfit", "night" ] ],
  [ "Focus on me", [ "confident" ], [ "outfit", "birthday", "dump" ] ],
  [ "The main focus", [ "confident" ], [ "outfit", "milestone" ] ],
  [ "Memory haul", [ "sentimental" ], [ "dump", "trip" ] ],
  [ "Doing better", [ "sentimental", "confident" ], [ "update", "dump" ] ],
  [ "Doing well", [ "sentimental", "confident" ], [ "update", "dump" ] ],
  [ "Out of reach", [ "confident", "mysterious" ], [ "outfit", "night" ] ],
  [ "Welcome to my world", [ "confident", "mysterious" ], [ "dump", "update" ] ],
  // Brunch / lunch / drinks
  [ "Pour decisions", [ "funny" ], [ "food", "night" ] ],
  [ "Today's menu", [ "funny", "clean" ], [ "food" ] ],
  [ "Only shade I tolerate is shades of pink and green", [ "funny", "confident" ], [ "outfit" ] ],
  [ "On Wednesdays", [ "funny", "mysterious" ], [ "outfit", "because" ] ],
  [ "Pink tape", [ "funny", "mysterious" ], [ "outfit" ] ],
  [ "Red + white", [ "confident", "clean" ], [ "outfit" ] ],
  [ "Seeing green", [ "funny", "confident" ], [ "outfit" ] ],
  // Going out
  [ "Life is good, can't you tell?", [ "confident", "sentimental" ], [ "night", "trip", "birthday" ] ],
  // Travel
  [ "Here > there", [ "funny", "confident" ], [ "trip" ] ],
  [ "There > here", [ "funny", "confident" ], [ "trip" ] ],
  [ "Sincerely", [ "mysterious", "sentimental" ], [ "trip", "dump" ] ],
  [ "Lost files", [ "mysterious", "sentimental" ], [ "trip", "dump" ] ],
  [ "Going places", [ "confident" ], [ "trip", "update" ] ],
  [ "Just needed some space", [ "soft", "mysterious" ], [ "trip" ] ],
  [ "How's the view", [ "confident", "funny" ], [ "trip" ] ],
  [ "Working remote", [ "funny", "clean" ], [ "trip" ] ],
  [ "Why I haven't replied", [ "funny" ], [ "trip", "back" ] ],
  [ "Checked out", [ "funny", "mysterious" ], [ "trip" ] ],
  // Haven't posted / post and archive
  [ "Worth the wait", [ "confident" ], [ "back" ] ],
  [ "What you missed", [ "funny", "confident" ], [ "back", "dump" ] ],
  [ "Texts go green", [ "funny" ], [ "back", "trip" ] ],
  [ "Recap", [ "clean" ], [ "back", "dump" ] ],
  // Birthday
  [ "+1", [ "confident", "funny" ], [ "birthday" ] ],
  // Added from Miles's dump list
  [ "Quiet about it, loud on the results", [ "drake" ], [ "milestone" ] ],
  [ "Might delete later", [ "funny" ], [ "dump", "because", "night" ] ],
  [ "Eyes up here", [ "funny", "confident" ], [ "outfit", "dump" ] ],
  [ "However you want to frame it", [ "confident", "creative" ], [ "dump", "outfit", "update" ] ],
  [ "My pleasure", [ "confident", "funny" ], [ "outfit", "dump" ] ],
  [ "Didn't do much", [ "funny", "soft" ], [ "dump", "because" ] ],
  [ "Nothing much. What's up with you?", [ "funny" ], [ "dump", "because" ] ],
  [ "Class act", [ "confident", "clean" ], [ "outfit", "night" ] ],
  [ "Bits of life", [ "soft", "creative", "sentimental" ], [ "dump" ] ],
  [ "Made you look", [ "funny", "confident" ], [ "outfit", "dump" ] ],
  [ "Proof of existence", [ "funny", "creative" ], [ "dump", "back" ] ],
  [ "Too good to gatekeep", [ "confident", "funny" ], [ "dump", "food", "trip" ] ],
  [ "The usual", [ "clean", "funny" ], [ "because", "food", "dump" ] ],
  [ "Change of scenery", [ "scenery", "soft" ], [ "trip", "update" ] ],
  [ "Out and about", [ "soft", "funny" ], [ "because", "dump", "night" ] ],
  [ "My camera roll", [ "creative", "funny" ], [ "dump" ] ],
  [ "Photo buffet", [ "funny", "creative" ], [ "dump", "food" ] ],
  [ "Random but me", [ "funny", "soft" ], [ "dump", "because" ] ],
  [ "Random but mine", [ "funny", "soft" ], [ "dump", "because" ] ],
  [ "Exactly where I want to be", [ "sentimental", "confident", "scenery" ], [ "trip", "update", "because" ] ],
  [ "Different air", [ "scenery", "soft" ], [ "trip" ] ],
  [ "Just me", [ "clean", "mysterious" ], [ "because", "outfit" ] ],
  [ "Nothing to explain", [ "mysterious", "confident" ], [ "because", "outfit", "update" ] ],
  [ "The world is yours", [ "confident", "sentimental" ], [ "trip", "milestone" ] ],
  [ "Here and there", [ "scenery", "funny" ], [ "trip", "dump" ] ],
  [ "Don't mind me", [ "funny", "mysterious" ], [ "dump", "because", "outfit" ] ],
  [ "Party of one", [ "funny", "clean" ], [ "food", "because", "trip" ] ],
  [ "Party of X", [ "group", "funny" ], [ "night", "food", "trip", "birthday" ] ],
  [ "Staying in", [ "soft", "clean" ], [ "because" ] ],
  [ "Flower child", [ "soft", "scenery", "creative" ], [ "because", "outfit", "trip" ] ],
  [ "This season", [ "clean", "confident" ], [ "outfit", "update" ] ],
  [ "Middle of the ocean", [ "scenery", "mysterious" ], [ "trip" ] ],
  [ "Mindful of it all", [ "soft", "sentimental" ], [ "because", "update", "trip" ] ],
  // Group / scenery / creative
  [ "Made it out the group chat", [ "group", "funny" ], [ "trip", "night" ] ],
  [ "Better together", [ "group", "sentimental" ], [ "dump", "birthday", "trip", "night" ] ],
  [ "Core group", [ "group", "sentimental" ], [ "dump", "birthday" ] ],
  [ "Same crew, new city", [ "group" ], [ "trip", "night" ] ],
  [ "Full table", [ "group", "sentimental" ], [ "food", "birthday" ] ],
  [ "Keep the circle small", [ "group", "mysterious" ], [ "dump", "night", "birthday" ] ],
  [ "Golden hour", [ "scenery", "soft" ], [ "trip", "because", "dump" ] ],
  [ "Frame by frame", [ "creative" ], [ "dump", "update" ] ],
  [ "Behind the lens", [ "creative" ], [ "dump", "update", "trip" ] ],
  [ "Light and shadow", [ "creative", "mysterious" ], [ "dump", "because" ] ],
  // Drake-inspired: song titles from Miles's replays plus original one-liners (no lyrics).
  [ "Bahamas Promises", [ "drake" ], [ "trip", "update" ] ],
  [ "Away From Home", [ "drake" ], [ "trip", "back" ] ],
  [ "Get Along Better", [ "drake" ], [ "because", "dump" ] ],
  [ "Family Matters", [ "drake" ], [ "birthday", "dump" ] ],
  [ "Meltdown", [ "drake" ], [ "night", "funny" ] ],
  [ "Small Town Fame", [ "drake" ], [ "update", "milestone" ] ],
  [ "What Did I Miss", [ "drake" ], [ "back", "dump" ] ],
  [ "The Ride", [ "drake" ], [ "trip", "night", "because" ] ],
  [ "Middle of the Ocean", [ "drake" ], [ "trip", "because" ] ],
  [ "Tried Our Best", [ "drake" ], [ "update", "dump" ] ],
  [ "It's Up", [ "drake" ], [ "milestone", "night" ] ],
  [ "Pipe Down", [ "drake" ], [ "night", "outfit" ] ],
  [ "Over My Dead Body", [ "drake" ], [ "milestone", "outfit" ] ],
  [ "Lord Knows", [ "drake" ], [ "update", "milestone" ] ],
  [ "Crying in Chanel", [ "drake" ], [ "outfit", "night" ] ],
  [ "The Remorse", [ "drake" ], [ "back" ] ],
  [ "Amen", [ "drake" ], [ "milestone", "birthday" ] ],
  [ "Fountains", [ "drake" ], [ "trip", "because" ] ],
  [ "Keep the Family Close", [ "drake" ], [ "birthday", "dump" ] ],
  [ "Legend", [ "drake" ], [ "milestone", "birthday", "outfit" ] ],
  [ "Champagne Poetry", [ "drake" ], [ "night", "birthday", "food" ] ],
  [ "No Secret", [ "drake" ], [ "outfit", "update" ] ],
  [ "Push-Ups", [ "drake" ], [ "outfit", "because" ] ],
  [ "Glow", [ "drake" ], [ "outfit", "birthday", "dump" ] ],
  [ "Mothballs", [ "drake" ], [ "back" ] ],
  [ "8AM in Charlotte", [ "drake" ], [ "trip", "because" ] ],
  [ "Evil Ways", [ "drake" ], [ "night", "outfit" ] ],
  [ "Which One", [ "drake" ], [ "outfit", "night" ] ],
  [ "Greedy", [ "drake" ], [ "milestone", "food", "birthday" ] ],
  [ "Search and Rescue", [ "drake" ], [ "update", "back" ] ],
  [ "What Will Pluto Do", [ "drake" ], [ "because", "update" ] ],
  [ "Miss Me", [ "drake" ], [ "back", "trip" ] ],
  [ "CN Tower", [ "drake" ], [ "trip", "night" ] ],
  [ "30 for 30", [ "drake" ], [ "milestone", "update" ] ],
  [ "Nokia", [ "drake" ], [ "dump", "back" ] ],
  [ "Burning Bridges", [ "drake" ], [ "update" ] ],
  [ "Make Them Remember", [ "drake" ], [ "milestone", "update" ] ],
  [ "Whisper My Name", [ "drake" ], [ "night", "outfit" ] ],
  [ "Bees on the Table", [ "drake" ], [ "milestone" ] ],
  [ "Shebang", [ "drake" ], [ "night", "dump" ] ],
  [ "Make Them Pay", [ "drake" ], [ "milestone", "update" ] ],
  [ "Lil Birdie", [ "drake" ], [ "because", "dump" ] ],
  [ "National Treasures", [ "drake" ], [ "outfit", "milestone", "dump" ] ],
  [ "Dust", [ "drake" ], [ "back", "update" ] ],
  [ "Make Them Know", [ "drake" ], [ "milestone", "outfit" ] ],
  [ "Her Not There", [ "drake" ], [ "because", "dump" ] ],
  [ "Raining in Houston", [ "drake" ], [ "trip", "dump" ] ],
  [ "Georgia Interlude", [ "drake" ], [ "trip", "because" ] ],
  [ "Gimme a Hug", [ "drake" ], [ "birthday", "dump" ] ],
  [ "Poppy's Home", [ "drake" ], [ "birthday", "back" ] ],
  [ "Sneakin'", [ "drake" ], [ "night" ] ],
  [ "Free", [ "drake" ], [ "update", "trip" ] ],
  [ "Cold Shoulder", [ "drake" ], [ "outfit", "night" ] ],
  [ "Choosing Texas", [ "drake" ], [ "trip", "update" ] ],
  [ "Damage Done", [ "drake" ], [ "update", "back" ] ],
  [ "Circadian Rhythm", [ "drake" ], [ "night", "because" ] ],
  [ "Virginia Beach", [ "drake" ], [ "trip", "dump" ] ],
  [ "Brand New", [ "drake" ], [ "update", "outfit", "birthday" ] ],
  [ "The Calm", [ "drake" ], [ "because", "dump" ] ],
  [ "Uptown", [ "drake" ], [ "night", "outfit" ] ],
  [ "Whole Phase", [ "drake" ], [ "dump", "because" ] ],
  [ "Road Trips", [ "drake" ], [ "trip" ] ],
  [ "Fort Worth", [ "drake" ], [ "trip", "dump" ] ],
  [ "Outside", [ "drake" ], [ "night", "trip" ] ],
  [ "Quiet on the surface, loud in the ledger", [ "drake" ], [ "milestone", "update" ] ],
  [ "Eyes forward, circle tight", [ "drake" ], [ "dump", "update" ] ],
  [ "Reflecting, but never going backward", [ "drake" ], [ "update", "birthday" ] ],
  [ "Late nights built this early version of me", [ "drake" ], [ "night", "update" ] ],
  [ "Kept it simple and kept my word", [ "drake" ], [ "because", "update" ] ],
  [ "Home is wherever the people are", [ "drake" ], [ "trip", "dump", "birthday" ] ],
  [ "Made the distance look easy", [ "drake" ], [ "trip", "milestone" ] ],
  [ "Still here, still different", [ "drake" ], [ "back", "update" ] ],
  [ "I stay ready so I don't have to get ready", [ "drake" ], [ "outfit", "milestone" ] ],
  [ "Calm on the outside, calculating on the inside", [ "drake" ], [ "outfit", "night" ] ],
  [ "The people I keep close know the full story", [ "drake" ], [ "dump", "birthday" ] ],
  [ "Soft heart, sharp calendar", [ "drake" ], [ "because", "update" ] ],
  [ "Counting wins, not likes", [ "drake" ], [ "milestone", "back" ] ],
  [ "Aged well, never watered down", [ "drake" ], [ "birthday", "food", "night" ] ],
  [ "Straight, no chaser", [ "drake" ], [ "night", "food", "outfit" ] ],
  [ "Smooth on purpose", [ "drake" ], [ "outfit", "night", "because" ] ],
  [ "Proof I'm doing fine", [ "drake" ], [ "night", "food", "update" ] ],
  [ "On the rocks but I'm solid", [ "drake" ], [ "food", "night" ] ],
  [ "Different tempo, same rhythm", [ "drake" ], [ "update", "dump" ] ],
  [ "Thinking out loud after midnight", [ "drake" ], [ "night", "because" ] ],
  [ "They can wait for the recap", [ "drake" ], [ "back", "dump" ] ],
  [ "Built this one slow", [ "drake" ], [ "milestone", "update" ] ],
  [ "Right place, right people, right time", [ "drake" ], [ "night", "trip", "birthday" ] ],
  [ "Earned the quiet", [ "drake" ], [ "because", "trip", "back" ] ],
  // More from Miles
  [ "As usual", [ "clean", "funny" ], [ "because", "dump", "food" ] ],
  [ "Per usual", [ "clean", "funny" ], [ "because", "dump", "food" ] ],
  [ "Whatever", [ "funny", "mysterious" ], [ "because", "outfit" ] ],
  [ "Too bad", [ "funny", "confident" ], [ "outfit", "night" ] ],
  [ "You see it", [ "confident", "mysterious" ], [ "outfit", "dump" ] ],
  [ "Into it", [ "funny", "soft" ], [ "outfit", "night", "because" ] ],
  [ "Nothing new", [ "funny", "mysterious" ], [ "dump", "because", "back" ] ],
  [ "What's new?", [ "funny" ], [ "back", "update", "dump" ] ],
  [ "Okay, fine", [ "funny" ], [ "because", "outfit", "dump" ] ],
  [ "You wish", [ "funny", "confident" ], [ "outfit", "night" ] ],
  [ "Lucky you", [ "funny", "confident" ], [ "outfit", "dump" ] ],
  [ "Lucky me", [ "sentimental", "funny" ], [ "birthday", "trip", "dump" ] ],
  [ "I don't run it", [ "funny", "confident" ], [ "night", "because" ] ],
  [ "Defense wins championships", [ "funny", "confident" ], [ "milestone", "outfit" ] ],
  [ "We're gonna need a bigger boat", [ "funny" ], [ "trip" ] ],
  [ "Nah", [ "funny", "mysterious" ], [ "because", "outfit" ] ],
  [ "Average intelligence", [ "funny" ], [ "because", "dump" ] ],
  [ "Establish the run", [ "confident", "funny" ], [ "milestone", "update" ] ],
  [ "Run the damn ball", [ "confident", "funny" ], [ "milestone", "update" ] ],
  [ "Is this the dagger?", [ "confident", "funny" ], [ "milestone", "night" ] ],
  [ "An offer I couldn't refuse", [ "confident", "mysterious" ], [ "update", "outfit", "milestone" ] ],
  [ "Chopped cheddar", [ "funny" ], [ "food", "because" ] ],
  [ "Strictly business", [ "mysterious", "confident" ], [ "outfit", "update" ] ],
  [ "Guess the temp", [ "funny", "clean" ], [ "outfit", "trip", "dump" ] ],
  [ "Limited edition", [ "confident", "funny" ], [ "outfit", "birthday" ] ],
  [ "Don't take this personal", [ "funny", "mysterious" ], [ "outfit", "dump", "back" ] ],
  [ "Talk to you later", [ "funny", "mysterious" ], [ "trip", "back" ] ],
  [ "Views", [ "scenery", "drake" ], [ "trip", "because" ] ],
  [ "Wise man once said nothing at all", [ "mysterious", "funny" ], [ "because", "outfit" ] ],
  [ "Don't forget it", [ "confident" ], [ "milestone", "outfit" ] ],
  [ "Better off", [ "sentimental", "soft" ], [ "update", "because" ] ],
  [ "All good", [ "soft", "funny" ], [ "because", "dump", "update" ] ],
  [ "Cherry on top", [ "soft", "funny" ], [ "food", "birthday", "dump" ] ],
  [ "New page, same pen", [ "confident", "creative" ], [ "update", "milestone", "birthday" ] ],
  [ "Peak", [ "confident", "funny" ], [ "outfit", "dump", "milestone" ] ],
  [ "See it to believe it", [ "confident", "scenery" ], [ "trip", "outfit", "dump" ] ],
  [ "Coulda, shoulda, woulda", [ "funny", "mysterious" ], [ "back", "update", "night" ] ],
  [ "These days", [ "soft", "clean", "sentimental" ], [ "dump", "update" ] ],
  [ "You had to be there", [ "funny", "group" ], [ "night", "trip", "dump" ] ],
  [ "Cabin fever", [ "funny", "scenery" ], [ "trip", "because" ] ],
  [ "Out of office", [ "funny", "clean" ], [ "trip" ] ],
  [ "Worth the drive", [ "scenery", "soft" ], [ "trip", "food" ] ],
  [ "Field trip", [ "funny", "group" ], [ "trip", "dump" ] ],
  [ "What day is it?", [ "funny" ], [ "trip", "dump", "back" ] ],
  [ "It's us", [ "group", "sentimental" ], [ "dump", "night", "birthday" ] ],
  [ "Roll call", [ "group", "funny" ], [ "night", "dump", "birthday" ] ],
  [ "I make it happen", [ "confident" ], [ "milestone", "update" ] ],
  [ "This and that", [ "funny", "soft" ], [ "dump", "because" ] ],
  [ "How was your weekend?", [ "funny" ], [ "dump", "back", "because" ] ],
  [ "Still here", [ "confident", "mysterious" ], [ "back", "update" ] ],
  [ "National holiday", [ "funny", "confident" ], [ "birthday", "because", "trip" ] ],
  [ "Don't ask what I wished for", [ "mysterious", "funny" ], [ "birthday" ] ],
  [ "Big fan of this", [ "soft", "funny" ], [ "because", "food", "dump" ] ],
  [ "Did I forget to mention?", [ "funny", "mysterious" ], [ "update", "back", "milestone" ] ],
  [ "Peaches and cream", [ "group", "soft" ], [ "dump", "food", "because" ] ],
  [ "PB&J", [ "group", "funny" ], [ "dump", "food", "because" ] ],
  [ "Ham and cheese", [ "group", "funny" ], [ "dump", "food", "because" ] ],
  [ "Quality over quantity", [ "clean", "confident" ], [ "dump", "outfit", "because" ] ],
  [ "Miss me?", [ "funny", "confident" ], [ "back" ] ],
  [ "Long time no see", [ "funny", "soft" ], [ "back" ] ],
  [ "Back at it", [ "confident", "funny" ], [ "back", "update" ] ],
  [ "Is this thing on?", [ "funny" ], [ "back" ] ],
  [ "Time zones over comfort zones", [ "confident", "scenery" ], [ "trip" ] ],
  [ "On a Tuesday", [ "funny", "clean" ], [ "because", "outfit", "dump" ] ],
  [ "Book smart", [ "funny", "confident" ], [ "milestone" ] ],
  [ "Thanks for stopping by", [ "funny", "clean" ], [ "dump", "back", "because" ] ],
  [ "On the bright side", [ "soft", "sentimental" ], [ "update", "because", "dump" ] ],
  [ "Sugar-coated", [ "soft", "funny" ], [ "food", "outfit", "dump" ] ],
  [ "So far so good", [ "soft", "confident" ], [ "update", "dump", "because" ] ],
  [ "Color theory", [ "creative", "clean" ], [ "outfit", "dump" ] ],
  [ "Color wheel", [ "creative", "clean" ], [ "outfit", "dump" ] ],
  [ "The silver lining", [ "soft", "sentimental" ], [ "update", "because", "dump" ] ],
  [ "Going on __", [ "confident", "funny" ], [ "birthday" ] ],
  [ "Globetrotter", [ "confident", "scenery" ], [ "trip" ] ],
  // Batch 2 (tone-matched)
  [ "Do not disturb", [ "funny", "mysterious", "scenery" ], [ "trip" ] ],
  [ "Gone fishing", [ "funny", "mysterious", "scenery" ], [ "trip" ] ],
  [ "Take the scenic route", [ "funny", "mysterious", "scenery" ], [ "trip" ] ],
  [ "No reception", [ "funny", "mysterious", "scenery" ], [ "trip" ] ],
  [ "Left on read (for a week)", [ "funny", "mysterious", "scenery" ], [ "trip" ] ],
  [ "Ask me later", [ "funny", "mysterious", "scenery" ], [ "trip" ] ],
  [ "Running on local time", [ "funny", "mysterious", "scenery" ], [ "trip" ] ],
  [ "Not in Kansas anymore", [ "funny", "mysterious", "scenery" ], [ "trip" ] ],
  [ "Detour", [ "funny", "mysterious", "scenery" ], [ "trip" ] ],
  [ "Window seat propaganda", [ "funny", "mysterious", "scenery" ], [ "trip" ] ],
  [ "Passport says yes", [ "funny", "mysterious", "scenery" ], [ "trip" ] ],
  [ "Carry-on only", [ "funny", "mysterious", "scenery" ], [ "trip" ] ],
  [ "No itinerary, just vibes", [ "funny", "mysterious", "scenery" ], [ "trip" ] ],
  [ "Send postcards", [ "funny", "mysterious", "scenery" ], [ "trip" ] ],
  [ "Clocked in", [ "funny", "clean", "confident" ], [ "outfit", "dump", "because" ] ],
  [ "Off the clock", [ "funny", "clean", "confident" ], [ "outfit", "dump", "because" ] ],
  [ "Unbothered", [ "funny", "clean", "confident" ], [ "outfit", "dump", "because" ] ],
  [ "Hard launch", [ "funny", "clean", "confident" ], [ "outfit", "dump", "because" ] ],
  [ "Soft launch", [ "funny", "clean", "confident" ], [ "outfit", "dump", "because" ] ],
  [ "Say less", [ "funny", "clean", "confident" ], [ "outfit", "dump", "because" ] ],
  [ "Noted", [ "funny", "clean", "confident" ], [ "outfit", "dump", "because" ] ],
  [ "Self-explanatory", [ "funny", "clean", "confident" ], [ "outfit", "dump", "because" ] ],
  [ "For the record", [ "funny", "clean", "confident" ], [ "outfit", "dump", "because" ] ],
  [ "Plot twist", [ "funny", "clean", "confident" ], [ "outfit", "dump", "because" ] ],
  [ "In good company", [ "funny", "clean", "confident" ], [ "outfit", "dump", "because" ] ],
  [ "No notes", [ "funny", "clean", "confident" ], [ "outfit", "dump", "because" ] ],
  [ "Doing my own stunts", [ "funny", "clean", "confident" ], [ "outfit", "dump", "because" ] ],
  [ "Handle with care", [ "funny", "clean", "confident" ], [ "outfit", "dump", "because" ] ],
  [ "Proceed with caution", [ "funny", "clean", "confident" ], [ "outfit", "dump", "because" ] ],
  [ "Heavy rotation", [ "funny", "clean", "confident" ], [ "outfit", "dump", "because" ] ],
  [ "First draft", [ "funny", "clean", "confident" ], [ "outfit", "dump", "because" ] ],
  [ "Uncut", [ "funny", "clean", "confident" ], [ "outfit", "dump", "because" ] ],
  [ "Usual suspects", [ "group", "funny" ], [ "dump", "night", "trip", "birthday" ] ],
  [ "Partner in crime", [ "group", "funny" ], [ "dump", "night", "trip", "birthday" ] ],
  [ "Birds of a feather", [ "group", "funny" ], [ "dump", "night", "trip", "birthday" ] ],
  [ "Salt and pepper", [ "group", "funny" ], [ "dump", "night", "trip", "birthday" ] ],
  [ "Copy and paste", [ "group", "funny" ], [ "dump", "night", "trip", "birthday" ] ],
  [ "Package deal", [ "group", "funny" ], [ "dump", "night", "trip", "birthday" ] ],
  [ "Double trouble", [ "group", "funny" ], [ "dump", "night", "trip", "birthday" ] ],
  [ "The B-side", [ "group", "funny" ], [ "dump", "night", "trip", "birthday" ] ],
  [ "Same wavelength", [ "group", "funny" ], [ "dump", "night", "trip", "birthday" ] ],
  [ "Mutuals", [ "group", "funny" ], [ "dump", "night", "trip", "birthday" ] ],
  [ "Ride or die", [ "group", "funny" ], [ "dump", "night", "trip", "birthday" ] ],
  [ "Brain cell sharing", [ "group", "funny" ], [ "dump", "night", "trip", "birthday" ] ],
  [ "Unsupervised", [ "group", "funny" ], [ "dump", "night", "trip", "birthday" ] ],
  [ "Light work", [ "confident", "funny" ], [ "milestone", "update" ] ],
  [ "Right on schedule", [ "confident", "funny" ], [ "milestone", "update" ] ],
  [ "Next chapter", [ "confident", "funny" ], [ "milestone", "update" ] ],
  [ "Signed, sealed, delivered", [ "confident", "funny" ], [ "milestone", "update" ] ],
  [ "Easy money", [ "confident", "funny" ], [ "milestone", "update" ] ],
  [ "On the board", [ "confident", "funny" ], [ "milestone", "update" ] ],
  [ "Put it in the rafters", [ "confident", "funny" ], [ "milestone", "update" ] ],
  [ "Box checked", [ "confident", "funny" ], [ "milestone", "update" ] ],
  [ "One for the books", [ "confident", "funny" ], [ "milestone", "update" ] ],
  [ "Playing with house money", [ "confident", "funny" ], [ "milestone", "update" ] ],
  [ "Kept the receipt", [ "confident", "funny" ], [ "milestone", "update" ] ],
  [ "Zero leftovers", [ "funny", "soft", "clean" ], [ "food" ] ],
  [ "Second helping", [ "funny", "soft", "clean" ], [ "food" ] ],
  [ "Chef's kiss", [ "funny", "soft", "clean" ], [ "food" ] ],
  [ "Compliments to the chef", [ "funny", "soft", "clean" ], [ "food" ] ],
  [ "Extra credit", [ "funny", "soft", "clean" ], [ "food" ] ],
  [ "Clean plate club", [ "funny", "soft", "clean" ], [ "food" ] ],
  [ "First bite", [ "funny", "soft", "clean" ], [ "food" ] ],
  [ "Comfort food", [ "funny", "soft", "clean" ], [ "food" ] ],
  [ "Table for one", [ "funny", "soft", "clean" ], [ "food" ] ],
  [ "Table for two", [ "funny", "soft", "clean" ], [ "food" ] ],
  [ "Still kicking", [ "funny", "confident", "mysterious" ], [ "back", "update" ] ],
  [ "Back on the grid", [ "funny", "confident", "mysterious" ], [ "back", "update" ] ],
  [ "Alive and well", [ "funny", "confident", "mysterious" ], [ "back", "update" ] ],
  [ "Proof of life", [ "funny", "confident", "mysterious" ], [ "back", "update" ] ],
  [ "What'd I miss?", [ "funny", "confident", "mysterious" ], [ "back", "update" ] ],
  [ "Took a detour", [ "funny", "confident", "mysterious" ], [ "back", "update" ] ],
  [ "Catching up", [ "funny", "confident", "mysterious" ], [ "back", "update" ] ],
  [ "News at 11", [ "funny", "confident", "mysterious" ], [ "back", "update" ] ],
  [ "End of an era", [ "funny", "confident", "mysterious" ], [ "back", "update" ] ],
  [ "Red eye", [ "funny", "mysterious" ], [ "trip" ] ],
  // Batch 3 (gap fillers)
  [ "Turning chaos into something worth framing.", [ "creative" ], [ "because" ] ],
  [ "In the middle of making something out of nothing.", [ "creative" ], [ "update" ] ],
  [ "Late nights, rough drafts, and one good idea.", [ "creative" ], [ "update" ] ],
  [ "Trusting the process before it makes sense.", [ "creative" ], [ "milestone" ] ],
  [ "Proof that I've been busy.", [ "creative" ], [ "dump" ] ],
  [ "No filter needed in ___.", [ "scenery" ], [ "trip" ] ],
  [ "The view was doing all the heavy lifting.", [ "scenery" ], [ "trip" ] ],
  [ "Stopped everything just to look at this.", [ "scenery" ], [ "because" ] ],
  [ "Golden hour hits different in ___.", [ "scenery" ], [ "dump" ] ],
  [ "Wishing I could stay right here.", [ "scenery" ], [ "trip" ] ],
  [ "Unmatched energy with the best company.", [ "group" ], [ "night" ] ],
  [ "Core memories with my favorite people.", [ "group" ], [ "dump" ] ],
  [ "We don't get together often, but when we do...", [ "group" ], [ "back" ] ],
  [ "Take us back to ___.", [ "group" ], [ "trip" ] ],
  [ "Always a good time when we're all in one room.", [ "group" ], [ "birthday" ] ],
  [ "I didn't know how much I needed this day.", [ "sentimental" ], [ "because" ] ],
  [ "Holding onto this version of life for a little while.", [ "sentimental" ], [ "update" ] ],
  [ "Grateful for the quiet wins.", [ "sentimental" ], [ "milestone" ] ],
  [ "A year older, a lot more grateful.", [ "sentimental" ], [ "birthday" ] ],
  [ "Some places just feel like home.", [ "sentimental" ], [ "trip" ] ],
  [ "The best meal I've had in ___.", [ "scenery" ], [ "food" ] ],
  [ "Came for the food, stayed for the vibe.", [ "soft" ], [ "food" ] ],
  [ "Yes, I ordered dessert.", [ "funny" ], [ "food" ] ],
  [ "Table for one (or too many plates).", [ "confident" ], [ "food" ] ],
  [ "First round's on me.", [ "group" ], [ "food" ] ],
  [ "Silver Surfer", [ "confident", "funny" ], [ "outfit", "dump" ] ],
  [ "Genius billionaire playboy philanthropist", [ "funny", "confident" ], [ "outfit", "milestone", "night" ] ],
  [ "No permit needed to be this fly", [ "confident", "funny" ], [ "outfit", "night" ] ],
  [ "Nice ring to it", [ "confident", "funny" ], [ "milestone", "update" ] ],
  [ "2 🪰", [ "funny", "confident" ], [ "outfit", "dump" ] ],
  [ "Celine dreams", [ "soft", "clean" ], [ "outfit", "because" ] ],
  [ "Sub zero", [ "confident", "mysterious" ], [ "outfit", "because" ] ],
  [ "Life's been so __", [ "funny", "soft" ], [ "update", "dump" ] ],
  [ "Sunday scaries", [ "funny" ], [ "because", "dump" ] ],
  // Caption archive batch
  [ "First team all-defense", [ "confident", "funny" ], [ "milestone", "outfit" ] ],
  [ "New profile pic just dropped!", [ "funny", "confident" ], [ "dump", "update", "outfit" ] ],
  [ "Cheers", [ "funny", "group", "soft" ], [ "night", "food", "birthday" ] ],
  [ "Playing dress up", [ "funny", "soft" ], [ "outfit" ] ],
  [ "Sent from iPhone", [ "funny", "clean" ], [ "dump", "because" ] ],
  [ "Christmas in July", [ "funny", "scenery" ], [ "dump", "trip", "back" ] ],
  [ "🪰🪰", [ "clean", "funny" ], [ "outfit", "dump" ] ],
  [ "🪩🍸", [ "confident", "funny" ], [ "night" ] ],
  [ "🕯️🍷", [ "mysterious", "soft", "clean" ], [ "night", "food" ] ],
  [ "👯‍♂️", [ "group" ], [ "dump", "night", "birthday" ] ],
  [ "🎞️🖤", [ "creative", "mysterious" ], [ "dump" ] ],
  [ "📸✨", [ "clean", "creative" ], [ "dump" ] ],
  [ "🎨🧠", [ "creative" ], [ "dump", "update" ] ],
  [ "📝💡", [ "creative" ], [ "dump", "update" ] ],
  [ "🎬🍿", [ "creative", "confident" ], [ "dump", "because" ] ],
  [ "🍝🍷", [ "soft", "group" ], [ "food", "night", "trip" ] ],
  [ "☕🥐", [ "soft", "clean" ], [ "food", "because" ] ],
  [ "🍸🫒", [ "confident", "mysterious" ], [ "food", "night" ] ],
  [ "🫧🤍", [ "soft", "clean" ], [ "update", "because", "dump" ] ],
  [ "OOTD", [ "clean", "funny" ], [ "outfit" ] ],
  [ "Picasso", [ "creative", "confident" ], [ "outfit", "dump" ] ],
  [ "Cakes and candles", [ "soft", "sentimental", "group" ], [ "birthday" ] ],
  [ "⭐⭐⭐⭐⭐", [ "confident", "funny" ], [ "food", "trip", "dump", "milestone" ] ],
  [ "🍷🍷", [ "soft", "group" ], [ "food", "night" ] ],
  [ "🧊🧊", [ "confident", "mysterious" ], [ "outfit", "night" ] ],
  [ "Scenes", [ "creative", "scenery" ], [ "dump", "trip" ] ]
]

// Lines in Miles's style that use a place or a color.
const PLACE_LINES = [
  "Postcard from {place}",
  "Currently in {place}",
  "{place} owes me nothing",
  "Mentally still in {place}",
  "Somewhere in {place}",
  "{place} state of mind",
  "Lost in {place}",
  "Until next time, {place}",
  "{place} sun, {place} moon, {place} rising",
  "Out of office: {place}",
  "Scenes from {place}",
  "From {place} with love",
  "{place} > here",
  "Here > {place}",
  "Going places: {place}",
  "{place}, checked out",
  "Lost files: {place}"
]

const COLOR_STYLE_LINES = [
  "The perfect shade of {color}",
  "{color} period",
  "In my {color} era",
  "{color} alert",
  "All {color} everything",
  "A touch of {color}",
  "Painted {color}",
  "Something {color}",
  "{color} is my color",
  "Feeling {color}",
  "Seeing {color}",
  "{color} era, no notes",
  "{color} + white"
]

const COLORS = {
  black: "Black", white: "White", cream: "Cream", brown: "Brown", red: "Red",
  pink: "Pink", blue: "Blue", green: "Green", yellow: "Yellow", orange: "Orange",
  purple: "Purple", multicolor: "Multicolor", patterns: "Patterns"
}

const SPECIAL_COLOR_LINES = {
  Multicolor: [ "All the colors", "Every color at once", "Color wheel", "Color theory", "Painted every color", "Full spectrum" ],
  Patterns: [ "Print on print", "Pattern play", "Mixing prints", "Busy on purpose", "Prints charming", "Pattern recognition" ]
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

  // Builds the pool of captions for the current picks. Only captions that match
  // every pick are used; the longer generic lines go last, and the vibe-only
  // fallback comes after that, so nothing from an unrelated section shows up early.
  buildDeck(vibeKey, occKey) {
    const special = (entry) => entry[1].length === 1 && [ "drake", "group", "scenery", "creative" ].includes(entry[1][0])
    const fitsVibe = (entry) => vibeKey ? entry[1].includes(vibeKey) : !special(entry)
    const fitsOcc = (entry) => !occKey || entry[2].length === 0 || entry[2].includes(occKey)

    const matches = BANK.filter((entry) => entry[3] !== "color" && fitsVibe(entry) && fitsOcc(entry))
    // Captions written for this exact occasion come first; "any occasion" ones fill in after.
    const tagged = occKey ? matches.filter((entry) => entry[2].includes(occKey)).map((entry) => entry[0]) : []
    const anyOcc = matches.filter((entry) => !occKey || !entry[2].includes(occKey)).map((entry) => entry[0])

    const generic = []
    const vibe = vibeKey ? VIBES[vibeKey] : null
    const occasion = occKey ? OCCASIONS[occKey] : null
    if (vibe) generic.push(...vibe.lines)
    if (occasion) generic.push(...occasion.lines)
    if (!vibe && !occasion) generic.push(...Object.values(VIBES).flatMap((v) => v.lines))

    // Last resort when a combo is very small: same vibe, any occasion.
    const loose = vibeKey && occKey
      ? BANK.filter((entry) => entry[3] !== "color" && entry[1].includes(vibeKey) && !fitsOcc(entry)).map((entry) => entry[0])
      : []

    const seen = new Set()
    const unique = (list) => shuffle(list).filter((line) => {
      const key = line.toLowerCase()
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    return [ ...unique(tagged), ...unique(anyOcc), ...unique(generic), ...unique(loose) ]
  }

  generate() {
    const place = this.placeTarget.value.trim()
    const color = this.color ? COLORS[this.color] : null
    const vibeKey = this.vibe
    const occKey = this.occasion

    // New picks start a fresh deck; pressing again deals the next 5 from the same deck.
    const deckKey = [ vibeKey, occKey ].join("|")
    if (this.deckKey !== deckKey || !this.deck || this.deck.length === 0) {
      this.deckKey = deckKey
      this.deck = this.buildDeck(vibeKey, occKey)
    }

    const target = 5
    const picked = []
    const seen = new Set()
    const add = (line) => {
      const key = line.toLowerCase()
      if (!seen.has(key) && picked.length < target) { seen.add(key); picked.push(line) }
    }

    // One location line and one color line when those are filled in.
    if (place) add(shuffle(PLACE_LINES)[0].replaceAll("{place}", place))
    if (color && SPECIAL_COLOR_LINES[color]) {
      add(shuffle(SPECIAL_COLOR_LINES[color])[0])
    } else if (color) {
      const options = [ `${color} is my color`, ...COLOR_STYLE_LINES.map((l) => l.replaceAll("{color}", color)) ]
      add(shuffle(options)[0])
    }

    while (picked.length < target && this.deck.length > 0) add(this.deck.shift())
    // Deck ran out mid-roll: rebuild once so the roll still has 5.
    if (picked.length < target) {
      this.deck = this.buildDeck(vibeKey, occKey)
      while (picked.length < target && this.deck.length > 0) add(this.deck.shift())
    }

    // Blanks (___) take the location if one was typed; otherwise they stay for you to fill in.
    const filled = place ? picked.map((line) => line.replaceAll("___", place)) : picked
    this.renderResults(shuffle(filled))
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
