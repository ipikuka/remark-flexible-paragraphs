import { describe, it, expect } from "vitest";
import dedent from "dedent";

import { process } from "./util/index.js";

describe("an escaped bare marker in a paragraph that is split", () => {
  // ******************************************
  it("is a text in the new paragraphs too", async () => {
    const input = dedent`
      a => b \\=> c

      a ~> b \\=> c

      a => **b** \\=>
    `;

    expect(await process(input)).toMatchInlineSnapshot(`
      "
      <p>a</p>
      <div class="flexible-paragraph-wrapper">
        <p class="flexible-paragraph">b => c</p>
      </div>
      <p>a</p>
      <p class="flexible-paragraph">b => c</p>
      <p>a</p>
      <div class="flexible-paragraph-wrapper">
        <p class="flexible-paragraph"><strong>b</strong> =></p>
      </div>
      "
    `);
  });
});
