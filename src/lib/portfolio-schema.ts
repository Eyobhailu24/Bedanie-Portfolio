import { z } from "zod";
const text = z.string().max(16000);
const short = z.string().max(500);
const link = z
  .string()
  .max(2000)
  .refine(
    (v) => !v || /^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(v),
    "Use a website URL or a link starting with / or #.",
  );
const list = z.array(short).max(100);
const slug = z
  .string()
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Use lowercase letters, numbers, and hyphens.",
  )
  .max(100);
export const sectionIds = [
  "hero",
  "about",
  "method",
  "work",
  "expertise",
  "experience",
  "research",
  "education",
  "contact",
] as const;
export const portfolioSchema = z
  .object({
    profile: z.object({
      name: short,
      title: short,
      location: short,
      email: z.email(),
      personalEmail: z.union([z.email(), z.literal("")]),
      linkedin: link,
      github: link,
      faculty: link,
      cvUrl: link,
    }),
    expertise: z
      .array(
        z.object({
          number: short,
          title: short,
          description: text,
          skills: list,
          additional: text,
        }),
      )
      .max(50),
    experience: z
      .array(
        z.object({
          id: slug,
          period: short,
          role: short,
          organization: short,
          location: short,
          category: short,
          description: text,
          details: z.array(text).max(50),
          current: z.boolean(),
        }),
      )
      .max(100),
    projects: z
      .array(
        z.object({
          slug,
          number: short,
          title: short,
          subtitle: short,
          category: short,
          tags: list,
          context: text,
          summary: text,
          approach: z.array(text).max(50),
          contribution: text,
          organization: short,
        }),
      )
      .max(100),
    education: z
      .array(
        z.object({
          degree: short,
          subject: short,
          institution: short,
          dates: short,
        }),
      )
      .max(50),
    credentials: z
      .array(z.object({ title: short, issuer: short, date: short }))
      .max(100),
    research: z
      .array(z.object({ type: short, title: short, description: text }))
      .max(100),
    navigation: z.array(z.object({ label: short, id: slug })).max(15),
    mobileNavigation: z.array(z.object({ label: short, id: slug })).max(15),
    models: z
      .array(
        z.object({ name: short, label: short, code: short, formula: short }),
      )
      .length(3),
    steps: z.array(z.object({ title: short, label: short, text })).length(3),
    sections: z.array(z.object({ id: slug, enabled: z.boolean() })).max(100),
    extraSections: z
      .array(
        z.object({
          id: slug,
          title: short,
          label: short,
          text,
          items: z.array(text).max(50),
        }),
      )
      .max(30),
    settings: z.object({
      lightAccent: z.string().regex(/^#[0-9a-f]{6}$/i),
      darkAccent: z.string().regex(/^#[0-9a-f]{6}$/i),
      textScale: z.number().min(0.9).max(1.35),
      font: z.enum(["space", "geist"]),
      defaultTheme: z.enum(["system", "light", "dark"]),
      showHeader: z.boolean(),
      showFooter: z.boolean(),
      siteTitle: short,
      siteDescription: text,
    }),
    copy: z.record(z.string().max(16000), text),
    copyGroups: z.record(z.string().max(16000), short),
  })
  .strict()
  .superRefine((value, ctx) => {
    for (const [name, keys] of [
      ["projects", value.projects.map((x) => x.slug)],
      ["experience", value.experience.map((x) => x.id)],
      ["extraSections", value.extraSections.map((x) => x.id)],
      ["sections", value.sections.map((x) => x.id)],
    ] as const) {
      if (new Set(keys).size !== keys.length)
        ctx.addIssue({
          code: "custom",
          path: [name],
          message: "Each item needs its own unique page address or identifier.",
        });
    }
    if (
      value.extraSections.some((x) =>
        sectionIds.includes(x.id as (typeof sectionIds)[number]),
      )
    )
      ctx.addIssue({
        code: "custom",
        path: ["extraSections"],
        message: "Choose a new section address; this one is already used.",
      });
  });
export type PortfolioContent = z.infer<typeof portfolioSchema>;
export type ContentSnapshot = {
  data: PortfolioContent;
  version: number;
  updatedAt: string | null;
  storage: "neon" | "local";
};
export type PortfolioProject = PortfolioContent["projects"][number];
export function translate(content: PortfolioContent, text: string) {
  const key = text.trim();
  if (!Object.hasOwn(content.copy, key)) return text;
  return (
    text.slice(0, text.length - text.trimStart().length) +
    content.copy[key] +
    text.slice(text.trimEnd().length)
  );
}
