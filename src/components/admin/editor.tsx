"use client";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  BriefcaseBusiness,
  Check,
  Download,
  Eye,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Layers,
  LoaderCircle,
  LogOut,
  Menu,
  Palette,
  Save,
  Settings,
  Upload,
  UserRound,
  X,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import {
  portfolioSchema,
  type ContentSnapshot,
  type PortfolioContent,
} from "@/lib/portfolio-schema";
import {
  EditorField,
  CollectionEditor,
  type CollectionKey,
} from "./editor-fields";
import { ThemeToggle } from "@/components/theme";

const tabs = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "profile", label: "Profile and contact", icon: UserRound },
  { id: "wording", label: "Page wording", icon: FileText },
  { id: "projects", label: "Selected work", icon: Layers },
  { id: "experience", label: "Experience", icon: BriefcaseBusiness },
  { id: "expertise", label: "Expertise", icon: Settings },
  { id: "research", label: "Research", icon: BookOpen },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "credentials", label: "Credentials", icon: Check },
  { id: "sections", label: "Sections and order", icon: Layers },
  { id: "navigation", label: "Navigation", icon: Menu },
  { id: "animations", label: "Research visuals", icon: Settings },
  { id: "appearance", label: "Appearance", icon: Palette },
];
const sectionNames: Record<string, string> = {
  hero: "Introduction",
  about: "About",
  method: "Research workflow",
  work: "Selected work",
  expertise: "Expertise",
  experience: "Experience",
  research: "Research and teaching",
  education: "Education",
  contact: "Contact",
};
const profileFields = [
  ["name", "Full name"],
  ["title", "Professional title"],
  ["location", "Location"],
  ["email", "Professional email"],
  ["personalEmail", "Additional email"],
  ["linkedin", "LinkedIn link"],
  ["github", "GitHub link"],
  ["faculty", "University or affiliation link"],
  ["cvUrl", "CV download link"],
] as const;
const draftKey = "bedanie-portfolio-draft";
export function AdminEditor({ initial }: { initial: ContentSnapshot }) {
  const router = useRouter();
  const [draft, setDraft] = useState<PortfolioContent>(initial.data);
  const [saved, setSaved] = useState(initial);
  const [tab, setTab] = useState("overview");
  const [group, setGroup] = useState("Introduction");
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [recoverable, setRecoverable] = useState<ContentSnapshot | null>(null);
  const [mobileNav, setMobileNav] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const iframe = useRef<HTMLIFrameElement>(null);
  const importInput = useRef<HTMLInputElement>(null);
  const dirty = useMemo(
    () => JSON.stringify(draft) !== JSON.stringify(saved.data),
    [draft, saved.data],
  );
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = sessionStorage.getItem(draftKey);
        if (raw) {
          const value = JSON.parse(raw);
          if (
            portfolioSchema.safeParse(value.data).success &&
            JSON.stringify(value.data) !== JSON.stringify(initial.data)
          )
            setRecoverable(value);
        }
      } catch {}
    }, 0);
    return () => clearTimeout(timer);
  }, [initial]);
  useEffect(() => {
    if (!dirty) return;
    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(
          draftKey,
          JSON.stringify({ ...saved, data: draft }),
        );
      } catch {}
    }, 350);
    return () => clearTimeout(timer);
  }, [draft, dirty, saved]);
  useEffect(() => {
    const guard = (event: BeforeUnloadEvent) => {
      if (dirty) {
        event.preventDefault();
      }
    };
    window.addEventListener("beforeunload", guard);
    return () => window.removeEventListener("beforeunload", guard);
  }, [dirty]);
  useEffect(() => {
    iframe.current?.contentWindow?.postMessage(
      { type: "portfolio-preview", content: draft },
      location.origin,
    );
    const ready = (event: MessageEvent) => {
      if (
        event.origin === location.origin &&
        event.source === iframe.current?.contentWindow &&
        event.data?.type === "portfolio-preview-ready"
      )
        iframe.current?.contentWindow?.postMessage(
          { type: "portfolio-preview", content: draft },
          location.origin,
        );
    };
    window.addEventListener("message", ready);
    return () => window.removeEventListener("message", ready);
  }, [draft]);

  function update<K extends keyof PortfolioContent>(
    key: K,
    value: PortfolioContent[K],
  ) {
    setDraft((previous) => ({ ...previous, [key]: value }));
    setMessage("");
  }
  function collection(key: CollectionKey, items: unknown[]) {
    setDraft((previous) => {
      const next = { ...previous, [key]: items } as PortfolioContent;
      if (key === "extraSections") {
        const standard = new Set([
          "hero",
          "about",
          "method",
          "work",
          "expertise",
          "experience",
          "research",
          "education",
          "contact",
        ]);
        next.sections = previous.sections.filter(
          (section) =>
            standard.has(section.id) ||
            next.extraSections.some((item) => item.id === section.id),
        );
        for (const extra of next.extraSections)
          if (!next.sections.some((section) => section.id === extra.id)) {
            const position = next.sections.findIndex(
              (section) => section.id === "contact",
            );
            next.sections.splice(
              position < 0 ? next.sections.length : position,
              0,
              { id: extra.id, enabled: true },
            );
          }
      }
      return next;
    });
    setMessage("");
  }
  function setting(key: keyof PortfolioContent["settings"], value: unknown) {
    update("settings", { ...draft.settings, [key]: value });
  }
  function openTab(id: string) {
    setTab(id);
    setMobileNav(false);
    setSearch("");
  }
  async function publish() {
    setError("");
    setMessage("");
    const cleaned = structuredClone(draft);
    for (const key of [
      "expertise",
      "projects",
      "experience",
      "extraSections",
    ] as const)
      for (const item of cleaned[key])
        for (const field of [
          "skills",
          "tags",
          "details",
          "approach",
          "items",
        ]) {
          const record = item as unknown as Record<string, unknown>;
          if (Array.isArray(record[field]))
            record[field] = (record[field] as string[]).filter((value) =>
              value.trim(),
            );
        }
    const result = portfolioSchema.safeParse(cleaned);
    if (!result.success) {
      setError(
        "Please check " +
          result.error.issues
            .slice(0, 3)
            .map((item) => item.path.join(" / ") + ": " + item.message)
            .join("; "),
      );
      return;
    }
    setBusy(true);
    try {
      const response = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: result.data, version: saved.version }),
      });
      const next = await response.json();
      if (!response.ok) throw new Error(next.error || "Could not publish.");
      setSaved(next);
      setDraft(next.data);
      sessionStorage.removeItem(draftKey);
      setRecoverable(null);
      setMessage("Published. Your changes are now visible on the portfolio.");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Could not publish.");
    } finally {
      setBusy(false);
    }
  }
  function backup(data: PortfolioContent = draft) {
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "bedanie-portfolio-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  }
  async function restore(file: File | undefined) {
    if (!file) return;
    try {
      if (file.size > 2000000) throw new Error("That backup is too large.");
      const value = JSON.parse(await file.text());
      const result = portfolioSchema.safeParse(value.data || value);
      if (!result.success)
        throw new Error("This file is not a valid portfolio backup.");
      setDraft(result.data);
      setError("");
      setMessage(
        "Backup loaded into your draft. Preview it, then publish when ready.",
      );
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Could not read the backup.",
      );
    }
  }
  async function uploadCv(file: File | undefined) {
    if (!file) return;
    setError("");
    setBusy(true);
    try {
      const body = new FormData();
      body.set("file", file);
      const response = await fetch("/api/admin/cv", { method: "POST", body });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      update("profile", { ...draft.profile, cvUrl: "/cv" });
      setMessage(
        "CV uploaded: " +
          result.filename +
          ". Publish any other profile changes when ready.",
      );
    } catch (error) {
      setError(error instanceof Error ? error.message : "Could not upload.");
    } finally {
      setBusy(false);
    }
  }
  async function logout() {
    if (
      dirty &&
      !window.confirm(
        "Your draft is kept in this tab. Sign out without publishing?",
      )
    )
      return;
    try {
      const response = await fetch("/api/admin/logout", { method: "POST" });
      if (!response.ok) throw new Error();
      router.refresh();
    } catch {
      setError("Could not sign out. Please try again.");
    }
  }
  const groups = [...new Set(Object.values(draft.copyGroups))].sort();
  const wording = Object.entries(draft.copy).filter(([key, value]) =>
    search
      ? (key + " " + value).toLowerCase().includes(search.toLowerCase())
      : draft.copyGroups[key] === group,
  );
  function moveSection(index: number, delta: number) {
    const next = [...draft.sections];
    [next[index], next[index + delta]] = [next[index + delta], next[index]];
    update("sections", next);
  }
  const collectionTabs = [
    "projects",
    "experience",
    "expertise",
    "research",
    "education",
    "credentials",
  ];

  return (
    <main id="main" className="admin-studio">
      <header className="studio-header">
        <button
          className="studio-menu"
          aria-label="Open editor navigation"
          onClick={() => setMobileNav(!mobileNav)}
        >
          <Menu size={22} />
        </button>
        <a
          href="/admin"
          className="studio-brand"
          aria-label="Portfolio studio A space for your next chapter."
        >
          <span>
            <Layers size={21} />
          </span>
          <div>
            Portfolio studio<small>A space for your next chapter.</small>
          </div>
        </a>
        <span className="studio-save-state">
          {dirty ? "Unpublished changes" : "Everything is up to date"}
        </span>
        <div className="studio-header-actions">
          <ThemeToggle />
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="admin-button admin-quiet"
          >
            View website
          </a>
          <button
            className="admin-button admin-secondary"
            aria-label="Preview changes"
            onClick={() => dialog.current?.showModal()}
          >
            <Eye size={16} />
            <span>Preview changes</span>
          </button>
          <button
            className="admin-button admin-primary"
            disabled={!dirty || busy}
            aria-label="Publish changes"
            onClick={publish}
          >
            {busy ? (
              <LoaderCircle className="admin-spin" size={17} />
            ) : (
              <Save size={17} />
            )}
            <span>{busy ? "Publishing..." : "Publish changes"}</span>
          </button>
        </div>
      </header>
      <div className="studio-body">
        <aside className={"studio-sidebar" + (mobileNav ? " is-open" : "")}>
          <p className="admin-eyebrow">YOUR WEBSITE</p>
          <nav aria-label="Editor sections">
            {tabs.map((item) => (
              <button
                key={item.id}
                className={tab === item.id ? "is-active" : ""}
                onClick={() => openTab(item.id)}
                aria-current={tab === item.id ? "page" : undefined}
              >
                <item.icon size={17} />
                {item.label}
                {item.id === "projects" && <span>{draft.projects.length}</span>}
              </button>
            ))}
          </nav>
          <div className="studio-sidebar-bottom">
            <span className="studio-connection">
              <span />
              {saved.storage === "neon"
                ? "Neon database connected"
                : "Saved on this computer"}
            </span>
            <button className="admin-button admin-quiet" onClick={logout}>
              <LogOut size={16} />
              Sign out
            </button>
          </div>
        </aside>
        {mobileNav && (
          <button
            className="studio-sidebar-scrim"
            aria-label="Close editor navigation"
            onClick={() => setMobileNav(false)}
          />
        )}
        <div className="studio-content">
          {recoverable && (
            <div className="studio-notice">
              <p>An unpublished draft from an earlier visit is available.</p>
              <button
                onClick={() => {
                  setDraft(recoverable.data);
                  setSaved({ ...saved, version: recoverable.version });
                  setRecoverable(null);
                }}
              >
                Resume draft
              </button>
              <button
                onClick={() => {
                  sessionStorage.removeItem(draftKey);
                  setRecoverable(null);
                }}
              >
                Discard draft
              </button>
            </div>
          )}
          {error && (
            <div className="admin-error studio-alert" role="alert">
              {error}
            </div>
          )}
          <div
            className={"studio-feedback" + (message ? " has-message" : "")}
            role="status"
          >
            {message && (
              <>
                <Check size={17} />
                {message}
              </>
            )}
          </div>
          {tab === "overview" && (
            <>
              <div className="studio-welcome">
                <p className="admin-eyebrow">MAKE YOURSELF AT HOME</p>
                <h1>
                  Your work keeps evolving.
                  <br />
                  <span>Your portfolio can, too.</span>
                </h1>
                <p>
                  Change a word, share a new project, or add a chapter to your
                  story. Everything here is editable, and nothing goes live
                  until you publish.
                </p>
              </div>
              <div className="studio-quick-cards">
                {[
                  {
                    title: "Edit your wording",
                    text: "Headings, introductions, buttons, and the little details.",
                    tab: "wording",
                    icon: FileText,
                  },
                  {
                    title: "Share your latest work",
                    text: "Add a project or tell the story behind your research.",
                    tab: "projects",
                    icon: Layers,
                  },
                  {
                    title: "Update your journey",
                    text: "New role, milestone, or contribution? Add it here.",
                    tab: "experience",
                    icon: BriefcaseBusiness,
                  },
                ].map((card) => (
                  <button key={card.tab} onClick={() => openTab(card.tab)}>
                    <card.icon size={26} />
                    <h2>{card.title}</h2>
                    <p>{card.text}</p>
                    <span>Start editing</span>
                  </button>
                ))}
              </div>
              <section className="editor-panel">
                <h2>A simple publishing rhythm</h2>
                <div className="studio-howto">
                  <div>
                    <span>01</span>
                    <h3>Make it yours</h3>
                    <p>
                      Use the menu to edit a section. Add, remove, and reorder
                      items as you need.
                    </p>
                  </div>
                  <div>
                    <span>02</span>
                    <h3>Take a look</h3>
                    <p>
                      Preview your homepage to see your changes before anyone
                      else does.
                    </p>
                  </div>
                  <div>
                    <span>03</span>
                    <h3>Share it</h3>
                    <p>
                      Publish changes to update the live website. Your work is
                      saved in the database.
                    </p>
                  </div>
                </div>
              </section>
              <section className="editor-panel studio-backup">
                <div>
                  <h2>Keep a copy of your portfolio</h2>
                  <p>
                    Download a backup anytime. You can restore it here later.
                  </p>
                </div>
                <div>
                  <button
                    className="admin-button admin-secondary"
                    onClick={() => backup()}
                  >
                    <Download size={16} />
                    Download backup
                  </button>
                  <button
                    className="admin-button admin-quiet"
                    onClick={() => importInput.current?.click()}
                  >
                    <Upload size={16} />
                    Restore backup
                  </button>
                  <input
                    ref={importInput}
                    type="file"
                    accept=".json,application/json"
                    hidden
                    onChange={(event) => void restore(event.target.files?.[0])}
                  />
                </div>
              </section>
            </>
          )}
          {tab === "profile" && (
            <section className="editor-panel">
              <div className="editor-panel-heading">
                <div>
                  <h2>Profile and contact</h2>
                  <p>
                    Keep your public contact details and professional links up
                    to date.
                  </p>
                </div>
              </div>
              <div className="editor-fields">
                {profileFields.map(([key, label]) => (
                  <EditorField
                    key={key}
                    label={label}
                    value={draft.profile[key]}
                    onChange={(value) =>
                      update("profile", { ...draft.profile, [key]: value })
                    }
                  />
                ))}
              </div>
              <div className="editor-upload">
                <div>
                  <h3>Replace your CV</h3>
                  <p>
                    Choose a PDF or Word document, up to 4 MB. Uploading
                    replaces the downloadable document immediately.
                  </p>
                </div>
                <label className="admin-button admin-secondary">
                  <Upload size={16} />
                  Choose CV
                  <input
                    type="file"
                    accept=".pdf,.docx"
                    hidden
                    onChange={(event) => void uploadCv(event.target.files?.[0])}
                    disabled={busy}
                  />
                </label>
              </div>
            </section>
          )}
          {tab === "wording" && (
            <section className="editor-panel">
              <div className="editor-panel-heading">
                <div>
                  <h2>Every word, in your voice.</h2>
                  <p>
                    Edit all the headings, paragraphs, labels, and buttons. Some
                    headings are split into separate lines to fit the design.
                  </p>
                </div>
              </div>
              <div className="editor-wording-tools">
                <div className="editor-field">
                  <label htmlFor="wording-section">Which section?</label>
                  <select
                    id="wording-section"
                    value={group}
                    onChange={(event) => {
                      setGroup(event.target.value);
                      setSearch("");
                    }}
                  >
                    {groups.map((name) => (
                      <option key={name}>{name}</option>
                    ))}
                  </select>
                </div>
                <div className="editor-field">
                  <label htmlFor="wording-search">Find wording anywhere</label>
                  <input
                    id="wording-search"
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search for a word or phrase"
                  />
                </div>
              </div>
              <div className="editor-wording-count">
                {wording.length} editable text fields
              </div>
              <div className="editor-wording-list">
                {wording.map(([key, value]) => (
                  <EditorField
                    key={key}
                    label={key.length > 105 ? key.slice(0, 102) + "..." : key}
                    value={value}
                    kind={
                      key.length > 80 || value.length > 100 ? "long" : "text"
                    }
                    onChange={(value) =>
                      update("copy", { ...draft.copy, [key]: String(value) })
                    }
                    help={search ? draft.copyGroups[key] : undefined}
                  />
                ))}
              </div>
              {!wording.length && (
                <p className="editor-empty">
                  No matching wording. Try another word.
                </p>
              )}
            </section>
          )}
          {collectionTabs.includes(tab) && (
            <CollectionEditor
              name={tab as CollectionKey}
              content={draft}
              onChange={collection}
            />
          )}
          {tab === "sections" && (
            <>
              <section className="editor-panel">
                <div className="editor-panel-heading">
                  <div>
                    <h2>Your homepage, in your order.</h2>
                    <p>
                      Choose which sections visitors see and move them into the
                      order you prefer.
                    </p>
                  </div>
                </div>
                <div className="editor-section-list">
                  {draft.sections.map((section, i) => (
                    <div key={section.id}>
                      <label className="editor-checkbox">
                        <input
                          type="checkbox"
                          checked={section.enabled}
                          onChange={(event) => {
                            const next = [...draft.sections];
                            next[i] = {
                              ...section,
                              enabled: event.target.checked,
                            };
                            update("sections", next);
                          }}
                        />
                        <span>
                          {sectionNames[section.id] ||
                            draft.extraSections.find(
                              (item) => item.id === section.id,
                            )?.title ||
                            section.id}
                        </span>
                      </label>
                      <button
                        className="admin-icon-button"
                        aria-label={
                          "Move " +
                          (sectionNames[section.id] ||
                            draft.extraSections.find(
                              (item) => item.id === section.id,
                            )?.title ||
                            section.id) +
                          " up"
                        }
                        disabled={!i}
                        onClick={() => moveSection(i, -1)}
                      >
                        <ArrowUp size={17} />
                      </button>
                      <button
                        className="admin-icon-button"
                        aria-label={
                          "Move " +
                          (sectionNames[section.id] ||
                            draft.extraSections.find(
                              (item) => item.id === section.id,
                            )?.title ||
                            section.id) +
                          " down"
                        }
                        disabled={i === draft.sections.length - 1}
                        onClick={() => moveSection(i, 1)}
                      >
                        <ArrowDown size={17} />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
              <CollectionEditor
                name="extraSections"
                content={draft}
                onChange={collection}
              />
            </>
          )}
          {tab === "navigation" && (
            <>
              <CollectionEditor
                name="navigation"
                content={draft}
                onChange={collection}
              />
              <CollectionEditor
                name="mobileNavigation"
                content={draft}
                onChange={collection}
              />
              <p className="studio-help">
                Edit the logo wording and footer text in Page wording, under
                Navigation and footer.
              </p>
            </>
          )}
          {tab === "animations" && (
            <>
              <CollectionEditor
                name="models"
                content={draft}
                onChange={collection}
              />
              <CollectionEditor
                name="steps"
                content={draft}
                onChange={collection}
              />
              <p className="studio-help">
                Other figure captions and controls are editable under Page
                wording, in Research animations.
              </p>
            </>
          )}
          {tab === "appearance" && (
            <section className="editor-panel">
              <div className="editor-panel-heading">
                <div>
                  <h2>Set the tone.</h2>
                  <p>
                    Personalize the colors, typography, and details of your
                    portfolio.
                  </p>
                </div>
              </div>
              <div className="editor-fields">
                <EditorField
                  label="Accent color in light mode"
                  kind="color"
                  value={draft.settings.lightAccent}
                  onChange={(value) => setting("lightAccent", value)}
                />
                <EditorField
                  label="Accent color in dark mode"
                  kind="color"
                  value={draft.settings.darkAccent}
                  onChange={(value) => setting("darkAccent", value)}
                />
                <div className="editor-field">
                  <label htmlFor="heading-style">Heading style</label>
                  <select
                    id="heading-style"
                    value={draft.settings.font}
                    onChange={(event) => setting("font", event.target.value)}
                  >
                    <option value="space">
                      Space Grotesk - research and technology
                    </option>
                    <option value="geist">Geist - simple and clean</option>
                  </select>
                </div>
                <div className="editor-field">
                  <label htmlFor="starting-theme">Starting appearance</label>
                  <select
                    id="starting-theme"
                    value={draft.settings.defaultTheme}
                    onChange={(event) =>
                      setting("defaultTheme", event.target.value)
                    }
                  >
                    <option value="system">
                      Follow the visitor&apos;s device
                    </option>
                    <option value="light">Light mode</option>
                    <option value="dark">Dark mode</option>
                  </select>
                </div>
                <div className="editor-field">
                  <label htmlFor="text-scale">
                    Supporting text size:{" "}
                    {Math.round(draft.settings.textScale * 100)}%
                  </label>
                  <input
                    id="text-scale"
                    type="range"
                    min=".9"
                    max="1.35"
                    step=".05"
                    value={draft.settings.textScale}
                    onChange={(event) =>
                      setting("textScale", Number(event.target.value))
                    }
                  />
                  <small>
                    Changes smaller text while preserving the large headings.
                  </small>
                </div>
                <EditorField
                  label="Show the main navigation"
                  kind="check"
                  value={draft.settings.showHeader}
                  onChange={(value) => setting("showHeader", value)}
                />
                <EditorField
                  label="Show the footer"
                  kind="check"
                  value={draft.settings.showFooter}
                  onChange={(value) => setting("showFooter", value)}
                />
              </div>
              <h3 className="editor-subheading">Search and sharing</h3>
              <div className="editor-fields">
                <EditorField
                  label="Website title"
                  value={draft.settings.siteTitle}
                  onChange={(value) => setting("siteTitle", value)}
                />
                <EditorField
                  label="Website description"
                  kind="long"
                  value={draft.settings.siteDescription}
                  onChange={(value) => setting("siteDescription", value)}
                />
              </div>
            </section>
          )}
        </div>
      </div>
      <dialog
        ref={dialog}
        className="studio-preview-dialog"
        aria-labelledby="preview-title"
      >
        <div>
          <h2 id="preview-title">Preview your homepage</h2>
          <p>These changes are visible only to you until you publish.</p>
          <button
            className="admin-icon-button"
            aria-label="Close preview"
            onClick={() => dialog.current?.close()}
          >
            <X size={22} />
          </button>
        </div>
        <iframe
          ref={iframe}
          src="/admin/preview"
          title="Unpublished portfolio homepage preview"
          onLoad={() =>
            iframe.current?.contentWindow?.postMessage(
              { type: "portfolio-preview", content: draft },
              location.origin,
            )
          }
        />
      </dialog>
    </main>
  );
}
