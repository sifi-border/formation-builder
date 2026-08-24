import { toPng } from 'html-to-image';

export async function exportPitchAsPng(node: HTMLElement, filename: string) {
  const dataUrl = await toPng(node, {
    pixelRatio: 3,
    cacheBust: true,
    filter: (el) => !(el instanceof HTMLElement && el.classList.contains('no-export')),
  });
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  link.click();
}
