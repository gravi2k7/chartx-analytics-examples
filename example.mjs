import {readFileSync} from "node:fs";
import {chartx} from "chartx-analytics";
const samples = JSON.parse(readFileSync("samples.json","utf8"));
const route = process.argv[2] ?? "indicators/batch";
if (!Object.hasOwn(samples,route)) throw Error("Unknown example");
console.log(await chartx(process.env.CHARTX_KEY)(route,samples[route]));
