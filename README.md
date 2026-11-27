# Gulf Dusk — Friday 27 November 2026

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/seaegean/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/seaegean/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

A make.fun news-image entry: one image summing up the world news of
Friday 27 November 2026, in the style of a classic newspaper front
page. Entry name: Gulf Dusk.

Bounty: https://make.fun/bounty/news-image-20261127
Referral code: `cqypmhf6`

## The front page

**Lead — "DRONES OVER KUWAIT":** Two Italian technicians were killed
in a drone attack on a Kuwaiti air-defence site, and two more people
were wounded. Kuwait and Italy blame Tehran for the attack; Iran denies
any role and has called for a joint inquiry. The attack itself came on
Thursday; the denials, the condemnation from Gulf states and the calls
for an inquiry led Friday's news. The illustration beside the story is
drawn, and is labelled as such on the page.

**Ukraine — "ZELENSKYY WARNS OF NEW MASS STRIKE":** President
Zelenskyy said in his nightly address on Thursday that Ukraine has
information Russia is preparing a new mass strike in the coming days,
with energy and logistics sites the target, and told Ukrainians to pay
attention to air-raid alerts. It was the second such warning this week.

**Health — "EBOLA PASSES 12,000 CASES":** DR Congo reports 12,021
confirmed Ebola cases and 5,904 deaths, according to government data,
while fighting hampers the aid response.

**Europe — "DE COS TO LEAD THE ECB":** Eurozone leaders picked Spain's
Pablo Hernández de Cos to succeed Christine Lagarde as president of the
European Central Bank when she steps down in February.

**In brief:** North Korea reportedly suspends military aid to Russia.
Trump urges Putin to end aggression in Europe. Gulf states condemn the
Kuwait attack. US trading partners reject the new tariff justification.

## Accuracy notes

- The lead is framed honestly on the page: the attack came on Thursday
  26 November and the page says so — the story leads because its
  fallout dominated Friday's news cycle, not because it happened on
  Friday.
- Blame is attributed where it is a claim ("Kuwait and Italy blame
  Tehran", "Iran denies any role"), never stated as settled fact.
- The Zelenskyy warning was delivered on Thursday evening and reported
  widely on Friday; the page does not claim the strike itself happened.
- The ECB choice was made by eurozone leaders on Thursday; the page
  says the appointment takes effect in February, after formal approval
  in December.
- The Ebola figures are the DR Congo government's, as reported.
- Nothing on the page re-uses an earlier day's lead: no Hormuz tankers
  (25 November), no Kim Jong Un nuclear call (26 November lead of the
  previous entry), no Tai Po fire (26 November 2025).
- The illustration is a drawn illustration, labelled as such on the page
  — not a photograph.
- Date on the page: FRIDAY 27 NOVEMBER 2026.

## The image

`entry.png` — "Gulf Dusk" classic newspaper front page, 1024×1024,
drawn programmatically with Python/PIL.

- Size: 131,378 bytes (under the 1 MiB limit)
- Dimensions: 1024 × 1024
- SHA-256: `e5edb1c6cdc9645ec2bdcf0d7b0020285fb92c6d335985f6fe2c8710b3f76bee`

## Run

`main.ts` is a deterministic, stdlib-only program (Node 22+, no network).
It reads `entry.png` from the repository, writes an identical copy to
the output directory (default `/output/entry.png`), and re-reads the
copy to confirm it matches before finishing.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Run twice and the two outputs are byte-identical to `entry.png`
(verified with `cmp` and matching SHA-256 hashes).

## License

MIT — see [LICENSE](LICENSE).
