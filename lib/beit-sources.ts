export const BEIT_PATH = "/beit-mirkachat";

// Where the program is advertised. Each has a short link, /beit/<source>.
// "status" is the WhatsApp status; "tali" and "hastatus" are email newsletters.
export const BEIT_SOURCES = ["status", "mail", "tali", "hastatus", "insta"] as const;

export function isBeitSource(value: string) {
  return (BEIT_SOURCES as readonly string[]).includes(value);
}
