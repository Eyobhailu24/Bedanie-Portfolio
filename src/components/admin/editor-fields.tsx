"use client";
import { useEffect, useId, useRef } from "react";
import { Plus, Trash2, ArrowUp, ArrowDown } from "lucide-react";
import type { PortfolioContent } from "@/lib/portfolio-schema";

type FieldKind = "text" | "long" | "list" | "check" | "color";
export function EditorField({
  label,
  value,
  onChange,
  kind = "text",
  help,
}: {
  label: string;
  value: unknown;
  onChange: (value: unknown) => void;
  kind?: FieldKind;
  help?: string;
}) {
  const id = useId();
  if (kind === "check")
    return (
      <label className="editor-checkbox" htmlFor={id}>
        <input
          id={id}
          type="checkbox"
          checked={Boolean(value)}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span>
          {label}
          {help && <small>{help}</small>}
        </span>
      </label>
    );
  return (
    <div className="editor-field">
      <label htmlFor={id}>{label}</label>
      {kind === "long" || kind === "list" ? (
        <textarea
          id={id}
          rows={kind === "list" ? 4 : 5}
          value={Array.isArray(value) ? value.join("\n") : String(value ?? "")}
          onChange={(event) =>
            onChange(
              kind === "list"
                ? event.target.value.split("\n")
                : event.target.value,
            )
          }
        />
      ) : kind === "color" ? (
        <div className="editor-color">
          <input
            aria-label={label + " color picker"}
            type="color"
            value={
              /^#[0-9a-f]{6}$/i.test(String(value)) ? String(value) : "#076da8"
            }
            onChange={(event) => onChange(event.target.value)}
          />
          <input
            id={id}
            value={String(value ?? "")}
            onChange={(event) => onChange(event.target.value)}
          />
        </div>
      ) : (
        <input
          id={id}
          value={String(value ?? "")}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
      <small>{help || (kind === "list" ? "One item per line." : null)}</small>
    </div>
  );
}
export const collections = {
  projects: {
    title: "Selected work",
    description:
      "Add projects and edit both the cards and their individual pages.",
    noun: "project",
    fields: [
      ["title", "Project title"],
      ["summary", "Card introduction", "long"],
      ["subtitle", "Research area"],
      ["category", "Category"],
      ["organization", "Organization or collaboration"],
      ["tags", "Methods and tools", "list"],
      ["context", "Project context", "long"],
      ["approach", "Approach and methods", "list"],
      ["contribution", "Your contribution", "long"],
      ["number", "Display number"],
      ["slug", "Project page name"],
    ],
    template: {
      title: "New project",
      summary: "",
      subtitle: "",
      category: "Research",
      organization: "",
      tags: [],
      context: "",
      approach: [],
      contribution: "",
      number: "",
      slug: "",
    },
  },
  experience: {
    title: "Experience",
    description:
      "Your career is shown as a complete timeline. Every contribution is visible.",
    noun: "role",
    fields: [
      ["organization", "Organization"],
      ["role", "Role or job title"],
      ["period", "Dates"],
      ["location", "Location"],
      ["category", "Category"],
      ["current", "This is a current role", "check"],
      ["description", "Role introduction", "long"],
      ["details", "Responsibilities and contributions", "list"],
    ],
    template: {
      id: "",
      organization: "New organization",
      role: "",
      period: "",
      location: "",
      category: "Research",
      current: false,
      description: "",
      details: [],
    },
  },
  expertise: {
    title: "Expertise",
    description:
      "Describe your specialties and add the skills you want to highlight.",
    noun: "specialty",
    fields: [
      ["title", "Specialty"],
      ["description", "Description", "long"],
      ["skills", "Skills and tools", "list"],
      ["additional", "Additional information", "long"],
      ["number", "Display number"],
    ],
    template: {
      title: "New specialty",
      description: "",
      skills: [],
      additional: "",
      number: "",
    },
  },
  research: {
    title: "Research and publications",
    description:
      "Add published research, manuscripts, books, or conference contributions.",
    noun: "contribution",
    fields: [
      ["title", "Title"],
      ["type", "Type or status"],
      ["description", "Description", "long"],
    ],
    template: {
      title: "New research contribution",
      type: "Published research",
      description: "",
    },
  },
  education: {
    title: "Education",
    description: "Keep your degrees and academic background up to date.",
    noun: "degree",
    fields: [
      ["degree", "Degree"],
      ["subject", "Subject or specialization"],
      ["institution", "University and location"],
      ["dates", "Dates"],
    ],
    template: { degree: "New degree", subject: "", institution: "", dates: "" },
  },
  credentials: {
    title: "Credentials",
    description: "Add certificates, courses, and professional development.",
    noun: "credential",
    fields: [
      ["title", "Course or credential"],
      ["issuer", "Provider or organization"],
      ["date", "Date"],
    ],
    template: { title: "New credential", issuer: "", date: "" },
  },
  navigation: {
    title: "Main navigation",
    description: "Choose the links shown in the desktop navigation.",
    noun: "link",
    fields: [
      ["label", "Link wording"],
      ["id", "Section to link to"],
    ],
    template: { label: "New link", id: "about" },
  },
  mobileNavigation: {
    title: "Extra mobile links",
    description:
      "These links appear after the main navigation on small screens.",
    noun: "link",
    fields: [
      ["label", "Link wording"],
      ["id", "Section to link to"],
    ],
    template: { label: "New link", id: "contact" },
  },
  models: {
    title: "Hero model labels",
    description: "Edit the wording for the three interactive research models.",
    noun: "model",
    fixed: true,
    fields: [
      ["name", "Button wording"],
      ["label", "Explanation"],
      ["code", "Figure label"],
      ["formula", "Model notation"],
    ],
    template: { name: "", label: "", code: "", formula: "" },
  },
  steps: {
    title: "Research workflow",
    description:
      "Edit the wording of the three stages in the scroll-driven visualization.",
    noun: "stage",
    fixed: true,
    fields: [
      ["title", "Stage name"],
      ["label", "Visualization caption"],
      ["text", "Explanation", "long"],
    ],
    template: { title: "", label: "", text: "" },
  },
  extraSections: {
    title: "Additional sections",
    description:
      "Create a new section for awards, collaborations, services, news, or anything else.",
    noun: "section",
    fields: [
      ["title", "Section heading"],
      ["label", "Small heading above the title"],
      ["text", "Introduction", "long"],
      ["items", "Additional paragraphs or points", "list"],
      ["id", "Section page link"],
    ],
    template: {
      id: "",
      title: "New section",
      label: "",
      text: "",
      items: [],
    },
  },
} as const;
export type CollectionKey = keyof typeof collections;
type Item = Record<string, unknown>;
export function CollectionEditor({
  name,
  content,
  onChange,
}: {
  name: CollectionKey;
  content: PortfolioContent;
  onChange: (key: CollectionKey, items: unknown[]) => void;
}) {
  const spec = collections[name];
  const items = content[name] as unknown as Item[];
  const [titleKey] = spec.fields[0];
  const listRef = useRef<HTMLDivElement>(null);
  const previousCount = useRef(items.length);
  const previousName = useRef(name);
  useEffect(() => {
    if (previousName.current !== name) {
      previousName.current = name;
      previousCount.current = items.length;
      return;
    }
    if (items.length > previousCount.current) {
      const last = listRef.current
        ?.lastElementChild as HTMLDetailsElement | null;
      if (last) {
        last.open = true;
        last.scrollIntoView({
          block: "center",
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "instant"
            : "smooth",
        });
      }
    }
    previousCount.current = items.length;
  }, [items.length, name]);
  const fixed = "fixed" in spec && spec.fixed;
  function change(index: number, key: string, value: unknown) {
    const next = [...items];
    next[index] = { ...next[index], [key]: value };
    onChange(name, next);
  }
  function move(index: number, offset: number) {
    const next = [...items];
    [next[index], next[index + offset]] = [next[index + offset], next[index]];
    onChange(name, next);
  }
  function add() {
    const item: Item = structuredClone(spec.template);
    const suffix = crypto.randomUUID().slice(0, 8);
    if ("id" in item)
      item.id =
        name === "extraSections" ? "section-" + suffix : "role-" + suffix;
    if ("slug" in item) item.slug = "new-project-" + suffix;
    if ("number" in item)
      item.number = String(items.length + 1).padStart(2, "0");
    onChange(name, [...items, item]);
  }
  return (
    <section className="editor-panel">
      <div className="editor-panel-heading">
        <div>
          <h2>{spec.title}</h2>
          <p>{spec.description}</p>
        </div>
        {!fixed && (
          <button className="admin-button admin-secondary" onClick={add}>
            <Plus size={16} />
            Add {spec.noun}
          </button>
        )}
      </div>
      {!items.length && (
        <p className="editor-empty">
          Nothing here yet. Add your first {spec.noun}.
        </p>
      )}
      <div className="editor-items" ref={listRef}>
        {items.map((item, index) => (
          <details
            className="editor-item"
            key={index}
            open={items.length === 1}
          >
            <summary>
              <span className="editor-item-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{String(item[titleKey] || "Untitled " + spec.noun)}</span>
              <span className="editor-item-open">Edit</span>
            </summary>
            <div className="editor-item-body">
              <div className="editor-fields">
                {spec.fields.map((field) => {
                  const [key, label, kind] = field as readonly [
                    string,
                    string,
                    FieldKind?,
                  ];
                  if (
                    key === "id" &&
                    (name === "navigation" || name === "mobileNavigation")
                  )
                    return (
                      <div className="editor-field" key={key}>
                        <label htmlFor={name + "-" + index}>
                          Section to link to
                        </label>
                        <select
                          id={name + "-" + index}
                          value={String(item[key])}
                          onChange={(e) => change(index, key, e.target.value)}
                        >
                          {[
                            ...content.sections.map((s) => ({
                              id: s.id,
                              title: s.id,
                            })),
                            ...content.extraSections,
                          ].map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    );
                  return (
                    <EditorField
                      key={key}
                      label={label}
                      kind={kind}
                      value={item[key]}
                      onChange={(value) => change(index, key, value)}
                      help={
                        key === "slug" || key === "id"
                          ? "Use lowercase words joined with hyphens."
                          : undefined
                      }
                    />
                  );
                })}
              </div>
              {!fixed && (
                <div className="editor-item-actions">
                  <button
                    className="admin-button admin-quiet"
                    disabled={index === 0}
                    onClick={() => move(index, -1)}
                  >
                    <ArrowUp size={15} />
                    Move up
                  </button>
                  <button
                    className="admin-button admin-quiet"
                    disabled={index === items.length - 1}
                    onClick={() => move(index, 1)}
                  >
                    <ArrowDown size={15} />
                    Move down
                  </button>
                  <button
                    className="admin-button admin-danger"
                    onClick={() =>
                      onChange(
                        name,
                        items.filter((_, i) => i !== index),
                      )
                    }
                  >
                    <Trash2 size={15} />
                    Remove {spec.noun}
                  </button>
                </div>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
