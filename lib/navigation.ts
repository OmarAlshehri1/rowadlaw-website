const positionKey = "rowad-hero-progress";

export function consumeLocalePosition() {
  try {
    const position = sessionStorage.getItem(positionKey);
    sessionStorage.removeItem(positionKey);
    return position;
  } catch {
    return null;
  }
}

export function preserveLocalePosition() {
  const hero = document.querySelector<HTMLElement>(".cinematic-hero");
  if (!hero) return;
  let position: string;
  if (window.scrollY < hero.offsetHeight) {
    position = String(Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight)));
  } else {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("#about, #achievements, #identity, #services, #approach, #testimonials, #contact, #footer"));
    const current = sections.findLast(section => section.getBoundingClientRect().top <= window.innerHeight / 2);
    position = current?.id ?? "about";
  }
  try {
    sessionStorage.setItem(positionKey, position);
  } catch {
    // Position restoration is optional when storage is unavailable.
  }
}
