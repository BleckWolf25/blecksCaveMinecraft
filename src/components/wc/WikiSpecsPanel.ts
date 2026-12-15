/**
 * @file WikiSpecsPanel.ts
 *
 * @version 1.1.0
 * @author Bleckwolf25
 * @license MIT
 *
 * @summary Project technical specifications, download platform links, and table of contents sidebar custom web component.
 *
 * @description
 * Renders the right-hand metadata panel in the wiki interface displaying project technical specifications (such as mod loaders, supported Minecraft versions, and performance rating pills), optional CurseForge and Modrinth download buttons, and providing a mounting container for dynamically generated article table of contents navigation.
 *
 * @since 25/06/2026
 * @updated 15/12/2026
 */
// ---------- IMPORTS
import { Modpack } from '../../types.ts';
import { appLabels } from '../../wiki-data.ts';

// ---------- CONSTANTS

/** Official CurseForge brand icon path (Simple Icons). */
const CURSEFORGE_ICON =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.326 9.2145S23.2261 8.4418 24 6.1882h-7.5066V4.4H0l2.0318 2.3576V9.173s5.1267-.2665 7.1098 1.2372c2.7146 2.516-3.053 5.917-3.053 5.917L5.0995 19.6c1.5465-1.4726 4.494-3.3775 9.8983-3.2857-2.0565.65-4.1245 1.6651-5.7344 3.2857h10.9248l-1.0288-3.2726s-7.918-4.6688-.8336-7.1127z"/></svg>';

/** Official Modrinth brand icon path (Simple Icons). */
const MODRINTH_ICON =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.252.004a11.78 11.768 0 0 0-8.92 3.73 11 10.999 0 0 0-2.17 3.11 11.37 11.359 0 0 0-1.16 5.169c0 1.42.17 2.5.6 3.77.24.759.77 1.899 1.17 2.529a12.3 12.298 0 0 0 8.85 5.639c.44.05 2.54.07 2.76.02.2-.04.22.1-.26-1.7l-.36-1.37-1.01-.06a8.5 8.489 0 0 1-5.18-1.8 5.34 5.34 0 0 1-1.3-1.26c0-.05.34-.28.74-.5a37.572 37.545 0 0 1 2.88-1.629c.03 0 .5.45 1.06.98l1 .97 2.07-.43 2.06-.43 1.47-1.47c.8-.8 1.48-1.5 1.48-1.52 0-.09-.42-1.63-.46-1.7-.04-.06-.2-.03-1.02.18-.53.13-1.2.3-1.45.4l-.48.15-.53.53-.53.53-.93.1-.93.07-.52-.5a2.7 2.7 0 0 1-.96-1.7l-.13-.6.43-.57c.68-.9.68-.9 1.46-1.1.4-.1.65-.2.83-.33.13-.099.65-.579 1.14-1.069l.9-.9-.7-.7-.7-.7-1.95.54c-1.07.3-1.96.53-1.97.53-.03 0-2.23 2.48-2.63 2.97l-.29.35.28 1.03c.16.56.3 1.16.31 1.34l.03.3-.34.23c-.37.23-2.22 1.3-2.84 1.63-.36.2-.37.2-.44.1-.08-.1-.23-.6-.32-1.03-.18-.86-.17-2.75.02-3.73a8.84 8.839 0 0 1 7.9-6.93c.43-.03.77-.08.78-.1.06-.17.5-2.999.47-3.039-.01-.02-.1-.02-.2-.03Zm3.68.67c-.2 0-.3.1-.37.38-.06.23-.46 2.42-.46 2.52 0 .04.1.11.22.16a8.51 8.499 0 0 1 2.99 2 8.38 8.379 0 0 1 2.16 3.449 6.9 6.9 0 0 1 .4 2.8c0 1.07 0 1.27-.1 1.73a9.37 9.369 0 0 1-1.76 3.769c-.32.4-.98 1.06-1.37 1.38-.38.32-1.54 1.1-1.7 1.14-.1.03-.1.06-.07.26.03.18.64 2.56.7 2.78l.06.06a12.07 12.058 0 0 0 7.27-9.4c.13-.77.13-2.58 0-3.4a11.96 11.948 0 0 0-5.73-8.578c-.7-.42-2.05-1.06-2.25-1.06Z"/></svg>';

