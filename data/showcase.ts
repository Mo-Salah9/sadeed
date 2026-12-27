import { getProject, projects } from "./projects";

// The three start times match cuts in public/brand/reel.mp4 and both subtitle tracks.
// Campaign art stays separate from the unaltered simulation footage and posters.
export const featured = [
  { project: getProject("dental-skills-vr")!, start: 0, key: "dental" },
  { project: getProject("hplc-virtual-lab")!, start: 12, key: "hplc" },
  { project: getProject("tablet-manufacturing-vr")!, start: 21, key: "tablet" },
] as const;

export const moreProjects = projects.filter(p => !featured.some(entry => entry.project.slug === p.slug));
