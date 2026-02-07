import { Garden } from './types';

export const sampleGarden: Garden = {
  user: {
    handle: 'agardener',
    displayName: 'A Gardener',
    bio: 'I read old books and think about them too much. Mostly history, mostly ancient, but I wander.',
    createdAt: '2024-01-15',
  },
  categories: [
    {
      id: 'cat-1',
      name: 'Rome',
      introduction:
        'This is very republic heavy, especially the late republic. I don\'t necessarily think the late republic is more interesting or important than the foundation of the republic, but we do have far more good sources on the late republic & early empire. Any of the Plutarch biographies can be read in a couple of hours, and those that have survived antiquity are all readily available online in good translations. Sallust\'s The War With Cataline is also readable in one sitting and is tremendous fun. If you do decide to jump in with these ancient sources, you will find you lack a lot of context. I think you just have to roll with it. Gibbon is also brilliant, but he does not hold your hand. I have only read it in abridgement.\nIf you are looking for something to read at this very moment,',
      order: 0,
      works: [
        {
          id: 'work-1',
          title: 'Parallel Lives',
          creator: 'Plutarch',
          content:
            'Some of my favourite stuff ever written. Maybe the most fun and approachable ancient history. A big collection of short biographies of the leading men of ancient Greece and Rome. The author is a diligent, wise and fair minded Greek philosopher writing around the time of Rome\'s zenith. He tries to draw moral lessons from the lives of these men — examples of virtues to be emulated and vices to be avoided. He condemns Caesar and Alexander for pride and ambition, for example, but cannot prevent himself from enjoying their exploits and excesses.\n\nA few centuries ago you would be considered a complete ignoramus if you were not thoroughly familiar with the lives. Plutarch was of immense importance to the Founders, French revolutionaries etc. You cannot understand Napoleon, Jefferson, Hamilton, Robespierre and co. without having read Plutarch.\n\nThe lives of the Gracchii are a great place to start if you are unfamiliar with Roman history and prepared to take the plunge, the life of Caesar is a good place to start if you want something that you are (probably) at least a little familiar with. If you are feeling more Greek start with Themistocles, which is the best of the bunch IMO.',
          order: 0,
        },
        {
          id: 'work-2',
          title: 'The Aeneid',
          creator: 'Virgil',
          content:
            'Imperial Rome needed an epic poem in the vein of the Homeric epics. The Robert Fagles translation is very good. Very much a product of its time and important to Augustus politically. Lenses to keep in mind when reading it.',
          order: 1,
        },
        {
          id: 'work-3',
          title: 'The History of the Decline and Fall of the Roman Empire',
          creator: 'Edward Gibbon',
          content:
            'A monumental work. Gibbon\'s prose style alone makes it worth reading — he writes with a kind of majestic irony that has never been matched. I have only read the abridged version, which is still substantial.',
          order: 2,
        },
      ],
    },
    {
      id: 'cat-2',
      name: "Couldn't Put Down",
      introduction:
        'These are books that I have loved — really enjoyed — but do not think are great.',
      order: 1,
      works: [
        {
          id: 'work-4',
          title: 'A Place of Greater Safety',
          creator: 'Hilary Mantel',
          content: 'A political thriller? Historical Novel?',
          order: 0,
        },
        {
          id: 'work-5',
          title: 'Berlin Alexanderplatz',
          creator: 'Alfred Doblin',
          content:
            'Cool novel, stylishly very interesting. Berlin 1920s. Follows a career criminal fresh out of prison trying to survive Weimar disaster. Our protagonist gets involved with nazis communists prostitutes junkies businessmen. Very poignant knowing what comes next.',
          order: 1,
        },
        {
          id: 'work-6',
          title: 'A Time of Gifts',
          creator: 'Patrick Leigh Fermor',
          content:
            "In 1933, at the age of 18, Patrick Leigh Fermor left England to walk from Amsterdam to Constantinople. This is the first instalment, taking us as far as Hungary. His writing, particularly his description, is fantastic. He must have had either the greatest power of memory or greatest power of imagination of any travel writer. By far the best travel book I have ever read.",
          order: 2,
        },
      ],
    },
    {
      id: 'cat-3',
      name: 'Five Best Self Improvement Books',
      introduction:
        'These are books that I have loved — really enjoyed — but do not think are great.',
      order: 2,
      works: [
        {
          id: 'work-7',
          title: 'The Electric Kool Aid Acid Test',
          creator: 'Tom Wolfe',
          content: 'A political thriller? Historical Novel?',
          order: 0,
        },
        {
          id: 'work-8',
          title: 'Waiting for Godot',
          creator: 'Samuel Beckett',
          content: 'Grindset Mindset',
          order: 1,
        },
        {
          id: 'work-9',
          title: 'The Symposium',
          creator: 'Plato',
          content:
            "In 1933, at the age of 18, Patrick Leigh Fermor left England to walk from Amsterdam to Constantinople. This is the first instalment, taking us as far as Hungary. His writing, particularly his description, is fantastic. He must have had either the greatest power of memory or greatest power of imagination of any travel writer. By far the best travel book I have ever read.",
          order: 2,
        },
        {
          id: 'work-10',
          title: 'The Tain',
          creator: 'Anonymous',
          content: "Stay Schemmin'",
          order: 3,
        },
      ],
    },
  ],
  quotes: [
    {
      id: 'quote-1',
      source: 'Isaiah, 5:3-5',
      text: 'Now I will tell you\n  what I am going to do to my vineyard:\nI will take away its hedge,\n  and it will be destroyed;\nI will break down its wall,\n  and it will be trampled.',
      tags: ['poetry', 'Isaiah'],
      starred: false,
    },
    {
      id: 'quote-2',
      source: 'Locksley Hall, Tennyson, extract',
      text: "... Can I but relive in sadness? I will turn that earlier page.\nHide me from my deep emotion, O thou wondrous Mother-Age!\n\nMake me feel the wild pulsation that I felt before the strife,\nWhen I heard my days before me, and the tumult of my life;\n\nYearning for the large excitement that the coming years would yield,\nEager-hearted as a boy when first he leaves his father's field.",
      tags: ['poetry', 'Tennyson'],
      starred: false,
    },
    {
      id: 'quote-3',
      source: 'Meditations, Marcus Aurelius',
      text: 'When you wake up in the morning, tell yourself: the people I deal with today will be meddling, ungrateful, arrogant, dishonest, jealous and surly. They are like this because they can\'t tell good from evil.',
      tags: ['philosophy', 'stoicism'],
      starred: true,
    },
  ],
  reRecs: [
    {
      id: 'rerec-1',
      recommenderHandle: 'bookworm42',
      recommenderName: 'The Bookworm',
      workTitle: 'The Master and Margarita',
      workCreator: 'Mikhail Bulgakov',
      note: 'A wild, funny, and deeply strange novel about the Devil visiting Soviet Moscow. Bookworm42 recommended this to me years ago and it has stuck with me since.',
    },
    {
      id: 'rerec-2',
      recommenderHandle: 'quietreader',
      recommenderName: 'Quiet Reader',
      workTitle: 'Stoner',
      workCreator: 'John Williams',
      note: 'A novel about an ordinary life, told with extraordinary precision. Quiet Reader called it "the most beautiful sad book" and I think that\'s right.',
    },
  ],
  following: [
    { handle: 'bookworm42', displayName: 'The Bookworm' },
    { handle: 'quietreader', displayName: 'Quiet Reader' },
    { handle: 'classicist', displayName: 'The Classicist' },
    { handle: 'nightowl', displayName: 'Night Owl Reads' },
  ],
};
