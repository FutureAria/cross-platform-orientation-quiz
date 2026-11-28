import assert from "node:assert/strict";
import { makeQuestions, grade } from "../src/questions.js";

const dates = [
  new Date(2026, 0, 1),
  new Date(2026, 5, 15),
  new Date(2026, 10, 28),
  new Date(2027, 11, 31),
];

for (const today of dates) {
  for (let run = 0; run < 200; run += 1) {
    const questions = makeQuestions(today);
    assert.equal(questions.length, 3);
    const year = questions[0];
    assert.equal(year.options.length, 4);
    const correctYear = year.options.find((o) => o.id === year.answerId);
    assert.equal(correctYear.value, today.getFullYear());
    const month = questions[1].options.find((o) => o.id === questions[1].answerId);
    assert.ok(today.getMonth() + 1 >= month.from && today.getMonth() + 1 <= month.to);
    const day = questions[2].options.find((o) => o.id === questions[2].answerId);
    assert.ok(today.getDate() >= day.from && today.getDate() <= day.to);
  }
}

const questions = makeQuestions(new Date(2026, 10, 28));
const perfect = questions.map((q) => q.answerId);
assert.deepEqual(grade(questions, perfect), { correct: 3, total: 3, rate: 100 });
const partial = [perfect[0], perfect[1], null];
assert.deepEqual(grade(questions, partial), { correct: 2, total: 3, rate: 67 });
assert.deepEqual(grade(questions, [null, null, null]), { correct: 0, total: 3, rate: 0 });

const orders = new Set();
for (let run = 0; run < 100; run += 1) {
  orders.add(makeQuestions(dates[2])[0].options.map((o) => o.id).join());
}
assert.ok(orders.size > 1);

console.log("ok");
