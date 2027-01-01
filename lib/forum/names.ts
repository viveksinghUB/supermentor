const FIRST = [
  "Curious", "Bright", "Calm", "Clever", "Brave", "Kind", "Quick", "Quiet", "Sunny", "Steady", "Cheerful", "Gentle",
  "Lively", "Patient", "Honest", "Nimble", "Merry", "Bold", "Careful", "Eager", "Happy", "Keen", "Lucky", "Wise",
];
const SECOND = [
  "Peacock", "Tiger", "Otter", "Falcon", "Parrot", "Elephant", "Dolphin", "Panda", "Koel", "Hornbill", "Gecko", "Yak",
  "Sparrow", "Turtle", "Rhino", "Heron", "Squirrel", "Owl", "Myna", "Camel", "Firefly", "Leopard", "Crane", "Deer",
];

/** A made-up name that stays the same for one person, so nobody types a real one. */
export function nameFor(id: string) {
  let hash = 2166136261;
  for (const char of id) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619) >>> 0;
  const first = FIRST[hash % FIRST.length];
  const second = SECOND[Math.floor(hash / 24) % SECOND.length];
  return `${first} ${second} ${10 + (Math.floor(hash / 576) % 90)}`;
}
