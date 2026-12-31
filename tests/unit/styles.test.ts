import { readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";

import { sidebarStylesPerTopic } from "../../src/styles";

describe("sidebarStylesPerTopic", () => {
  const topics = Object.keys(sidebarStylesPerTopic);

  test("defines the three experiments", () => {
    expect(topics).toEqual(["56d1ace", "1b4d5fe", "fd53616"]);
  });

  test.each(topics)("%s styles the top-level items", (topic) => {
    expect(sidebarStylesPerTopic[topic]).toContain("ul.top-level > li");
  });

  test.each(topics)("%s styles the inactive items", (topic) => {
    expect(sidebarStylesPerTopic[topic]).toContain(
      "a:not([aria-current='page'])"
    );
  });

  test.each(topics)("%s only uses Starlight's custom properties", (topic) => {
    const props = readFileSync(
      "node_modules/@astrojs/starlight/dist/style/props.css",
      "utf8"
    );

    for (const [, name] of sidebarStylesPerTopic[topic]!.matchAll(
      /var\((--[\w-]+)\)/g
    )) {
      expect(props).toContain(`${name}:`);
    }
  });

  test("each experiment differs from the others", () => {
    expect(new Set(Object.values(sidebarStylesPerTopic)).size).toBe(
      topics.length
    );
  });
});
