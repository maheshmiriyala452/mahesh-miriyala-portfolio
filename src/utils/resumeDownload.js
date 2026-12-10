import { personalData } from '../data/personalData';

/**
 * Verifies whether a real PDF exists at `personalData.resumeUrl` before triggering download,
 * preventing Vite SPA fallback HTML from downloading under a `.pdf` filename.
 */
export async function handleResumeDownload(onMissingFile) {
  const { resumeUrl, resumeFileName } = personalData;

  try {
    const response = await fetch(resumeUrl, { method: 'HEAD' });
    const contentType = response.headers.get('content-type') || '';

    if (!response.ok || contentType.includes('text/html')) {
      onMissingFile?.();
      return false;
    }

    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = resumeFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch {
    onMissingFile?.();
    return false;
  }
}
