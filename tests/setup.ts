// Polyfill PointerEvent for Radix UI components in jsdom
// jsdom doesn't implement PointerEvent fully; Radix uses it for menu open/close
if (typeof window !== 'undefined' && typeof window.PointerEvent === 'undefined') {
  class PointerEvent extends MouseEvent {
    constructor(type: string, params: PointerEventInit = {}) {
      super(type, params);
    }
  }
  Object.defineProperty(window, 'PointerEvent', { value: PointerEvent });
}

// Radix uses hasPointerCapture / releasePointerCapture / setPointerCapture
if (typeof window !== 'undefined' && typeof Element !== 'undefined') {
  if (!Element.prototype.hasPointerCapture) {
    Element.prototype.hasPointerCapture = () => false;
  }
  if (!Element.prototype.releasePointerCapture) {
    Element.prototype.releasePointerCapture = () => undefined;
  }
  if (!Element.prototype.setPointerCapture) {
    Element.prototype.setPointerCapture = () => undefined;
  }
}
