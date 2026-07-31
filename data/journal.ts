import type { JournalEntry } from "@/types";

export const journalEntries: JournalEntry[] = [
  {
    id: "entry-001",
    date: "2024-01-15",
    title: "Day One. The Decision.",
    excerpt: "I'm 92kg and I can't swim. I've signed up for an IRONMAN. This might be the most insane thing I've ever done.",
    content: `I'm 92kg and I can't swim. I've signed up for an IRONMAN. This might be the most insane thing I've ever done.

But here's the thing about insane decisions — they're the only ones worth making.

I sat with the idea for weeks. Read the race reports. Watched the documentaries. Felt the fear rise every time I thought about 3.8km in open water. And then I pressed register.

There's a quote I keep coming back to: "You don't rise to the level of your goals, you fall to the level of your systems."

So tomorrow I start building systems.`,
    category: "life",
    tags: ["decision", "start", "mindset"],
    lesson: "The hardest part isn't the race. It's the moment you decide to start.",
    stats: [
      { label: "Weight", value: "92kg" },
      { label: "Resting HR", value: "78 bpm" },
    ],
  },
  {
    id: "entry-002",
    date: "2024-03-10",
    title: "First Pool Session. Almost Drowned.",
    excerpt: "Lane 4. I lasted 25 meters before I had to stop and hold the wall. This is going to take a while.",
    content: `Lane 4. I lasted 25 meters before I had to stop and hold the wall.

The instructor watched me thrash my way to the end of the pool and said, very calmly: "You're fighting the water. Stop fighting. Let it hold you."

That's going to be my mantra for a while.

I went back again on Wednesday. And Friday. Each time I got a little further before panicking. Each time the water felt slightly less like an enemy.`,
    category: "training",
    tags: ["swimming", "first", "failure", "growth"],
    lesson: "Stop fighting what you're trying to master. Work with it.",
    stats: [
      { label: "Distance", value: "200m" },
      { label: "Time in Pool", value: "45min" },
    ],
  },
  {
    id: "entry-003",
    date: "2024-06-15",
    title: "First 5K. 32 Minutes. Everything Hurts.",
    excerpt: "Crossed the line at 32:14. My lungs were on fire, my legs were rubber. I cried in the parking lot.",
    content: `Crossed the line at 32:14. My lungs were on fire, my legs were rubber. I cried in the parking lot.

Not from pain. From relief.

Six months ago I couldn't run to the end of the street. Today I ran 5 kilometers without stopping.

The math of improvement is slow until it isn't. You show up day after day feeling like nothing is changing, and then one morning you look back and the gap between who you were and who you are is staggering.`,
    category: "race",
    tags: ["5k", "running", "milestone", "emotion"],
    lesson: "Progress compounds invisibly. Trust the process even when you can't see it.",
    stats: [
      { label: "Distance", value: "5km" },
      { label: "Time", value: "32:14" },
      { label: "Pace", value: "6:27/km" },
      { label: "Heart Rate", value: "178 avg" },
    ],
  },
  {
    id: "entry-004",
    date: "2024-09-20",
    title: "10K. The Run Becomes Real.",
    excerpt: "1:02:41. Two years ago I would have laughed if you told me this would feel like an achievement.",
    content: `1:02:41. Two years ago I would have laughed if you told me this would feel like an achievement.

But here's what I've learned: every distance feels impossible until you do it. Then it feels inevitable.

The secret nobody tells you about endurance sports is that your mind quits long before your body does. The 8km mark today I was sure I was going to walk. Everything in me wanted to stop.

I didn't stop.

That's the only thing that matters.`,
    category: "race",
    tags: ["10k", "running", "mental", "milestone"],
    lesson: "Your mind quits first. Train your mind as hard as your body.",
    stats: [
      { label: "Distance", value: "10km" },
      { label: "Time", value: "1:02:41" },
      { label: "Pace", value: "6:16/km" },
      { label: "Weight", value: "87kg" },
    ],
  },
  {
    id: "entry-005",
    date: "2024-11-01",
    title: "First Brick Session. Swimming Then Cycling.",
    excerpt: "My legs felt like they belonged to someone else when I got on the bike. Apparently this is normal.",
    content: `My legs felt like they belonged to someone else when I got on the bike. Apparently this is normal.

The transition from swimming to cycling is one of the defining challenges of triathlon. Your legs don't know what's happening. Your cardiovascular system is already taxed. And now you're being asked to do something completely different.

Apparently you adapt. Apparently the body learns to switch modes.

I'll believe it when I feel it.`,
    category: "training",
    tags: ["brick", "swimming", "cycling", "triathlon"],
    lesson: "Transitions are trained, not natural. Log the hours.",
    stats: [
      { label: "Swim", value: "600m" },
      { label: "Bike", value: "20km" },
      { label: "Total Time", value: "1:45:00" },
    ],
  },
  {
    id: "entry-006",
    date: "2025-01-01",
    title: "Year Two Begins.",
    excerpt: "The Goa 70.3 is 12 months away. I need to swim 1.9km. Ride 90km. Run 21.1km. Time to get serious.",
    content: `The Goa 70.3 is 12 months away.

I need to swim 1.9km. Ride 90km. Run 21.1km.

Here's where I am right now: I can swim 800m comfortably. I can ride 60km. I can run 15km.

The gaps are real. The timeline is tight. The work is clear.

No more testing the water. Year two is about commitment.`,
    category: "reflection",
    tags: ["planning", "goal-setting", "year-two"],
    lesson: "Map the gap between where you are and where you need to be. Then close it.",
    stats: [
      { label: "Swim Target", value: "1.9km" },
      { label: "Bike Target", value: "90km" },
      { label: "Run Target", value: "21.1km" },
      { label: "Days Out", value: "383" },
    ],
  },
];
