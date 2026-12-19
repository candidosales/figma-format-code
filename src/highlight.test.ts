import { describe, it, expect } from 'vite-plus/test';
import { highlight, SHIKI_THEMES } from './highlight';

describe('highlight', () => {
  it('renders code to highlighted HTML', async () => {
    const html = await highlight('const a = 1;', 'javascript', 'github-dark');
    expect(html).toContain('<pre class="shiki');
    expect(html).toContain('const');
  });

  it('adds a line-numbers class when requested', async () => {
    const html = await highlight(
      'const a = 1;',
      'javascript',
      'github-dark',
      true,
    );
    expect(html).toContain('<pre class="shiki with-line-numbers');
  });

  it('omits the line-numbers class by default', async () => {
    const html = await highlight('const a = 1;', 'javascript', 'github-dark');
    expect(html).not.toContain('with-line-numbers');
  });

  it('exposes every declared theme as usable', async () => {
    for (const theme of SHIKI_THEMES) {
      const html = await highlight('x', 'javascript', theme);
      expect(html).toContain('<pre');
    }
  });
});
