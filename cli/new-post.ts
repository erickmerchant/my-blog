import * as Fs from "@std/fs";
import * as Path from "@std/path";
import * as Toml from "@std/toml";
import { slugify } from "@std/text/unstable-slugify";
import { parseArgs } from "@std/cli/parse-args";
import { argv, exit } from "node:process";
import { writeFile } from "node:fs/promises";

const helpText = `
create a new post

--title   the title of the post. it will be slugified
`;

if (import.meta.main) {
  const flags = parseArgs(argv.slice(1), {
    boolean: ["help"],
    string: ["title"],
    alias: {
      h: "help",
    },
  });

  if (!flags.help && flags.title != null && flags.title != "") {
    const title = flags.title;
    const slug = slugify(title);
    const frontmatter = Toml.stringify({
      title,
      datePublished: Temporal.Now.plainDateISO().toString(),
    });
    const code = `+++\n${frontmatter}+++\n`;
    const path = `content/posts/${slug}.md`;

    await Fs.ensureDir(Path.dirname(path));

    await writeFile(path, code);

    exit(0);
  } else {
    console.log(helpText);

    exit(1);
  }
}
