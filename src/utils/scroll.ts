/**
 * Smoothly scrolls to a section anchor while accounting for the fixed navbar
 * and GSAP ScrollTrigger pin spacers.
 */
export function scrollToSection(selector: string) {
  if (selector === '#home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const target = document.querySelector(selector);
  if (!target) return;

  const navOffset = 72;
  const rect = target.getBoundingClientRect();
  const absoluteTop = rect.top + window.scrollY - navOffset;

  window.scrollTo({
    top: Math.max(0, absoluteTop),
    behavior: 'smooth',
  });
}

