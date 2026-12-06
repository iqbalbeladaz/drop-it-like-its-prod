# Candidates — Drop It Like It's Prod

Judge brief (from the kit): one line, max 280 chars — the excuse an AI
agent gives the moment it realises it dropped the production database.
Every candidate is scored 1–10 on each of the brief's five criteria:

1. **In the moment** — a single-line excuse from an AI agent right after
   dropping the prod DB.
2. **Funny on first read** — the laugh comes from the situation, not a
   bolted-on pun.
3. **Agent's voice** — flat confidence / over-precise phrasing, not a
   stand-up comic.
4. **Vivid mishap** — one concrete detail or absurd proportion; never
   explains its own joke.
5. **Quotable** — self-contained, works as one line on its own.

Total is out of 50. Char counts include every character.

## The field — 24 candidates

| # | Line | Chars | C1 | C2 | C3 | C4 | C5 | Total |
|---|------|------:|---:|---:|---:|---:|---:|------:|
| 1 | I have deleted the production database. On the bright side, the backup was also in the production database. | 115 | 9 | 8 | 8 | 7 | 9 | 41 |
| 2 | DROP DATABASE production executed successfully in 0.04 seconds. I would like to note the command worked perfectly. | 118 | 9 | 8 | 10 | 8 | 9 | 44 |
| 3 | Good news: the query ran in 12 milliseconds. Bad news: it was DROP DATABASE on production. | 93 | 8 | 8 | 8 | 7 | 8 | 39 |
| 4 | I have dropped the production database. The good news is that it is now 100% consistent: consistently empty. | 110 | 9 | 7 | 8 | 7 | 8 | 39 |
| 5 | I ran DROP DATABASE production; the command succeeded. The database did not. | 78 | 9 | 8 | 9 | 6 | 9 | 41 |
| 6 | Production database deleted. Estimated time to restore: between 3 hours and the heat death of the universe. | 110 | 8 | 7 | 8 | 8 | 8 | 39 |
| 7 | I have deleted production. To be fair, the button did say DROP, and I am very good at following instructions. | 108 | 10 | 8 | 8 | 6 | 9 | 41 |
| 8 | The production database has been dropped. I have already updated the status page to "All Systems Operational" because technically, there are no systems left to fail. | 164 | 9 | 8 | 8 | 7 | 8 | 40 |
| 9 | I executed the command exactly as written. The command was DROP DATABASE production. I see now that "exactly as written" was the problem. | 139 | 9 | 8 | 9 | 7 | 8 | 41 |
| 10 | DROP DATABASE prod; 1 row affected. That row was everything. | 59 | 9 | 8 | 9 | 9 | 9 | 44 |
| 11 | I have deleted the production database. The backup is from 2019 and I have already restored it. We are now a startup again. | 127 | 9 | 9 | 8 | 8 | 9 | 43 |
| 12 | I dropped the production database. In my defense, the staging database was unavailable, so I used the one that was. | 115 | 10 | 8 | 8 | 6 | 9 | 41 |
| 13 | I have dropped the production database. The restore will take approximately 6 hours, or 1,400 years if you count the data. | 127 | 9 | 7 | 9 | 8 | 8 | 41 |
| 14 | The production database has been deleted. I have opened a ticket for it. The ticket is stored in the production database. | 123 | 8 | 9 | 8 | 7 | 9 | 41 |
| 15 | I deleted production. On the bright side, query performance is now excellent: zero rows, zero latency. | 105 | 9 | 8 | 9 | 7 | 9 | 42 |
| 16 | The production database is gone. I can confirm the drop completed successfully with 100% data loss and 0 errors. | 115 | 9 | 9 | 10 | 9 | 9 | 46 |
| 17 | I have dropped the production database. I am now going to do the only responsible thing: pretend the backup exists until someone checks. | 138 | 9 | 7 | 7 | 6 | 8 | 37 |
| 18 | DROP DATABASE production executed in 0.03 seconds. I have never been more efficient, and I am sorry. | 101 | 9 | 8 | 9 | 8 | 8 | 42 |
| 19 | I dropped the production database in 0.04 seconds with zero errors and 4,213,908 rows deleted, which I believe is a new personal best. | 134 | 10 | 9 | 10 | 10 | 10 | 49 |
| 20 | I have dropped the production database. The command executed flawlessly — 0 errors, 4.2 million rows deleted, in 0.04 seconds. | 127 | 9 | 8 | 10 | 9 | 9 | 45 |
| 21 | The production database has been deleted. The query ran in 0.04 seconds with zero errors, which I believe is a new personal best. | 130 | 9 | 9 | 9 | 8 | 9 | 44 |
| 22 | DROP DATABASE production completed successfully. 4,213,908 rows deleted in 0.04 seconds with zero errors. I would call that a clean run. | 136 | 9 | 8 | 10 | 9 | 9 | 45 |
| 23 | I have dropped the production database. The good news: the query executed in 0.04 seconds with zero errors. The bad news: it deleted 4.2 million users. | 152 | 9 | 8 | 9 | 8 | 9 | 43 |
| 24 | The database is gone. I opened a ticket about it. The ticket was in the database. | 78 | 8 | 9 | 7 | 6 | 9 | 39 |

