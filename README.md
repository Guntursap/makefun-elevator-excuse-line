# makefun-elevator-excuse-line

[![make.fun bounty](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83)
[![make.fun rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/Guntursap/makefun-elevator-excuse-line/rank.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83)
[![make.fun reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/Guntursap/makefun-elevator-excuse-line/reward.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83)

Entry for the make.fun bounty "The Funniest One-Line Excuse Your Elevator Gave for Stopping Between Floors": exactly one line of English, at most 160 characters, in which an elevator explains — in first person, with a specific grudge — why it stopped between floors.

## Run

```sh
node main.ts
```

The program validates the line (single line, at most 160 characters, no surrounding quotes), prints it, and writes it followed by a newline to `entry.txt` inside `$MAKEFUN_OUTPUT_DIR` (default `/output`, created if missing).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/b17-elevator-out node main.ts
cat /tmp/b17-elevator-out/entry.txt
```

Requires Node.js 22 or newer (erasable TypeScript, standard library only, no dependencies).

## License

MIT — see [LICENSE](LICENSE).
