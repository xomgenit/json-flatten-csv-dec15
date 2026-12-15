# json-flatten-csv-dec15

[![make.fun · u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/xomgenit/json-flatten-csv-dec15/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/xomgenit/json-flatten-csv-dec15/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

Fast nested JSON flattener to dotted-column CSV in Node, standard
library only. One `JSON.parse` and one recursive walk per row: nested
plain objects flatten into dotted column names (`user.name`), arrays
stay compact JSON text, null and missing fields are empty cells, and
an empty object names no column. Columns are collected in a `Map`
(so `__proto__` and `constructor` are ordinary names), sorted in
JavaScript's default string order, and each row's cells are placed by
column position. Fields are quoted exactly when they hold a comma, a
double quote, an LF or a CR, with inner quotes doubled; every line
ends with one LF.

## How to run

```sh
node main.ts
```

Reads the JSON array of objects in `/input/<id>.in` and writes the CSV
table to `/output/<id>.out`. `MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR`
override the directories for local testing.

## License

MIT — see [LICENSE](LICENSE).

---

Built for make.fun. Referral: x90fkarn
