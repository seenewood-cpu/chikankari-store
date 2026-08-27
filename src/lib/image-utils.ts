/**
 * Convert Google Drive share links to direct image URLs.
 *
 * Supported formats:
 * - https://drive.google.com/file/d/FILE_ID/view?usp=sharing
 * - https://drive.google.com/open?id=FILE_ID
 * - https://drive.google.com/uc?id=FILE_ID&export=view
 *
 * Returns the original URL if it's not a Google Drive link.
 */
export function convertGoogleDriveLink(url: string): string {
  const trimmed = url.trim();

  // Already a direct CDN link
  if (trimmed.includes("lh3.googleusercontent.com")) return trimmed;

  // Extract file ID from various Google Drive URL formats
  let fileId = "";

  // Format: /file/d/FILE_ID/
  const fileMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch) {
    fileId = fileMatch[1];
  }

  // Format: ?id=FILE_ID
  if (!fileId) {
    const idMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (idMatch) {
      fileId = idMatch[1];
    }
  }

  if (fileId) {
    // Use Google's CDN which works reliably in <img> tags
    return `https://lh3.googleusercontent.com/d/${fileId}`;
  }

  // Not a Google Drive link, return as-is
  return trimmed;
}

/**
 * Process a comma-separated list of image URLs,
 * converting any Google Drive links to direct URLs.
 */
export function processImageUrls(input: string): string[] {
  return input
    .split(",")
    .map((url) => convertGoogleDriveLink(url))
    .filter((url) => url.length > 0);
}
