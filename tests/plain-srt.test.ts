import { expect, test } from "bun:test";
import { formatSrt } from "../src/build/subtitles.ts";

test("plain SRT preserves text and timing outside inline formatting", () => {
  const text = "<B><i>A\n<U>١۲</U></i></b> <title>٣</title>";
  const ruby = "<ruby>東<rp>(</rp><rt>とう</rt><rp>)</rp></ruby><ruby>京<rt>きょう</rt></ruby>";
  expect(formatSrt([{ start: 0, end: 2.5, text }, { start: 3, end: 4, text: ruby }]))
    .toBe("1\n00:00:00,000 --> 00:00:02,500\nA\n12 <title>3</title>\n\n2\n00:00:03,000 --> 00:00:04,000\n東京\n");
  expect(formatSrt([{ start: 0, end: 1, text: "٠١٢٣٤٥٦٧٨٩ ۰۱۲۳۴۵۶۷۸۹ ００" }]))
    .toContain("0123456789 0123456789 ００");
});
