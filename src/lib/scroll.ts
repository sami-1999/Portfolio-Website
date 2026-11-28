/** Height of the fixed navbar; sections land just below it. */
export const NAV_OFFSET = 80;

/** Navigation label -> section id, e.g. "Work With Me" -> "work-with-me". */
export function sectionIdFor(label: string): string {
  return label.toLowerCase().replace(/\s+/g, "-");
}

/** Smooth-scrolls to a section by id ("home" scrolls to the top of the page). */
export function scrollToSection(id: string): void {
  if (id === "home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const element = document.getElementById(id);
  if (!element) return;

  const top = element.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
  window.scrollTo({ top, behavior: "smooth" });
}
