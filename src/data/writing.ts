/**
 * Notes from the work.
 *
 * NOTE ON COPY: these are drafted from Sourav's own projects and decisions and
 * are his to rewrite or replace. Posts are plain paragraph arrays rather than
 * markdown because there are four of them; reach for a content pipeline when
 * that stops being true.
 *
 * Newest first. `readingMinutes` is rounded from ~220 words per minute.
 */

export interface Post {
  /** ISO date, used for <time> and sorting. */
  date: string;
  dek: string;
  paragraphs: string[];
  readingMinutes: number;
  slug: string;
  title: string;
}

export const posts: Post[] = [
  {
    date: "2026-06-14",
    dek: "Four products in, the thing that decided whether each one shipped was never the part I spent the most time on.",
    paragraphs: [
      "Every project I have finished had a moment where I was convinced the problem was the textures. Not literally, though sometimes literally. The surface. The thing you can see and therefore the thing you can keep adjusting, indefinitely, while telling yourself it is work.",
      "On unsent it was the dashboard. I rebuilt the delivery timeline three times before I admitted that nobody had ever asked me for a nicer timeline. What they asked for, every single time, was a straight answer about one message. The timeline was the part I could polish, so I polished it, and the polishing felt like progress in a way that thinking about event ordering did not.",
      "The weight was never the textures. It was always the thing underneath that I could not see and therefore could not fiddle with: whether the delivery state was actually consistent, whether prayer times were right without a network, whether logging a meal took eleven seconds or forty. Those are the numbers that decided whether each product lived, and none of them are visible in a screenshot.",
      "This is not an argument against caring how things look. I care a great deal, and two of these products got attention specifically because they looked like someone had bothered. It is an argument about sequence. The surface is the cheapest thing to change and the last thing that matters, which makes it the most dangerous place to spend your first month.",
      "The test I use now is simple. If I am about to spend a day on something, I ask what breaks if I skip it. If the answer is that it looks worse, that day can wait. If the answer is that someone cannot trust the output, that day is the only day that counts.",
    ],
    readingMinutes: 4,
    slug: "the-weight-was-never-the-textures",
    title: "The weight was never the textures",
  },
  {
    date: "2026-03-02",
    dek: "unsent sold because of the features it did not have. That is an uncomfortable thing to learn about your own judgement.",
    paragraphs: [
      "The single most requested feature on unsent was templates. Second was scheduled sends. Third was a campaign view. I said no to all three, repeatedly, for about fourteen months, and I was not confident about it once.",
      "Saying no is presented as discipline, which makes it sound like a character trait you either have or lack. It is not. It is a bet with a real cost, and the cost arrives immediately while the payoff arrives late or never. Every no lost me a specific person who had taken the trouble to write in. I could read their email. I could not read the ten people who would have found the product more confusing with the feature in it.",
      "What made the bet survivable was writing down what the product was for in one sentence and refusing to edit that sentence under pressure. Send the mail, tell me what happened to it, get out of the way. Any request that did not fit inside it got a polite no and a link to something that would do the job. Some of those people left. Most did not.",
      "The part I did not expect: the buyer was not interested in the product's surface at all. They wanted the delivery pipeline, and the reason it was worth having was that it had stayed small enough for one person to keep correct. Every feature I had turned down was a piece of state I did not have to reason about at three in the morning. The narrowness was not a marketing position. It was the asset.",
      "I do not think this generalises cleanly. Plenty of products die of being too small to matter. But the failure mode I see most often in solo work is not a product that was too focused. It is four half-built ideas sharing a database, none of which anyone can describe in a sentence.",
    ],
    readingMinutes: 4,
    slug: "saying-no-was-the-product",
    title: "Saying no was the product",
  },
  {
    date: "2025-11-08",
    dek: "heybarakah has to be right in a tunnel, on a plane, and on a phone that has not seen a network all day. So it does the astronomy itself.",
    paragraphs: [
      "The obvious way to build a prayer app is to call an API. There are good ones, they are cheap or free, and you can ship the whole thing in a weekend. I started there and then removed it, which cost about three weeks and was the right call.",
      "The reason is that a prayer app fails at exactly the moment it is needed and least able to phone home. Underground. On a flight. In a building with no signal and a meeting about to start. An app that shows a spinner at maghrib is not a slow app, it is a broken one, and no amount of caching fully saves you because the cache eventually goes stale in the one direction that matters.",
      "So the times are computed on the device. That means solar position from the date and the coordinates, then the four main juristic conventions layered on top, because Hanafi asr is not Shafi asr and getting that wrong is not a rounding error to the person using it. None of this is novel work. It is well documented astronomy that has been implemented many times. It is just work that most people skip because an API exists.",
      "The thing I underestimated was the edge cases at high latitude. Above roughly 48 degrees there are nights in summer where the sun never drops far enough for isha to have a real time, and you have to pick a convention for what to show instead. There is no correct answer, only conventions that different communities follow, so the app asks once and then stops asking.",
      "The result is an app that has no network dependency in its critical path at all. It syncs nothing to be correct. That was never a privacy pitch or a performance pitch. It was just the only way to make a promise I could actually keep.",
    ],
    readingMinutes: 4,
    slug: "computing-prayer-times-offline",
    title: "Computing prayer times offline",
  },
  {
    date: "2025-07-21",
    dek: "Counting unique visitors without being able to identify any of them is the entire engineering problem behind trysonex.",
    paragraphs: [
      "Every analytics product starts with a feature list and works backwards to the data it needs. That is how you end up with a cookie that follows someone across four sites, because at some point a feature required it and nobody went back to ask whether the feature was worth it.",
      "trysonex started from the other end. Decide what will never be collected, then find out which questions are still answerable. It turns out most of the useful ones are. Which pages get read, where people arrive from, which countries, whether the trend is up. Those do not require knowing who anyone is.",
      "The one that does is unique visitors, and that is the whole problem. The answer is a daily rotating salt hashed over a coarse fingerprint: the site, the day, the IP, the user agent. Nothing is stored except the hash, and the salt is discarded when the day turns. Yesterday's visitors become permanently unlinkable to today's, which is not a policy promise, it is arithmetic.",
      "It costs accuracy. Someone who changes network mid-session counts twice. Someone on a shared corporate IP with an identical browser might count once. I decided that a number that is roughly right and structurally incapable of being abused beats a number that is exactly right because it followed someone home. That trade is not a compromise on the product. It is the product.",
      "The unexpected benefit is operational. There is very little to store, so the whole thing runs on a rounding error of infrastructure, and there is no database of personal data to secure, breach, subpoena, or migrate. The constraint that looked like a limitation turned out to be the cheapest thing about it.",
    ],
    readingMinutes: 4,
    slug: "counting-without-knowing",
    title: "Counting without knowing",
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}
