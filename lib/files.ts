/** Files that can be attached to a post. Shared by the editor, the upload actions and the post page. */
export const FILE_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  md: "text/plain",
  txt: "text/plain",
};
export const FILE_ACCEPT = ".pdf,.md,.txt";
/** Supabase uploads go straight from the browser to storage, so they can be large. */
export const MAX_FILE_MB_SUPABASE = 20;
/** Other uploads pass through a server action, which Next.js caps at 4 MB. */
export const MAX_FILE_MB_FILES = 3.5;

export function fileExtension(name: string): string {
  return /\.([a-z0-9]+)$/i.exec(name)?.[1].toLowerCase() ?? "";
}

/** Extension of an uploaded attachment, or null when the link is an ordinary link. */
export function attachmentType(href: string): string | null {
  const path = href.split(/[?#]/)[0];
  const uploaded = path.startsWith("/blog/") || /^https:\/\/[^/]+\/storage\/v1\/object\/public\//.test(path);
  const ext = fileExtension(path);
  return uploaded && ext in FILE_TYPES ? ext : null;
}