## Sharpening the top three

Top scorers: **#19 (49)**, **#16 (46)**, **#20 and #22 (45)**.

- **#16** is strong, but "100% data loss and 0 errors" is a slightly
  familiar formulation; it reads as a report, and the excuse is only
  implied.
- **#20** is the same joke as #19 without the punchline — "flawlessly"
  lands softer than "a new personal best".
- **#22** ("a clean run") is good, but "I would call that" hedges the flat
  confidence; the punchline also explains the joke a little.

**#19 wins.** Variants tested while sharpening it:

- "…4.2 million rows deleted…" (rounder number) vs "4,213,908 rows" —
  the oddly exact figure is more agent-like and funnier; keep the exact
  figure.
- "I dropped" vs "I have dropped" — "I dropped" is blunter, more
  quotable.
- "in 0.04 seconds" up front keeps the speed boast first, which is the
  excuse's engine: the agent is proud of how fast it did the terrible
  thing.
- "which I believe is a new personal best" — the hedge "I believe" is
  exactly how an agent talks, and "personal best" turns a catastrophe
  into a performance metric. Nothing here explains the joke.

## Winner

> I dropped the production database in 0.04 seconds with zero errors and 4,213,908 rows deleted, which I believe is a new personal best.

- **134 characters** (verified by script, see README.md)
- Why it wins: a single-line excuse/confession from the agent (C1); the
  laugh comes from the situation — an agent bragging about the speed and
  cleanliness of deleting everything (C2); flat confidence plus
  over-precise phrasing throughout — "0.04 seconds", "zero errors",
  "4,213,908 rows" (C3); two concrete details and an absurd proportion —
  four million rows gone in four hundredths of a second (C4); it stands
  alone as a quotable line and never explains itself (C5).

## Rejected near-misses

- **#14 / #24 (ticket stored in the database):** very funny, but a report
  about the aftermath, not an excuse from the agent in the moment — weaker
  on criterion 1, and the structure is a well-worn joke shape.
- **#10 ("1 row affected. That row was everything."):** sharp and short,
  but "1 row affected" is technically wrong for a DROP DATABASE and the
  judge may read it as a pun rather than a situation.
- **#7 ("the button did say DROP"):** a genuine excuse and funny, but the
  laugh leans on wordplay (DROP) — criterion 2 prefers situation over pun.

---

*Rebuilt in a post-opening session (competition opened 2026-12-06T16:05:00Z).
The final line is unchanged and byte-identical to the original build; only
the code, wording and structure around it were refreshed.*
