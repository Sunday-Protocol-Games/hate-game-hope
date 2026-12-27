// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

/**
 * What a verb can sound like. The first pattern that fits wins, so "look for" has to be tried before "look". The
 * parser has already made the line lowercase, and dropped its articles and punctuation.
 */
export const verbs = [
  [
    'hint',
    /^(hint|hints|help me|clue|i am stuck|i'm stuck|stuck|ask (virgil|him) (for )?(hint|help|advice)|what now|what do i do( now)?)$/,
  ],
  ['help', /^(help|commands|how do i play|instructions|f1)$/],
  [
    'inventory',
    /^(inventory|inv|i|look( in| inside| at)? (purse|bag|handbag|inventory)|open (purse|bag|handbag)|what do i have|check (purse|bag|pockets)|pockets)$/,
  ],
  ['ticket', /^((look( at)?|read|check|show|examine|see|x) )?(ticket|stamps|validations?)$/],
  ['save', /^save( game)?$/],
  ['restore', /^(restore|load)( game)?$/],
  ['restart', /^(restart|start over|new game)$/],
  ['quit', /^(quit|exit game|give up|q)$/],
  ['score', /^(check |show )?(score|points)$/],
  ['sound', /^(sound|music|mute|unmute|noise)( on| off)?$/],
  [
    'wait',
    /^(wait|do nothing|listen|z|say nothing|stay( quiet)?|be quiet|nothing|let him( (talk|speak|finish|say it|tell me|tell you))?|pause|breathe)\b/,
  ],
  ['where', /^(where am i|where)$/],
  ['yes', /^(yes|yeah|yep|ok|okay|sure|of course|y|say yes)$/],
  ['no', /^(no|nope|never|n|say no)$/],
  [
    'swear',
    /^(damn|damn it|hell|crap|shit|fuck|bastard|ass|shut up|fuck you|fuck off|go to hell)\b/,
  ],
  [
    'forgive',
    /^((i )?forgive|say (it is|it's|its) (ok|okay|all right|alright)|it's (ok|okay|all right|alright)|its (ok|okay|all right|alright)|it is (ok|okay|all right|alright)|we'll be (ok|okay|all right|alright|fine)|we will be (ok|okay|fine|all right)|tell (him|dan) (it's|it is|its) (ok|okay|all right|alright|fine)|comfort|reassure|console)\b/,
  ],
  [
    'love',
    /^(i love you|say i love you|tell (him|dan) (i|you|that you|that i) love (him|you)|love|(tell|say) i love)\b/,
  ],
  [
    'know',
    /^(i know|say i know|tell (him|dan|dan that|him that) (i|you) know|i read (it|them)|i already know)\b/,
  ],
  [
    'hug',
    /^(hug|hold|embrace|kiss|cuddle|squeeze|take (?=(his|dan's|dans|dan)? ?hand)|hold (?=.*hand))\b/,
  ],
  ['pet', /^(pet|pat|stroke|scratch|rub)\b/],
  [
    'judge',
    /^(judge|sentence|ask minos to judge|ask him to judge|tell minos to judge|tell him to judge)\b/,
  ],
  ['propose', /^(propose|move|make motion|motion|second|vote|nominate|amend|suggest|table)\b/],
  ['untie', /^(untie|free|release|cut|untangle|unknot|loosen|help|rescue|save)\b/],
  [
    'search',
    /^(search|look (in|inside|under|behind|through)|rummage|find|look for|hunt|frisk|empty|feel in|check)\b/,
  ],
  ['read', /^(read|study)\b/],
  [
    'look',
    /^(look at|look around|look|l|examine|x|inspect|see|view|watch|admire|count|smell|sniff|touch|feel)\b/,
  ],
  ['give', /^(give|offer|hand|feed|return|pay|bribe|swap|trade|exchange|throw (?=.* to )|show)\b/],
  [
    'take',
    /^(take|get|grab|pick up|pick|steal|collect|keep|accept|borrow|pull out|remove|buy|win)\b/,
  ],
  ['unwind', /^(unwind|untwist)\b/],
  ['call', /^(call|phone|ring|telephone|dial)\b/],
  ['push', /^(push|press|hit button|click|shove|ring bell|tap|beep|honk)\b/],
  ['pull', /^(pull|tug|yank|drag|haul|heave)\b/],
  ['open', /^(open|unlock|lift|unwrap|unfold|unscrew)\b/],
  ['close', /^(close|shut|lock|fold)\b/],
  [
    'put',
    /^(put down|put|insert|place|stick|jam|wedge|drop|lay|set down|set|leave|throw|toss|hang|shove|poke|use|try|wave|swing|apply|turn off|turn on|turn|switch off|switch on|switch|stop|pour|spill|warm|thaw|melt|wear|plant|water)\b/,
  ],
  [
    'ask',
    /^(ask|tell|question|inquire|enquire|warn|inform|convince|persuade|who is|who's|what is|what's|whats|where is|where's|why|how is|how are|how)\b/,
  ],
  [
    'talk',
    /^(talk to|talk with|talk|speak to|speak with|speak|say hello to|say hi to|say hello|say hi|greet|hello|hi|hey|chat with|chat|thank|interrupt|congratulate|wake up|wake|wave to|wave at|apologi[sz]e to|apologi[sz]e|sorry)\b/,
  ],
  ['say', /^(say|shout|yell|scream|whisper|answer|recite|sing|type|write|cry)\b/],
  ['sit', /^(sit down|sit on|sit in|sit|take seat|rest|lie down)\b/],
  ['stand', /^(stand up|stand|get up|get out)\b/],
  ['drink', /^(drink|sip|taste)\b/],
  ['eat', /^(eat|bite|lick|nibble|chew)\b/],
  ['swim', /^(swim|dive|wade|jump in|jump into|jump)\b/],
  ['hit', /^(hit|kick|punch|attack|kill|fight|break|smash|destroy|slap|bite|strangle|burn)\b/],
  ['climb', /^(climb|scale|crawl)\b/],
  ['sleep', /^(sleep|nap)\b/],
  ['pray', /^(pray|hope)\b/],
  ['dance', /^(dance|waltz|tango)\b/],
  ['drive', /^(drive|start|start up|ride)\b/],
  ['knock', /^(knock( on| at)?)\b/],
  [
    'go',
    /^(go to|go|walk to|walk|run to|run|follow|return to|head|get (?=(in|on|into|onto)\b)|board|use (?=(stairs|door|elevator|boat|shuttle)$)|enter|leave|exit|cross|back|down|up|left|right|north|south|east|west|in|on|out|home|through)\b/,
  ],
];

/** What can be talked about anywhere, besides what's in the scene and what's in the purse. */
export const topics = [
  ['dan', /\b(dan|husband|daniel)\b/],
  ['bea', /\b(me|myself|self|bea|beatrice)\b/],
  ['job', /\b(job|work|fired|laid off|layoff|unemployed)\b/],
  ['car', /\b(car|sedan|automobile)\b/],
  ['anniversary', /\b(anniversary|marriage|wedding|married)\b/],
  ['taxes', /\b(tax|taxes|irs|return)\b/],
  ['stamps', /\b(stamps?|validat\w*|ticket)\b/],
  ['exit', /\b(exit|way out|out|stairs|way)\b/],
  ['time', /\b(time|clock|hour|late)\b/],
  ['hell', /\b(hell|inferno|dead|death|damned|afterlife)\b/],
  ['parking', /\b(park|parking|garage|structure|level|levels|space)\b/],
  ['devil', /\b(devil|satan|boss|manager|lucifer)\b/],
  ['hope', /\b(hope)\b/],
  ['coin', /\b(coins?|obol|money|change|fare|pot)\b/],
  ['paper', /\b(paper|proposal|motion|agenda)\b/],
  ['page', /\b(page|pages|speech)\b/],
  ['news', /\b(news|newspaper|today|day)\b/],
  ['tail', /\b(tail)\b/],
  ['spectacles', /\b(spectacles|glasses|reading glass)\b/],
  ['swift', /\b(swift|dean|chairman)\b/],
  ['gulliver', /\b(gulliver|lemuel)\b/],
  ['faustus', /\b(faustus|faust|doctor)\b/],
  ['snail', /\b(snail|s n a i l|next door)\b/],
  ['phone', /\b(phone|cell|telephone)\b/],
  ['feelings', /\b(he|you|feel|feeling|feelings|doing|day|are you)\b/],
];

/** She can do these from where she is. */
export const fromHere = [
  'look',
  'read',
  'ask',
  'talk',
  'say',
  'wait',
  'call',
  'inventory',
  'yes',
  'no',
  'judge',
  'hint',
  'help',
  'ticket',
  'score',
  'love',
  'know',
  'forgive',
  'where',
  'propose',
  'pray',
  'dance',
  'sleep',
  'swear',
];
