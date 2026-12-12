// src/routes/work/[slug]/+page.ts
// Finds the project for the URL, for example /work/annybest.
//
// WHY entries():
// The page is prerendered (built ahead of time). SvelteKit can't guess which
// slugs exist, so entries() lists them from the projects data. Add a project
// to projects.ts and its page gets built automatically.
//
// WHY error(404) instead of returning nothing:
// An unknown slug should be a real "not found", not a blank page. During the
// build, a link to a slug that doesn't exist hits this and fails the build,
// which is the broken link check doing its job.

import { error } from '@sveltejs/kit';
import { getProject, projects } from '$lib/content/projects';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => projects.map((p) => ({ slug: p.slug }));

export const load: PageLoad = ({ params }) => {
  const project = getProject(params.slug);
  if (!project) error(404, 'No project with that name');

  // The next project in the list, wrapping round to the first, so the end of
  // every case study leads somewhere instead of a dead end.
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return { project, next: { slug: next.slug, name: next.name } };
};
