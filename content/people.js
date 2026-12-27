// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

/** Those who go with her. Everybody else belongs to a scene. */
export const people = {
  virgil: {
    name: 'Virgil',
    called: /\b(virgil|poet|guide|him)\b/,
    who: 'virgil',
    isHere: (game) => game.is('virgil') && Boolean(game.scene.guide) && !game.scene.alone?.(game),
    look: 'Virgil, who wrote the *Aeneid*. He’s gray about the edges, very courteous, and has a visitor’s lanyard over his toga. He has brought more people down here than anybody living, he says, and stops, and says that he sees the difficulty with that sentence.',
    refuses:
      'You’re very kind. I can’t, you know. My hands go through most things made after Augustus.',
    chat: [
      'I’m told that I’m to be Reason, in this. I generally find that people have brought their own, and only want somebody to carry the lamp.',
      'I asked them to burn it, you know. The *Aeneid*. It wasn’t finished. There are fifty-odd lines that just stop. Two thousand years, and that’s all that I ever see when I open it.',
      'I’m listening. I’m also slightly lost, but it’s the good kind.',
    ],
    topics: {
      dan: (game) =>
        game.has('pageone') || game.has('pagetwo')
          ? 'I had met him. I should have told you that. He asked me not to, and I thought: it’s his poem, he should be let finish it.'
          : 'A man of about fifty, with a kind face, in a suit? He’d have been polite to the wolf. No, I couldn’t say.',
      bea: 'The lady who telephoned said that you do accounts. I said that we’d had an accountant through before, and she said, not like this one.',
      hell: 'It’s nine levels, and it narrows. The ones near the top couldn’t help themselves, and the ones near the bottom could have. That’s really the whole of the architecture.',
      exit: 'Down. I know. I know. But the only way out of it is through the bottom, and I’ve done this a good many times.',
      stamps:
        'Every level has to validate it, or the machine at the bottom charges you for the whole thing. You’ll find that they’re quite willing. Nobody ever asks them properly.',
      devil: 'He’s at the bottom. He’s not what people expect. For one thing, he’s crying.',
      car: 'I’ve never understood them. One sits still, very fast.',
      job: 'I had a patron. It isn’t the same, though one does lie awake.',
      anniversary:
        'Twenty-five years! I was engaged on one poem for eleven, and by the end we weren’t speaking.',
      taxes:
        'The Emperor took my father’s farm for the soldiers, and I wrote him some eclogues about it, and he gave it back. I don’t say that it would work with yours.',
      time: 'It’s always about ten at night here. It saves on the lamps.',
      hope: 'It’s a figure of speech. They found it cheaper than a second sign.',
      parking:
        'I understand that it was forum, first, and then cattle, and then this. The cattle were the high point.',
      other: 'I’m afraid that’s after my time.',
    },
  },
};

/** For when there's nothing left to do in a scene. */
export const hints = [
  'I don’t think that there’s much more for us here. Shall we see what’s farther down?',
  'Look at the ticket. A box with no stamp in it is somebody that you haven’t listened to yet.',
];
