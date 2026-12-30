"use client";

import { useCallback, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ContactDialog } from "@/components/contact/contact-dialog";
import { MessageIcon } from "@/components/icons/brand-icons";
import { emptyContactDraft, type ContactDraft } from "@/lib/contact";

const buttonMotion = {
  scale: 1.02,
  filter: "blur(0.3px)",
  transition: { duration: 0.2 },
};

export function SayHiButton() {
  const reduceMotion = useReducedMotion();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  // Kept here so closing the dialog doesn't lose a half-written message.
  const [draft, setDraft] = useState<ContactDraft>(emptyContactDraft);

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      <motion.button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          setMounted(true);
          setOpen(true);
        }}
        whileHover={reduceMotion ? undefined : buttonMotion}
        className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-primary-black px-3 py-2 text-xs font-medium text-primary-white transition-colors hover:bg-primary-black/90 dark:bg-primary-white dark:text-primary-black dark:hover:bg-primary-white/90"
      >
        <MessageIcon className="-my-px block h-4 w-4 shrink-0" />
        <span className="inline-flex items-center leading-none">Say hi</span>
      </motion.button>
      {mounted
        ? createPortal(
            <AnimatePresence>
              {open ? (
                <ContactDialog
                  key="contact"
                  draft={draft}
                  setDraft={setDraft}
                  onClose={close}
                />
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </>
  );
}
