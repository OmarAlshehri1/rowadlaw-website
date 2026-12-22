const positionKey = "rowad-hero-progress";

export function consumeLocalePosition() {
  try {
    const position = sessionStorage.getItem(positionKey);
    sessionStorage.removeItem(positionKey);
    return position;
  } catch {
    // Browsers can block storage. The normal page navigation still works.
    return null;
  }
}

export function preserveLocalePosition() {
  const hero = document.querySelector<HTMLElement>(".hero-track");
  if (!hero) return;
  const range = hero.offsetHeight - window.innerHeight;
  let position: string;
  if (range > 0 && window.scrollY <= range) {
    position = String(Math.min(1, Math.max(0, window.scrollY / range)));
  } else {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("#about, #services, #approach, #team, #contact, #footer"));
    const current = sections.findLast(section => section.getBoundingClientRect().top <= window.innerHeight / 2);
    position = current?.id ?? "about";
  }
  try {
    sessionStorage.setItem(positionKey, position);
  } catch {
    // Position restoration is optional when storage is unavailable.
  }
}
