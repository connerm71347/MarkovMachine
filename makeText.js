/** Command-line tool to generate Markov text. */

const fs = require("fs");
const { MarkovMachine } = require("./markov");
const axios = require("axios");
const process = require("process");

// Make markov machine and generate text
function makeText(text) {
  let mm = new MarkovMachine(text);
  console.log(mm.makeText());
}

// read file, make text
function makeText(path) {
  fs.readFile(path, "utf8", function (err, data) {
    if (err) {
      console.error(`Error reading ${path}: ${err}`);
      process.exit(1);
    } else {
      makeText(data);
    }
  });
}

//read URL, make text
async function makeURLText(url) {
  let resp;
  try {
    resp = await axios.get(url);
  } catch (err) {
    console.error(`Error fetching ${url}: ${err}`);
    process.exit(1);
  }
  makeText(resp.data);
}

// get path/URL from command line
let [method, path] = process.argv.slice(2);

if (method === "file") {
  makeText(path);
} else if (method === "url") {
  makeURLText(path);
} else {
  console.error(`Unknown method: ${method}`);
  process.exit(1);
}
