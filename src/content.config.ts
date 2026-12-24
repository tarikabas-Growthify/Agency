import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // titre affiché dans Google si le titre de l'article est trop long (sinon : titre + « | Blog Growthify »)
      seoTitle: z.string().optional(),
      description: z.string(),
      date: z.coerce.date(),
      // auteur de l'article (membre de l'équipe) ; à défaut, Growthify
      author: z.string().optional(),
      cover: image(),
      coverAlt: z.string(),
      category: z.string(),
      // service Growthify auquel l'article se rattache : encart vers la page service, et l'article apparaît sur cette page
      service: reference('services').optional(),
      // questions fréquentes affichées en fin d'article (balisage FAQPage pour Google)
      faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      summary: z.string(),
      client: z.string(),
      // intitulé affiché devant le nom du client ; « Produit » pour un produit de Growthify (FireFits)
      clientLabel: z.string().optional(),
      industry: z.string(),
      budget: z.string().optional(),
      date: z.coerce.date().optional(),
      stack: z.array(z.string()),
      tasks: z.string(),
      // adresse du site réalisé (affichée dans le cadre du navigateur et en lien « Voir le site »)
      website: z.string().url().optional(),
      screenshot: image(),
      screenshotAlt: z.string(),
      order: z.number(),
    }),
});

const item = z.object({ title: z.string(), text: z.string() });

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    // titre affiché dans Google (balise <title>) et titre principal de la page (H1), construits autour des mots-clés
    seoTitle: z.string(),
    h1: z.string(),
    // service mis en avant (badge « Service phare »)
    featured: z.boolean().default(false),
    // page rattachée à un autre service (id) : elle existe, mais n'est pas listée dans les menus
    parent: z.string().optional(),
    order: z.number(),
    icon: z.string(),
    short: z.string(),
    tagline: z.string(),
    description: z.string(),
    headline: z.string(),
    features: z.array(item),
    featuresTitle: z.string().optional(),
    steps: z.array(item),
    // questions fréquentes propres au service (remplacent celles du site sur cette page)
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  }),
});

export const collections = { blog, projects, services };
