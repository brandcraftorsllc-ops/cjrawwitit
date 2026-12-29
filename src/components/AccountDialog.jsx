import Modal from './Modal.jsx';
import { EMAIL } from '../data/site.js';

export default function AccountDialog({ open, onClose }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      variant="dialog"
      className="max-w-sm gap-4 border-2 border-bone/20 bg-raw p-6 text-bone"
      title="Your account"
      titleClassName="font-heading text-2xl font-semibold uppercase tracking-wide"
    >
      <p className="mt-3 font-body text-sm leading-relaxed text-bone/70">
        Accounts and order history go live with the full store. For now you can check out as a guest, and get on the
        drop list so you never miss a release.
      </p>
      <p className="mt-5 font-mono text-[11px] uppercase tracking-widest text-bone/40">Questions? {EMAIL}</p>
    </Modal>
  );
}
