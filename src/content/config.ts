import { defineCollection, z } from 'astro:content';

const blogCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    summary: z.string(),
    publishedAt: z.date(),
    readingTime: z.number(),
  }),
});

const projectsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['planning', 'in-progress', 'completed']).default('planning'),
    techStack: z.array(z.string()).default([]),
    githubUrl: z.string().optional().default(''),
    demoUrl: z.string().optional().default(''),
    videoUrl: z.string().optional().default(''),
    createdAt: z.date(),
    updatedAt: z.date(),
  }),
});

const resourcesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    category: z.string(),
    updatedAt: z.date(),
  }),
});

const roadmapCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    updatedAt: z.date(),
  }),
});

const videosCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    series: z.string(),
    platform: z.string().optional().default(''),
    url: z.string().optional().default(''),
    publishedAt: z.date().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = {
  blog: blogCollection,
  projects: projectsCollection,
  resources: resourcesCollection,
  roadmap: roadmapCollection,
  videos: videosCollection,
};
