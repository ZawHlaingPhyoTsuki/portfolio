import { codeToHtml } from 'shiki';
import { getLanguageForPath } from './language';
import { MAX_HIGHLIGHT_BYTES } from './security';

export async function highlightCode(filePath: string, content: string): Promise<string> {
  if (content.length > MAX_HIGHLIGHT_BYTES) {
    return '';
  }

  const lang = getLanguageForPath(filePath);
  if (lang === 'text') {
    return '';
  }

  try {
    return await codeToHtml(content, {
      lang,
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      defaultColor: false,
    });
  } catch {
    return '';
  }
}
