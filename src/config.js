// ❤️ Personalize everything here — no need to touch any other file.
export const config = {
  // Her name — shows up in the typewriter greeting. Leave '' for a plain "Hey ❤️".
  herName: 'Bubblu',

  // Landing page typewriter lines (played in order)
  greeting: (name) => [
    name ? `Hey ${name} ❤️` : 'Hey ❤️',
    "There's something I've wanted to ask you…",
  ],

  question: 'Will you go on a date with me?',

  yesMessage: 'You just made me the happiest person ❤️',

  // Labels the NO button cycles through as it runs away
  noLabels: [
    'No 😅',
    'Are you sure?',
    'Really?',
    'Think Again ❤️',
    'Come On…',
    'Please 🥺',
    "You Can't Catch Me 😂",
    'Fine…',
    'Okay Okay…',
    'Disappear',
  ],

  // Playful toast if she actually manages to tap NO
  niceTry: 'Nice try 😏 that button has trust issues.',

  // Title used for the calendar event in your notification email
  eventTitle: 'Date ❤️',
}
