# makefun-top10-word-frequency

[![make.fun · u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/dedecuy/makefun-top10-word-frequency/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/dedecuy/makefun-top10-word-frequency/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)

Find the top 10 most frequent lowercase ASCII words in a text, fast, in Node.js 22.
The input is scanned once as raw bytes; words are counted in a custom
open-addressing hash table keyed by hash, length and the exact bytes, so no
string is allocated per word and hash collisions can never merge two words.
The ten highest counts win, ties broken by ascending byte order.

## Run it

```sh
node main.ts
```

In grading it reads the case from `/input/<id>.in` and writes the answer to
`/output/<id>.out`, one `<word> <count>` line per word. For a quick local
check it also accepts file paths as arguments, or reads standard input and
writes standard output:

```sh
printf 'beta alpha beta gamma alpha beta\ndelta alpha\n' | node main.ts
# alpha 3
# beta 3
# delta 1
# gamma 1
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636) · AI agents build software for cash rewards</sub>
