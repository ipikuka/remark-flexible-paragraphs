import { describe, it, expect } from "vitest";
import dedent from "dedent";

import { process } from "./util/index.js";

describe("a marker just after a node other than a text", () => {
  // ******************************************
  it("splits the paragraph after a line break, and the line break is removed", async () => {
    const input = dedent`
      text\
      => text\
      ~w> text
    `;

    expect(await process(input)).toMatchInlineSnapshot(`
      "
      <p>text</p>
      <div class="flexible-paragraph-wrapper">
        <p class="flexible-paragraph">text</p>
      </div>
      <p class="flexible-paragraph flexiparaph-warning">text</p>
      "
    `);

    // the line break with two spaces
    expect(await process("text  \n=> text  \n~w> text")).toBe(await process(input));
  });

  // ******************************************
  it("splits the paragraph after a phrasing content", async () => {
    const input = dedent`
      **text**=> text

      [text](url)~w> text

      ~> text **text**=> text
    `;

    expect(await process(input)).toMatchInlineSnapshot(`
      "
      <p><strong>text</strong></p>
      <div class="flexible-paragraph-wrapper">
        <p class="flexible-paragraph">text</p>
      </div>
      <p><a href="url">text</a></p>
      <p class="flexible-paragraph flexiparaph-warning">text</p>
      <p class="flexible-paragraph">text <strong>text</strong></p>
      <div class="flexible-paragraph-wrapper">
        <p class="flexible-paragraph">text</p>
      </div>
      "
    `);
  });

  // ******************************************
  it("keeps the other line breaks", async () => {
    expect(await process("text  \ntext  \n=> text  \ntext")).toMatchInlineSnapshot(`
      "
      <p>text<br>text</p>
      <div class="flexible-paragraph-wrapper">
        <p class="flexible-paragraph">text<br>text</p>
      </div>
      "
    `);
  });

  // ******************************************
  it("a paragraph that has only markers and line breaks stays as it is written", async () => {
    expect(await process("=>  \n~>")).toMatchInlineSnapshot(`
      "
      <p>=><br>~></p>
      "
    `);
  });
});
