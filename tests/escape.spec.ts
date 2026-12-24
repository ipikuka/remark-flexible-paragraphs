import { describe, it, expect } from "vitest";
import dedent from "dedent";

import { process } from "./util/index.js";

describe("escaping the bare markers", () => {
  // ******************************************
  it("a bare marker after a backslash is not a marker, the backslash is removed", async () => {
    const input = dedent(`
      x \\\\=> y and a \\\\~> b

      \\\\=> at the beginning

      \\\\~> at the beginning
    `);

    expect(await process(input)).toMatchInlineSnapshot(`
      "
      <p>x => y and a ~> b</p>
      <p>=> at the beginning</p>
      <p>~> at the beginning</p>
      "
    `);
  });

  // ******************************************
  it("an escaped bare marker in a nested phrasing content", async () => {
    const input = dedent(`
      **x \\\\=> y** and ~> z
    `);

    expect(await process(input)).toMatchInlineSnapshot(`
      "
      <p><strong>x => y</strong> and</p>
      <p class="flexible-paragraph">z</p>
      "
    `);
  });

  // ******************************************
  it("only the bare marker is escaped, the other marker splits", async () => {
    const input = dedent(`
      x \\\\=> y => z
    `);

    expect(await process(input)).toMatchInlineSnapshot(`
      "
      <p>x => y</p>
      <div class="flexible-paragraph-wrapper">
        <p class="flexible-paragraph">z</p>
      </div>
      "
    `);
  });

  // ******************************************
  it("a marker with a classification or an alignment is never escaped", async () => {
    const input = dedent(`
      x \\\\~w|> y
    `);

    expect(await process(input)).toMatchInlineSnapshot(`
      "
      <p>x \\</p>
      <p class="flexible-paragraph flexiparaph-warning flexiparaph-align-center" style="text-align:center">y</p>
      "
    `);
  });

  // ******************************************
  it("a backslash before an escaped bare marker", async () => {
    const input = dedent(`
      x \\\\\\\\=> y
    `);

    expect(await process(input)).toMatchInlineSnapshot(`
      "
      <p>x \\=> y</p>
      "
    `);
  });
});
