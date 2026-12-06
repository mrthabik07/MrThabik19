/* Values worked out from data.ts. You do not need to edit this file. */
import { profile } from "./data";

const handle = (url: string) => url.replace(/\/+$/, "").split("/").pop() ?? url;

export const linkedinHandle = "in/" + handle(profile.links.linkedin);
export const githubHandle = handle(profile.links.github);
export const resumeFile = `${profile.name.trim().replace(/\s+/g, "-")}-Resume.pdf`;
export const city = profile.location.split(",")[0];