// ---------- CLASS: WIKI SPECS PANEL WEB COMPONENT
/**
 * <wiki-specs-panel>, renders the right-hand specifications and TOC panel.
 *
 * Attributes:
 *   modpack-id, the modpack ID
 */
export class WikiSpecsPanel extends HTMLElement {
  static observedAttributes = ['modpack-id'];

  // ---------- STATE VARIABLES
  private _pack: Modpack | null = null;

  // ---------- LIFECYCLE CALLBACKS
  setPack(pack: Modpack) {
    this._pack = pack;
  }

  connectedCallback() {
    this._render();
  }

  attributeChangedCallback() {
    // ---------- GUARD CLAUSE (re-render when attributes change if component is mounted)
    if (this.isConnected) {
      this._render();
    }
  }

  // ---------- RENDERING LOGIC
  private _render() {
    const pack = this._pack;
    // ---------- GUARD CLAUSE (verify active project exists)
    if (!pack) {
      return;
    }

    this.innerHTML = '';
    this.className = 'wiki-specs-panel';

    // ---------- PANEL TITLE & CONTAINER SETUP
    const title = document.createElement('h3');
    title.className = 'specs-title';
    title.textContent = appLabels.specsTitle;
    this.appendChild(title);

    // ---------- SPECIFICATIONS GRID (iterate over metadata fields and generate formatted specification pills)
    const grid = document.createElement('div');
    grid.className = 'specs-grid';

    const specLabels: Record<string, string> = {
      version: 'Modpack Version',
      loaders: 'Mod Loader',
      mcVersions: 'Minecraft Version',
      performance: 'Performance Impact',
      focus: 'Primary Focus',
    };

    Object.entries(pack.specs).forEach(([key, value]) => {
      // ---------- GUARD CLAUSE (skip unrecognized specification keys)
      if (!specLabels[key]) {
        return;
      }
      const item = document.createElement('div');
      item.className = 'specs-item';
      item.innerHTML = `
        <span class="specs-label">${specLabels[key]}</span>
        <span class="specs-value specs-value--pills">${renderSpecValue(key, value)}</span>
      `;
      grid.appendChild(item);
    });

    // ---------- DOWNLOAD PLATFORM LINKS (append optional distribution buttons after the specification rows)
    const downloadPlatforms = (
      [
        { key: 'curseforge', label: 'CurseForge', url: pack.downloads?.curseforge },
        { key: 'modrinth', label: 'Modrinth', url: pack.downloads?.modrinth },
      ] as const
    ).filter((platform) => Boolean(platform.url));

    if (downloadPlatforms.length > 0) {
      const item = document.createElement('div');
      item.className = 'specs-item specs-item--downloads';
      item.innerHTML = `
        <span class="specs-label">Download</span>
        <span class="specs-value specs-value--pills">
          ${downloadPlatforms
            .map(
              (platform) => `
            <a class="download-btn download-btn--${platform.key}" href="${platform.url}" target="_blank" rel="noopener noreferrer" aria-label="Download ${pack.title} from ${platform.label}">
              ${platform.key === 'curseforge' ? CURSEFORGE_ICON : MODRINTH_ICON}
              ${platform.label}
            </a>`
            )
            .join('')}
        </span>
      `;
      grid.appendChild(item);
    }

    this.appendChild(grid);

    // ---------- TOC PLACEHOLDER (inject navigation container for article table of contents)
    const toc = document.createElement('div');
    toc.className = 'wiki-toc-container';
    this.appendChild(toc);
  }
}

// ---------- SPECIFICATION FORMATTER HELPERS
function renderSpecValue(key: string, value: unknown): string {
  if (key === 'loaders' && Array.isArray(value)) {
    return (value as string[])
      .map((l) => `<span class="spec-pill spec-pill--loader">${l}</span>`)
      .join('');
  }
  if (key === 'mcVersions' && Array.isArray(value)) {
    return (value as string[])
      .map((v) => `<span class="spec-pill spec-pill--version">${v}</span>`)
      .join('');
  }
  return String(value);
}

// ---------- WEB COMPONENT REGISTRATION
customElements.define('wiki-specs-panel', WikiSpecsPanel);
