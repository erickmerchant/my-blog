import * as Toml from "@std/toml";
import * as Markdown from "@erickmerchant/markdown";
import type { HandcraftNode } from "@handcraft/lib/types";
import { readFile } from "node:fs/promises";

export type Site = {
  host: string;
  title: string;
  author: string;
  description: string;
  projects: Array<Project>;
  bio: Array<HandcraftNode>;
};

export type Project = {
  href: string;
  title: string;
  content: Array<HandcraftNode>;
};

export async function getSite(): Promise<Site> {
  const siteContent = await readFile("./content/site.toml", "utf-8");
  const site = Toml.parse(siteContent) as Site;

  site.bio = await Markdown.parse(site.bio as unknown as string);

  for (const project of site.projects) {
    project.content = await Markdown.parse(
      project.content as unknown as string,
    );
  }

  return site;
}
