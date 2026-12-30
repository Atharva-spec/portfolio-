/*! Voice Dust
MIT License

Copyright (c) 2026 Voice Dust contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
(() => {
  if (customElements.get('typing-particles')) return;

  const clamp = value => Math.max(0, Math.min(1, value));
  const glyphs = '.,:+il1xvzsawkoe3Z8B#MW@';

  // The portfolio only needs a typing-reactive field, so keep drawing bounded.
  class TypingParticles extends HTMLElement {
    static observedAttributes = ['variant', 'accent-color', 'base-color'];

    constructor() {
      super();
      this.attachShadow({mode: 'open'}).innerHTML = `
        <style>
          :host { display: block; }
          .panel { position: relative; height: var(--dust-height); overflow: hidden; border-radius: 22px; background: var(--dust-surface); }
          canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
        </style>
        <div class="panel"><canvas aria-hidden="true"></canvas></div>`;
      this.canvas = this.shadowRoot.querySelector('canvas');
      this.context = this.canvas.getContext('2d');
      this.resize = new ResizeObserver(() => this.measure());
      this.state = {seconds: 0, level: .08};
    }

    connectedCallback() {
      this.resize.observe(this);
      this.measure();
    }

    disconnectedCallback() {
      this.resize.disconnect();
    }

    attributeChangedCallback() {
      if (this.isConnected) this.render(this.state);
    }

    measure() {
      const width = Math.round(this.clientWidth);
      const height = this.clientHeight;
      if (!width || (this.canvas.width === width && this.canvas.height === height)) return;
      this.canvas.width = width;
      this.canvas.height = height;
      this.render(this.state);
    }

    render(frame) {
      this.state = {...this.state, ...frame};
      const {width, height} = this.canvas;
      if (!this.isConnected || !width) return;

      const ctx = this.context;
      const variant = this.getAttribute('variant') || 'ascii';
      const accent = this.getAttribute('accent-color');
      const base = this.getAttribute('base-color');
      const ink = accent && CSS.supports('color', accent) ? accent : '#111';
      const muted = base && CSS.supports('color', base) ? base : ink;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const level = reduced ? .08 : clamp(this.state.level);
      const time = reduced ? 0 : this.state.seconds;
      const pitch = variant === 'ascii' ? 8 : 7;
      const baseline = height - 17;
      const count = Math.floor((width - 32) / pitch);
      ctx.clearRect(0, 0, width, height);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '500 12px ui-monospace, SFMono-Regular, Menlo, monospace';

      for (let column = 0; column <= count; column++) {
        const x = 16 + column * pitch;
        const distance = (x - width / 2) / (width * .24);
        const envelope = Math.exp(-distance * distance);
        const phase = time * 5 + column * .18;
        const heightInCells = 1 + level * 9 * envelope * (1 + .18 * Math.sin(phase));
        for (let row = 0; row < heightInCells; row++) {
          ctx.globalAlpha = clamp(heightInCells - row) * (row ? .9 : .7);
          ctx.fillStyle = row ? ink : muted;
          const y = baseline - row * (variant === 'ascii' ? 10 : 8);
          if (variant === 'ascii') {
            ctx.fillText(glyphs[(column * 13 + row * 7) % glyphs.length], x, y);
          } else if (variant === 'tiles') {
            ctx.fillRect(x - 2.5, y - 2.5, 5, 5);
          } else {
            ctx.beginPath();
            ctx.arc(x, y, 1.7, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.globalAlpha = 1;
    }
  }

  customElements.define('typing-particles', TypingParticles);
})();
