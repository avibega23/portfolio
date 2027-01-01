export const resumeConfig = {
  driveUrl:
    "https://drive.google.com/file/d/1CBAH5wSrc47Fb_cwND5xJIIxiztDhy1t/view?usp=sharing",
} as const;

function driveFileId(url: string) {
  const fileMatch = url.match(/\/file\/d\/([^/]+)/);
  if (fileMatch?.[1]) return fileMatch[1];

  const idMatch = url.match(/[?&]id=([^&]+)/);
  return idMatch?.[1] ?? null;
}

export function resumeEmbedUrl(url: string = resumeConfig.driveUrl) {
  const fileId = driveFileId(url);
  return fileId ? `https://drive.google.com/file/d/${fileId}/preview` : url;
}

export function resumeDownloadUrl(url: string = resumeConfig.driveUrl) {
  const fileId = driveFileId(url);
  return fileId
    ? `https://drive.google.com/uc?export=download&id=${fileId}`
    : url;
}
