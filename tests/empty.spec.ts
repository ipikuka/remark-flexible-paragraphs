import { describe, it, expect } from "vitest";
import dedent from "dedent";

import { process } from "./util/index.js";

describe("the markers without a content", () => {
  // ******************************************
  it.each(["=>", "~>", "~w|>", "=:w:>", "=> ~>"])(
    "a paragraph that has nothing but the markers stays as it is written: %s",
    async (input) => {
      expect(await process(input)).toBe(`\n<p>${input}</p>\n`);
    },
  );

  // ******************************************
  it("does not break the rest of the document", async () => {
    const input = dedent`
      text

      =>

      - ~>

      > =>

      ~> text
    `;

    expect(await process(input)).toMatchInlineSnapshot(`
      "
      <p>text</p>
      <p>=></p>
      <ul>
        <li>~></li>
      </ul>
      <blockquote>
        <p>=></p>
      </blockquote>
      <p class="flexible-paragraph">text</p>
      "
    `);
  });

  // ******************************************
  it("a marker without a content is dropped if there is another content in the paragraph", async () => {
    const input = dedent`
      text =>

      ~> => text

      => ~w> **text** ~>
    `;

    expect(await process(input)).toMatchInlineSnapshot(`
      "
      <p>text</p>
      <div class="flexible-paragraph-wrapper">
        <p class="flexible-paragraph">text</p>
      </div>
      <p class="flexible-paragraph flexiparaph-warning"><strong>text</strong></p>
      "
    `);
  });
});
