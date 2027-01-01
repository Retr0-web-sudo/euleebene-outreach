import test from "node:test";
import assert from "node:assert/strict";
import { csvCell } from "../lib/csv.ts";

test("exports everyday text, nulls, dates and numbers consistently", () => {
  assert.equal(csvCell(null), "");
  assert.equal(csvCell("Amina"), "Amina");
  assert.equal(csvCell(-42), "-42");
  assert.equal(csvCell(new Date("2026-12-27T12:00:00Z")), "2026-12-27T12:00:00.000Z");
});
test("quotes and doubles CSV structural characters", () => {
  assert.equal(csvCell('a,b'), '"a,b"');
  assert.equal(csvCell('a"b'), '"a""b"');
  assert.equal(csvCell('a\r\nb'), '"a\r\nb"');
});
test("keeps untrusted formula-like strings and international numbers as text", () => {
  for (const value of ["=1+1", "+22812345678", "-1+2", "@SUM(A1)", " =1", "\uFEFF=3", "\tplain", "\rplain", "\nplain"]) {
    assert.ok(csvCell(value).replace(/^"/, "").startsWith("'"), value);
  }
});
