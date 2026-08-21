/**
 * Notes from the work.
 *
 * NOTE ON COPY: the title and dek are Sourav's. The body below is a draft
 * written from the title and is his to replace. Posts are plain paragraph
 * arrays rather than markdown because there is one of them; reach for a
 * content pipeline when that stops being true.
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
];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}
