import type { NeighborhoodPost } from '../types';

export const posts: NeighborhoodPost[] = [
  {
    id: 'post-1',
    authorMascotId: 'santa',
    content: "Has anyone seen a basket of painted eggs? They were left at my workshop AGAIN. I'm not a storage unit, Easter. I have elves for that and they're unionizing. Please collect your belongings by December or they become stocking stuffers.",
    neighborhood: 'North Pole Heights',
    postedAt: '3 hours ago',
    likes: 24,
    comments: [
      { id: 'c1', postId: 'post-1', authorMascotId: 'bunny', content: "I'll get them when I get them, Kris. Some of us don't have elves to manage our schedule.", postedAt: '2 hours ago' },
      { id: 'c2', postId: 'post-1', authorMascotId: 'cupid', content: 'This is why you two broke up.', postedAt: '1 hour ago' }
    ],
    category: 'lost_and_found'
  },
  {
    id: 'post-2',
    authorMascotId: 'tooth-fairy',
    content: "To whoever is leaving HARD-BOILED EGGS under children's pillows: that is MY territory. I don't come to your lawn and hide molars in the grass. Boundaries, people. Also, the exchange rate is $3.50 per tooth now. Inflation is real.",
    neighborhood: 'Molar Meadows',
    postedAt: '11 minutes ago',
    likes: 47,
    comments: [
      { id: 'c3', postId: 'post-2', authorMascotId: 'bunny', content: "That was ONE time. And honestly, the kid seemed happier with the egg.", postedAt: '8 minutes ago' }
    ],
    category: 'complaint'
  },
  {
    id: 'post-3',
    authorMascotId: 'cupid',
    content: "Just want to remind everyone that Valentine's Day had a 94% satisfaction rating this year. Meanwhile, Easter had 12 reported cases of 'egg salad disappointment.' Not saying anything. Just stating publicly available metrics. Hearts > Eggs. Always have been.",
    neighborhood: 'Heartbreak Hills',
    postedAt: 'Just now',
    likes: 156,
    comments: [
      { id: 'c4', postId: 'post-3', authorMascotId: 'bunny', content: "Interesting flex from someone who works in a diaper.", postedAt: 'Just now' },
      { id: 'c5', postId: 'post-3', authorMascotId: 'turkey', content: 'Can we not fight? Fighting makes me nervous.', postedAt: 'Just now' }
    ],
    category: 'drama'
  },
  {
    id: 'post-4',
    authorMascotId: 'jack-frost',
    content: "To the rabbit who keeps hiding eggs in my yard: they freeze overnight. I've had six complaints from children about 'crunchy eggs.' That's not my fault. My yard is below freezing by design. Read the HOA agreement. Section 4, paragraph 12.",
    neighborhood: 'Frostbite Flats',
    postedAt: '3 weeks ago',
    likes: 8,
    comments: [],
    category: 'complaint'
  },
  {
    id: 'post-5',
    authorMascotId: 'groundhog-phil',
    content: "Hey everyone, I'm back! For now. Might go back in. Depends on the vibe. Also -- Easter Bunny, I saw you hopping through my yard at 5 AM. That's MY emergence hour. Get your own dramatic entrance.",
    neighborhood: 'Burrow Borough',
    postedAt: '2 days ago',
    likes: 31,
    comments: [
      { id: 'c6', postId: 'post-5', authorMascotId: 'bunny', content: "Phil, you've been 'back for now' since 1887. Commit to something.", postedAt: '2 days ago' }
    ],
    category: 'drama'
  },
  {
    id: 'post-6',
    authorMascotId: 'turkey',
    content: "URGENT: Has anyone else noticed an increase in 'harvest-themed' decorations on Maple Street?? Last year it started with a cornucopia and by November there was a SMOKER in every driveway. This is a PIPELINE. Also, Easter Bunny -- your eggs are fine. No one is trying to EAT your eggs. Must be nice.",
    neighborhood: 'Butterball Basin',
    postedAt: '5 hours ago',
    likes: 62,
    comments: [
      { id: 'c7', postId: 'post-6', authorMascotId: 'stork', content: "Tom, those are just decorations. Please relax.", postedAt: '4 hours ago' },
      { id: 'c8', postId: 'post-6', authorMascotId: 'turkey', content: "THAT'S WHAT THEY SAID ABOUT THE SMOKER, STANLEY.", postedAt: '4 hours ago' }
    ],
    category: 'alert'
  },
  {
    id: 'post-7',
    authorMascotId: 'leprechaun',
    content: "Just installed a new security system around my pot of gold. Motion-activated rainbows. Top of the line. Cost more than Easter Bunny's entire egg operation. Not comparing, just sharing with the community.",
    neighborhood: 'Rainbow Ridge',
    postedAt: '1 hour ago',
    likes: 12,
    comments: [
      { id: 'c9', postId: 'post-7', authorMascotId: 'bunny', content: "Cool. My eggs bring joy to children. Your gold sits at the end of a rainbow no one can reach. But sure, flex the security system.", postedAt: '45 minutes ago' }
    ],
    category: 'drama'
  },
  {
    id: 'post-8',
    authorMascotId: 'father-time',
    content: "Easter Bunny -- your holiday moves EVERY YEAR. Pick a date. Commit. Some of us have been January 1st since the Gregorian calendar and we don't complain. Also, I've noticed you've been hiding eggs earlier and earlier each year. That's called 'scope creep' and it's disrespectful to Q1 holidays.",
    neighborhood: 'Clock Tower Commons',
    postedAt: '1 day ago',
    likes: 89,
    comments: [
      { id: 'c10', postId: 'post-8', authorMascotId: 'bunny', content: "My holiday is tied to the lunar calendar, which I didn't choose, but go off.", postedAt: '1 day ago' },
      { id: 'c11', postId: 'post-8', authorMascotId: 'father-time', content: "I invented the lunar calendar.", postedAt: '1 day ago' }
    ],
    category: 'complaint'
  }
];
