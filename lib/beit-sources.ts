export const BEIT_PATH = "/beit-mirkachat";

// Where the program is advertised. Each has a short link, /beit/<source>.
export const BEIT_SOURCES = ["status", "mail", "insta"] as const;

export function isBeitSource(value: string) {
  return (BEIT_SOURCES as readonly string[]).includes(value);
}
