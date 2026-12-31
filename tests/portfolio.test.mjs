import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

// Test the prerendered markup after next build, without starting a server.
const page = async name => (await readFile(".next/server/app/" + name + ".html", "utf8"))
  .replace(/<script\b[^>]*>.*?<\/script>/gs, "");
const tourney = 'href="https://kj-tourney-lab.vercel.app/"';

for (const name of ["index", "projects"]) {
  test(name + " has the intended navigation and a single external app", async () => {
    const html = await page(name);
    const nav = html.match(/<nav\b.*?<\/nav>/s)[0];
    assert.deepEqual([...nav.matchAll(/href="([^"]*)"/g)].map(m => m[1]), ["/", "/projects"]);
    assert.equal((nav.match(/aria-disabled="true"/g) || []).length, 3);
    assert.equal(html.split(tourney).length, 2);
    assert.equal((html.match(/target="_blank"/g) || []).length, 1);
    assert.ok(!html.includes("Research Areas"));
    if (name === "index") {
      assert.match(html, /Applied Analytics\./);
      assert.match(html, /href="\/projects"[^>]*>Explore projects/);
    }
  });
}

test("projects are grouped, complete and alphabetized", async () => {
  const html = await page("projects");
  const lists = [...html.matchAll(/<ul>(.*?)<\/ul>/gs)].map(m =>
    [...m[1].matchAll(/<li>(.*?)<\/li>/gs)].map(row => row[1].replace(/<[^>]+>/g, ""))
  );
  assert.deepEqual(lists.map(list => list.length), [1, 6, 2, 3]);
  for (const list of lists) {
    assert.deepEqual(list, list.toSorted((a,b) => a.localeCompare(b, "en")));
  }
  assert.equal(new Set(lists.flat()).size, 12);
  assert.deepEqual(lists[3], ["Chief of Staff", "Multi-Agent Data Science Team", "Second Brain"]);
  assert.match(html, /<a[^>]+>KJ Tourney Lab/);
  assert.ok(!html.includes("Open app"));
});
