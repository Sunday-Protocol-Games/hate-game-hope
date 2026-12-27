// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

// What Bea can carry. `do` is what can be tapped, for whoever isn't typing.

export const items = {
  leftovers: {
    name: 'the leftovers',
    called: /\b(leftovers?|box|doggy bag|takeout|container|food)\b/,
    look: 'A foil box from the Selva Oscura with a swan’s neck folded into the lid. In it are half of Dan’s lasagna and four breadsticks, because he had said that he’d only be a minute, and the waiter believed him too.',
    do: ['Open leftovers'],
  },
  lasagna: {
    name: 'half a lasagna',
    called: /\b(lasagna|lasagne|pasta)\b/,
    look: 'Half a lasagna, cold. He always leaves you the corner.',
  },
  breadsticks: {
    name: 'four breadsticks',
    called: /\b(bread ?sticks?|bread)\b/,
    look: 'Four breadsticks in a napkin. They were free, and he can’t leave a thing behind that was free.',
  },
  phone: {
    name: 'your phone',
    called: /\b(phone|cell|telephone)\b/,
    look: 'It’s at two percent, and has been since the salad.',
    do: ['Call Dan'],
  },
  umbrella: {
    name: 'Dan’s umbrella',
    called: /\b(umbrella|brolly)\b/,
    look: 'A long black umbrella with D. A. on the handle. You had that engraved after the sixth one, and he hasn’t lost it since, or not until tonight.',
    do: ['Open umbrella'],
  },
  newspaper: {
    name: 'a newspaper',
    called: /\b(newspaper|news|paper|evening)\b/,
    look: 'THE EVENING MIDWAY, Wednesday, April 14. TAXES DUE TOMORROW, SAYS EVERYBODY. RAIN. PLANT TO REMAIN CLOSED, 340 JOBS. There’s a coupon for a tire.',
    do: ['Read newspaper'],
  },
  thermos: {
    name: 'Dan’s thermos',
    called: /\b(thermos|coffee|flask)\b/,
    look: 'The green one, with the dent from Lake Erie. You filled it yourself at six this morning, before he left for work. It’s still half full, and still hot.',
    do: ['Open thermos'],
  },
  obol: {
    name: 'an obol',
    called: /\b(obol|coin|change|obolus)\b/,
    look: 'A very old, very small silver coin with an owl on it. The owl looks as if it had been expecting more.',
  },
  book: {
    name: 'a romance with no last page',
    called: /\b(book|romance|novel)\b/,
    look: 'It’s about Lancelot and the Queen, and it falls open by itself at one page. The last leaf is gone. Francesca says that they never got that far, and Paolo went rather pink.',
    do: ['Read book'],
  },
  quarter: {
    name: 'a quarter',
    called: /\b(quarter|coin|25 cents|two bits)\b/,
    look: 'Twenty-five cents, from the coin return. There’s nobody alive who can walk past one without looking, and it turns out that it makes no difference being dead.',
  },
  cow: {
    name: 'a very small cow',
    called: /\b(cow|cattle|calf)\b/,
    look: 'A brown and white cow, three inches long and complete in every respect. She’s eating the lint in your pocket, and seems to think well of it.',
  },
  freshener: {
    name: 'a pine tree on a string',
    called: /\b(freshener|air freshener|pine|little tree|tree)\b/,
    look: 'A cardboard pine tree, two feet tall. It smells as if a forest had been told about lemons.',
  },
  pageone: {
    name: 'page one, in Dan’s writing',
    called: /\b(page one|page 1|first page|speech|draft|letter|pages?)\b/,
    look: [
      '“Bea. I have to tell you something, and I need you to let me get to the end of it. On March 2nd they called us all into the cafeteria. It took eleven minutes. They gave us each a folder.',
      '“I sat in the car. I thought, I’ll just get my face right, and then I’ll go home and tell her. And then it was five-thirty, which is when I go home, so I went home, and you’d made the soup.',
      '“I want you to know that I was going to tell you on the” — and that’s the bottom of the page.',
    ],
    do: ['Read page one'],
  },
  pagetwo: {
    name: 'page two, in Dan’s writing',
    called: /\b(page two|page 2|second page|pages?)\b/,
    look: [
      '“next day, and then the next one was your birthday. After that it wasn’t one thing that I hadn’t told you. It was nine things, and then thirty.',
      '“You spend all day finding what people left out. I kept thinking, she’ll see it, she sees everything, and then I won’t have to say it. That wasn’t fair. I put that on you, and I didn’t tell you that I had.',
      '“I’m not sorry about the job. I’m sorry that I’ve been somewhere every day and let you think it was somewhere else. That’s all of it. There isn’t a page three.”',
    ],
    do: ['Read page two'],
  },
  clause: {
    name: 'page two of somebody’s contract',
    called: /\b(clause|contract page|contract|misfiled page|faustus'?s? page|parchment|pages?)\b/,
    look: 'It’s parchment, numbered 2, and has coffee on it. “(b) The party of the second part, hereafter FAUSTUS, may leave whenever he likes, on asking.” Somebody has put it under F, for *funny*.',
    do: ['Read clause'],
  },
  soda: {
    name: 'a can of soda',
    called: /\b(soda|pop|can)\b/,
    look: 'It’s warm, and it’s the store’s own brand, and he was very happy to be able to offer you one.',
  },
  seedling: {
    name: 'a tomato plant',
    called: /\b(tomato|seedling|plant|tomatoes)\b/,
    look: 'It’s four inches tall, in a paper cup, and it has no idea where it is. The cup says DAN on it, in marker.',
  },
};
