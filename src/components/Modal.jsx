import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from './icons.jsx';
import { cx } from '../utils/format.js';

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex="0"]';

// Two modals can overlap for a moment (quick view closing while the bag opens),
// so the page stays locked until the last one is gone.
let openCount = 0;

function lockPage() {
  openCount += 1;
  if (openCount > 1) return;
  const scrollbar = window.innerWidth - document.documentElement.clientWidth;
  document.body.style.overflow = 'hidden';
  if (scrollbar) document.body.style.marginRight = `${scrollbar}px`;
  document.getElementById('root').inert = true;
}

function unlockPage() {
  openCount -= 1;
  if (openCount > 0) return;
  document.body.style.overflow = '';
  document.body.style.marginRight = '';
  document.getElementById('root').inert = false;
}

const VARIANTS = {
  dialog: 'modal-dialog',
  left: 'modal-sheet modal-sheet-left',
  right: 'modal-sheet modal-sheet-right',
};

function ModalPanel({ closing, onClose, onExited, variant, className, title, titleClassName, titleAside, children }) {
  const panelRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const opener = document.activeElement;
    lockPage();
    const panel = panelRef.current;
    const target = panel.querySelector('[data-autofocus]') || panel.querySelector('button, input') || panel;
    target.focus({ preventScroll: true });
    return () => {
      unlockPage();
      if (openCount === 0 && opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    if (!closing) return undefined;
    // Safety net in case the exit animation never reports its end.
    const timer = window.setTimeout(onExited, 600);
    return () => window.clearTimeout(timer);
  }, [closing, onExited]);

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      onClose();
      return;
    }
    if (event.key !== 'Tab') return;
    const items = [...panelRef.current.querySelectorAll(FOCUSABLE)];
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const state = closing ? 'closed' : 'open';
  return (
    <>
      <div className="modal-overlay" data-state={state} onClick={onClose} />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        data-state={state}
        className={cx(VARIANTS[variant], className)}
        onKeyDown={handleKeyDown}
        onAnimationEnd={(event) => closing && event.target === panelRef.current && onExited()}
      >
        <button type="button" className="modal-close" onClick={onClose}>
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </button>
        <h2 id={titleId} className={titleClassName}>
          {title}
          {titleAside}
        </h2>
        {children}
      </div>
    </>
  );
}

/** Accessible dialog / drawer: focus trap, Escape, overlay click, scroll lock, exit animation. */
export default function Modal({ open, ...props }) {
  const [mounted, setMounted] = useState(open);
  const [exited] = useState(() => () => setMounted(false));
  if (open && !mounted) setMounted(true);
  if (!mounted) return null;
  return createPortal(<ModalPanel closing={!open} onExited={exited} {...props} />, document.body);
}
