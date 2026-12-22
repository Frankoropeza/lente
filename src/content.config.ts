import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const articulos = defineCollection({
  loader: glob({ base: "./src/content/articulos", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    author: z.string(),
    category: z.enum(['reseñas', 'tutoriales', 'noticias', 'tecnica']),
    image: z.string().optional(),
    tags: z.array(z.string()),
    draft: z.boolean().default(false),
  }).strict(),
});

const equipo = defineCollection({
  loader: glob({ base: "./src/content/equipo", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    brand: z.string(),
    type: z.enum(['camara', 'lente', 'accesorio', 'iluminacion']),
    price: z.number(),
    rating: z.number().min(1).max(5),
    pros: z.array(z.string()),
    cons: z.array(z.string()),
    description: z.string(),
  }).strict(),
});

const tutoriales = defineCollection({
  loader: glob({ base: "./src/content/tutoriales", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    level: z.enum(['principiante', 'intermedio', 'avanzado']),
    duration: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()),
  }).strict(),
});

export const collections = { articulos, equipo, tutoriales };
