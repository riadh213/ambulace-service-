export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) {
    console.error(`scrollToSection: no element with id "${id}"`);
    return false;
  }
  el.scrollIntoView({ behavior: 'smooth' });
  return true;
}
