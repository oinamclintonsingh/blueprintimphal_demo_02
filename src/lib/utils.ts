export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function buildWhatsAppUrl(phoneDigits: string, prefill?: string): string {
  const clean = phoneDigits.replace(/[^0-9]/g, "");
  if (!prefill) {
    return `https://wa.me/${clean}`;
  }
  return `https://wa.me/${clean}?text=${encodeURIComponent(prefill)}`;
}
