export function canUseGsapCss(): boolean {
  if (typeof document === "undefined") return false;
  const style = document.documentElement?.style;
  return !!style && "transform" in style && "opacity" in style;
}

export function revealElements(selector: string, opacity = "1") {
  document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
    el.classList.remove("opacity-0");
    el.style.opacity = opacity;
  });
}
