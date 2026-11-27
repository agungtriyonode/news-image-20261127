[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/agungtriyonode/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/agungtriyonode/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

# World News — Friday, 27 November 2026

A newspaper front page that sums up the world's news of Friday, 27 November 2026 in one image: an Iranian drone strike in Kuwait that kills two Italian workers, with Iran denying responsibility; Israel killing 10 people in Gaza as Hamas weighs its response; net migration to the U.K. falling to its lowest since 1997; Gérard Depardieu ordered to stand trial over an alleged rape in 2018; and Gukesh and Sindarov drawing Game 3 of the World Championship. Also today: a diesel tanker capsizes off Ibiza, the Ebola outbreak in Congo passes 12,000 cases, and Black Friday sales open worldwide. Built for the [make.fun bounty "Sum up 27 November's world news in one image"](https://make.fun/bounty/news-image-20261127).

## Run

Node 22. The program copies `entry.png` to the output directory:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

It writes the same bytes on every run, with no network access. The image is 1024×1024 and under 1 MiB.
