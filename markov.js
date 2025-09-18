/** Textual markov chain generator */

class MarkovMachine {
  /** build markov machine; read in text.*/

  constructor(text) {
    let words = text.split(/[ \r\n]+/);
    this.words = words.filter((c) => c !== "");
    this.makeChains();
  }

  /** set markov chains:
   *
   *  for text of "the cat in the hat", chains will be
   *  {"the": ["cat", "hat"], "cat": ["in"], "in": ["the"], "hat": [null]} */

  makeChains() {
    const chains = new Map();

    for (let i = 0; i < this.words.length; i++) {
      const word = this.words[i];
      const next = i + 1 < this.words.length ? this.words[i + 1] : null;

      if (chains.has(word)) {
        chains.get(word).push(next);
      } else {
        chains.set(word, [next]);
      }
    }

    this.chains = chains;
  }

  // helper: pick a random element from an array- kind of like a dice roll
  static choice(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  /** return random text from chains */

  makeText(numWords = 100) {
    if (!this.chains || this.chains.size === 0) return "";

    const keys = Array.from(this.chains.keys()).filter((k) => k !== null);
    if (keys.length === 0) return "";

    let key = MarkovMachine.choice(keys);
    const out = [];

    for (let i = 0; i < numWords; i++) {
      if (key === null) break;
      const choices = this.chains.get(key);
      if (!choices || choices.length === 0) break;

      out.push(key);

      const next = MarkovMachine.choice(choices);
      if (next === null) break;
      key = next;
    }

    return out.join(" ");
  }
}

module.exports = { MarkovMachine };
