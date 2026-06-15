import { motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';

interface ImageLightboxProps {
  src: string;
  alt: string;
  caption?: string;
  onClose: () => void;
}

export const ImageLightbox = ({ src, alt, caption, onClose }: ImageLightboxProps) => {
  return (
    <div
      className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94 }}
        className="relative w-full max-w-6xl max-h-[92vh] overflow-hidden rounded-xl border border-primary-500/40 bg-bg-elevated shadow-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-neutral-700 px-4 py-3">
          <div className="min-w-0">
            <div className="font-mono text-xs text-accent-500">$ zoom --image</div>
            <div className="truncate text-sm text-neutral-300">{caption || alt}</div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg border border-neutral-700 text-neutral-300 hover:text-primary-500 hover:border-primary-500"
              aria-label="Open image in new tab"
            >
              <ExternalLink size={18} />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg border border-neutral-700 text-neutral-300 hover:text-primary-500 hover:border-primary-500"
              aria-label="Close image preview"
            >
              <X size={18} />
            </button>
          </div>
        </div>
        <div className="max-h-[calc(92vh-64px)] overflow-auto bg-black p-3">
          <img
            src={src}
            alt={alt}
            className="mx-auto max-h-[calc(92vh-96px)] w-auto max-w-full object-contain"
          />
        </div>
      </motion.div>
    </div>
  );
};
