"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type Dispatch,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type SetStateAction,
} from "react";
import Image from "next/image";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  usePresence,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right-icon";
import { BackIcon } from "@/components/icons/back-icon";
import { contactConfig } from "@/config/Contact";
import { headerConfig } from "@/config/Header";
import {
  emptyContactDraft,
  readContactDraft,
  validateContact,
  type ContactDraft,
  type ContactErrors,
} from "@/lib/contact";

const ease = [0.22, 1, 0.36, 1] as const;
const expandSpring = { type: "spring", visualDuration: 0.38, bounce: 0.18 } as const;
const collapseTween = { duration: 0.26, ease: [0.4, 0, 0.2, 1] } as const;

// The dialog grows out of a compact bar the height of its footer.
const collapsedWidth = 240;
const footerHeight = 44;

const mix = (from: number, to: number, t: number) => from + (to - from) * t;
const ramp = (t: number, start: number, end: number) =>
  Math.min(1, Math.max(0, (t - start) / (end - start)));

// Animates the real width and height of the shell so corners stay round
// and the content is never stretched.
function useExpand(reduceMotion: boolean) {
  const [isPresent, safeToRemove] = usePresence();
  const slotRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const progress = useMotionValue(reduceMotion ? 1 : 0);
  const fullWidth = useMotionValue(collapsedWidth);
  const fullHeight = useMotionValue(footerHeight);

  useLayoutEffect(() => {
    const slot = slotRef.current;
    const body = bodyRef.current;
    if (reduceMotion || !slot || !body) return;

    let target = 0;
    let resizing = false;
    let resize: { stop: () => void } | undefined;

    const measure = () => {
      fullWidth.set(slot.getBoundingClientRect().width);
      const next =
        Math.ceil(parseFloat(getComputedStyle(body).height)) + footerHeight;
      if (next === target) return;

      const jump = target !== 0 && (resizing || Math.abs(next - target) > 30);
      target = next;
      resize?.stop();
      resizing = jump;
      if (jump) {
        resize = animate(fullHeight, next, {
          ...expandSpring,
          bounce: 0,
          onComplete: () => {
            resizing = false;
          },
        });
      } else {
        fullHeight.set(next);
      }
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(slot);
    observer.observe(body);
    return () => {
      observer.disconnect();
      resize?.stop();
    };
  }, [reduceMotion, fullWidth, fullHeight]);

  useEffect(() => {
    if (reduceMotion) {
      progress.set(1);
      if (!isPresent) safeToRemove?.();
      return;
    }
    const controls = isPresent
      ? animate(progress, 1, expandSpring)
      : animate(progress, 0, {
          ...collapseTween,
          onComplete: () => safeToRemove?.(),
        });
    return () => controls?.stop();
  }, [isPresent, safeToRemove, reduceMotion, progress]);

  const width = useTransform(() => {
    const to = fullWidth.get();
    return mix(Math.min(collapsedWidth, to), to, progress.get());
  });
  const height = useTransform(() =>
    mix(footerHeight, fullHeight.get(), progress.get()),
  );
  const opacity = useTransform(() => ramp(progress.get(), 0, 0.2));
  const y = useTransform(() => mix(12, 0, ramp(progress.get(), 0, 0.5)));
  const bodyOpacity = useTransform(() => ramp(progress.get(), 0.2, 0.75));
  const bodyScale = useTransform(() => {
    const to = fullWidth.get();
    const from = Math.min(collapsedWidth, to) / (to || 1);
    return mix(mix(1, from, 0.6), 1, Math.min(1, progress.get()));
  });
  const footerOpacity = useTransform(() => ramp(progress.get(), 0.3, 0.8));

  return {
    isPresent,
    slotRef,
    bodyRef,
    shellStyle: reduceMotion ? undefined : { width, height, opacity, y },
    bodyStyle: reduceMotion ? undefined : { opacity: bodyOpacity, scale: bodyScale },
    footerStyle: reduceMotion ? undefined : { opacity: footerOpacity },
  };
}

// Keeps the dialog above the on-screen keyboard on phones.
function useKeyboardInset() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = window.visualViewport;
    const root = rootRef.current;
    if (!viewport || !root) return;

    const sync = () => {
      const inset =
        viewport.scale > 1.01
          ? 0
          : Math.max(
              0,
              Math.round(window.innerHeight - viewport.height - viewport.offsetTop),
            );
      root.style.bottom = `${inset}px`;
    };

    sync();
    viewport.addEventListener("resize", sync);
    viewport.addEventListener("scroll", sync);
    return () => {
      viewport.removeEventListener("resize", sync);
      viewport.removeEventListener("scroll", sync);
    };
  }, []);

  return rootRef;
}

const fieldClass =
  "w-full rounded-xl border bg-dialog-field px-3.5 text-base text-foreground outline-none transition-colors duration-150 placeholder:text-muted/80 hover:border-foreground/20 focus:border-foreground/35 focus:bg-dialog-field-focus sm:text-[14px]";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40";

type Field = keyof ContactErrors;
type Status = "idle" | "sending" | "sent";

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message ? (
        <motion.p
          id={id}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2, ease }}
          className="overflow-hidden px-1 text-[12px] text-danger"
        >
          <span className="block pt-1.5">{message}</span>
        </motion.p>
      ) : null}
    </AnimatePresence>
  );
}

function SendIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
    >
      <path d="M21.5 2.5 10.5 13.5M21.5 2.5l-7 19-4-8-8-4 19-7Z" />
    </svg>
  );
}

export function ContactDialog({
  draft,
  setDraft,
  onClose,
}: {
  draft: ContactDraft;
  setDraft: Dispatch<SetStateAction<ContactDraft>>;
  onClose: () => void;
}) {
  const id = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const againRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const rootRef = useKeyboardInset();
  const { isPresent, slotRef, bodyRef, shellStyle, bodyStyle, footerStyle } =
    useExpand(Boolean(reduceMotion));
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [failure, setFailure] = useState("");
  const [company, setCompany] = useState("");
  const [sent, setSent] = useState<ContactDraft | null>(null);

  const { limits, placeholders, success } = contactConfig;
  const sending = status === "sending";
  const shortcut = /Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘" : "ctrl";
  const remaining = limits.message - draft.message.length;

  useEffect(() => {
    if (!isPresent) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Skip autofocus on touch screens so the keyboard doesn't cover the dialog.
    const panel = panelRef.current;
    const canHover = window.matchMedia("(hover: hover)").matches;
    const first = panel?.querySelector<HTMLElement>("[data-autofocus]");
    (canHover && first ? first : panel)?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.isComposing) {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isPresent, onClose]);

  useEffect(() => {
    if (status === "sent") {
      againRef.current?.focus({ preventScroll: true });
    } else if (status === "idle" && sent) {
      // Coming back from the confirmation to write another message.
      const canHover = window.matchMedia("(hover: hover)").matches;
      const next = canHover
        ? document.getElementById(`${id}-message`)
        : panelRef.current;
      next?.focus({ preventScroll: true });
    }
  }, [status, sent, id]);

  function writeAnother() {
    if (sent) setDraft({ ...emptyContactDraft, name: sent.name, email: sent.email });
    setStatus("idle");
  }

  function trapFocus(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab") return;
    const focusable = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>(
        "a[href], button:not(:disabled), input:not([tabindex='-1']), textarea",
      ),
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first || !last) return;

    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === panelRef.current)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function update(field: keyof ContactDraft, value: string) {
    setDraft((current) => ({ ...current, [field]: value }));
    setFailure("");
    if (field !== "topic" && errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  function showErrors(next: ContactErrors) {
    setErrors(next);
    const field = (["name", "email", "message"] as Field[]).find(
      (name) => next[name],
    );
    if (field) document.getElementById(`${id}-${field}`)?.focus();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const clean = readContactDraft(draft);
    const found = validateContact(clean);
    if (Object.keys(found).length > 0) {
      showErrors(found);
      return;
    }

    setErrors({});
    setFailure("");
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...clean, company }),
      });
      const result = (await response.json().catch(() => ({}))) as {
        error?: string;
        errors?: ContactErrors;
      };

      if (!response.ok) {
        setStatus("idle");
        if (result.errors) showErrors(result.errors);
        else setFailure(result.error ?? "Couldn't send that. Please try again.");
        return;
      }

      setSent(clean);
      setDraft(emptyContactDraft);
      setStatus("sent");
    } catch {
      setStatus("idle");
      setFailure("You seem to be offline. Check your connection and try again.");
    }
  }

  function fieldProps(field: Field) {
    return {
      id: `${id}-${field}`,
      name: field,
      value: draft[field],
      maxLength: limits[field],
      placeholder: placeholders[field],
      readOnly: sending,
      required: true,
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": errors[field] ? `${id}-${field}-error` : undefined,
    };
  }

  const border = (field: Field) =>
    errors[field] ? "border-danger" : "border-transparent";

  return (
    <div
      ref={rootRef}
      className={`fixed inset-0 z-[60] overflow-x-hidden overflow-y-auto overscroll-contain ${
        isPresent ? "" : "pointer-events-none"
      }`}
    >
      <motion.div
        aria-hidden="true"
        className="fixed inset-0 bg-dialog-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
      />

      <div
        className="relative flex min-h-full items-end justify-center p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-4 sm:pb-[max(1rem,env(safe-area-inset-bottom))]"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <div
          ref={slotRef}
          className="@container pointer-events-none flex w-full max-w-[480px] justify-center"
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${id}-title`}
            aria-describedby={`${id}-description`}
            tabIndex={-1}
            onKeyDown={trapFocus}
            style={shellStyle}
            className="pointer-events-auto relative flex w-full shrink-0 flex-col overflow-clip rounded-[20px] bg-dialog text-foreground shadow-2xl ring-1 ring-dialog-border outline-none"
          >
            <div
              className={`flex items-start justify-center overflow-clip ${shellStyle ? "min-h-0 flex-1" : ""}`}
            >
              <motion.div
                ref={bodyRef}
                style={bodyStyle}
                className="relative w-[100cqw] shrink-0 origin-top"
              >
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className={`absolute top-3.5 right-3.5 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-dialog-field hover:text-foreground ${focusRing}`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    aria-hidden="true"
                    className="h-4 w-4"
                  >
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>

                {status === "sent" && sent ? (
                  <motion.div
                    role="status"
                    initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease }}
                    className="flex flex-col items-center px-8 pt-10 pb-8 text-center"
                  >
                    <motion.span
                      initial={reduceMotion ? false : { scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", visualDuration: 0.35, bounce: 0.25 }}
                      className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-dialog-field text-success"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="h-5 w-5"
                      >
                        <motion.path
                          d="m5 12.5 4.5 4.5L19 7.5"
                          initial={reduceMotion ? false : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.35, delay: 0.12, ease }}
                        />
                      </svg>
                    </motion.span>
                    <h2
                      id={`${id}-title`}
                      className="mt-4 max-w-full text-[17px] leading-tight font-semibold tracking-[-0.025em] break-words text-primary-black dark:text-primary-white"
                    >
                      {success.title}, {sent.name.split(" ")[0]}.
                    </h2>
                    <p
                      id={`${id}-description`}
                      className="mt-2 max-w-[34ch] text-[14px] leading-relaxed text-balance text-muted"
                    >
                      {success.description}{" "}
                      <span className="font-medium wrap-anywhere text-foreground">
                        {sent.email}
                      </span>
                      .
                    </p>
                    <motion.button
                      ref={againRef}
                      type="button"
                      onClick={writeAnother}
                      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                      className={`group mt-6 inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-dialog-field px-3.5 text-[13px] font-medium text-muted transition-colors duration-150 hover:bg-dialog-field-focus hover:text-foreground ${focusRing}`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        aria-hidden="true"
                        className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:rotate-90 motion-reduce:transition-none"
                      >
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                      {success.again}
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.form
                    initial={reduceMotion || !sent ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease }}
                    noValidate
                    onSubmit={submit}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
                        event.preventDefault();
                        event.currentTarget.requestSubmit();
                      }
                    }}
                  >
                    <div className="flex flex-col gap-4 p-5">
                      <div className="flex items-center gap-3 pr-8">
                        <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-[13px] bg-secondary ring-1 ring-foreground/10">
                          <Image
                            src={headerConfig.avatar}
                            alt=""
                            fill
                            sizes="44px"
                            className="origin-center scale-[1.22] object-cover"
                          />
                        </span>
                        <div className="min-w-0">
                          <h2
                            id={`${id}-title`}
                            className="text-[17px] leading-tight font-semibold tracking-[-0.025em] text-primary-black dark:text-primary-white"
                          >
                            {contactConfig.title}
                          </h2>
                          <p
                            id={`${id}-description`}
                            className="mt-0.5 text-[13px] leading-snug text-muted"
                          >
                            {contactConfig.description}
                          </p>
                        </div>
                      </div>

                      <div
                        role="group"
                        aria-label="Topic"
                        className="flex flex-wrap gap-1.5"
                      >
                        {contactConfig.topics.map((topic) => {
                          const selected = draft.topic === topic;
                          return (
                            <button
                              key={topic}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => update("topic", selected ? "" : topic)}
                              className={`cursor-pointer rounded-full border px-3 py-1.5 text-[12px] leading-none font-medium transition-colors duration-150 ${focusRing} ${
                                selected
                                  ? "border-transparent bg-primary-black text-primary-white dark:bg-primary-white dark:text-primary-black"
                                  : "border-transparent bg-dialog-field text-muted hover:bg-dialog-field-focus hover:text-foreground"
                              }`}
                            >
                              {topic}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex flex-col gap-2.5">
                        <div className="grid grid-cols-1 items-start gap-2.5 sm:grid-cols-2">
                          <div>
                            <label htmlFor={`${id}-name`} className="sr-only">
                              Your name
                            </label>
                            <input
                              {...fieldProps("name")}
                              data-autofocus
                              type="text"
                              autoComplete="name"
                              onChange={(event) => update("name", event.target.value)}
                              className={`${fieldClass} ${border("name")} h-11`}
                            />
                            <FieldError id={`${id}-name-error`} message={errors.name} />
                          </div>
                          <div>
                            <label htmlFor={`${id}-email`} className="sr-only">
                              Your email
                            </label>
                            <input
                              {...fieldProps("email")}
                              type="email"
                              inputMode="email"
                              autoComplete="email"
                              autoCapitalize="none"
                              spellCheck={false}
                              onChange={(event) => update("email", event.target.value)}
                              className={`${fieldClass} ${border("email")} h-11`}
                            />
                            <FieldError id={`${id}-email-error`} message={errors.email} />
                          </div>
                        </div>

                        <div>
                          <label htmlFor={`${id}-message`} className="sr-only">
                            Your message
                          </label>
                          <div className="relative">
                            <textarea
                              {...fieldProps("message")}
                              rows={5}
                              onChange={(event) => update("message", event.target.value)}
                              className={`${fieldClass} ${border("message")} block resize-none py-3 pb-7 leading-relaxed`}
                            />
                            <span
                              aria-hidden="true"
                              className={`pointer-events-none absolute right-3 bottom-2 text-[11px] tabular-nums transition-opacity ${
                                remaining < 100 ? "text-danger" : "text-muted"
                              } ${draft.message ? "opacity-100" : "opacity-0"}`}
                            >
                              {remaining}
                            </span>
                          </div>
                          <FieldError
                            id={`${id}-message-error`}
                            message={errors.message}
                          />
                        </div>

                        <input
                          type="text"
                          name="hp_field"
                          value={company}
                          onChange={(event) => setCompany(event.target.value)}
                          tabIndex={-1}
                          autoComplete="off"
                          aria-hidden="true"
                          className="pointer-events-none absolute -left-[9999px] h-0 w-0 opacity-0"
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        {contactConfig.email ? (
                          <p className="flex min-w-0 items-center gap-2 pl-1 text-[13px] text-muted">
                            or
                            <a
                              href={`mailto:${contactConfig.email}`}
                              className={`group inline-flex min-w-0 items-center gap-1 rounded-sm font-mono text-[12px] text-foreground transition-colors hover:text-primary-black dark:hover:text-primary-white ${focusRing}`}
                            >
                              <span className="truncate">{contactConfig.email}</span>
                              <ArrowUpRightIcon className="h-3 w-3 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
                            </a>
                          </p>
                        ) : null}
                        <motion.button
                          type="submit"
                          aria-disabled={sending}
                          whileTap={reduceMotion || sending ? undefined : { scale: 0.97 }}
                          className={`group ml-auto inline-flex h-10 min-w-[104px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary-black px-4 text-[13px] font-medium text-primary-white transition-colors hover:bg-primary-black/90 aria-disabled:cursor-wait aria-disabled:opacity-80 dark:bg-primary-white dark:text-primary-black dark:hover:bg-primary-white/90 ${focusRing}`}
                        >
                          {sending ? (
                            <>
                              <span
                                aria-hidden="true"
                                className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
                              />
                              Sending
                            </>
                          ) : (
                            <>
                              <SendIcon />
                              Send
                            </>
                          )}
                        </motion.button>
                      </div>

                      {failure ? (
                        <motion.p
                          role="alert"
                          initial={reduceMotion ? false : { opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="rounded-xl bg-danger/10 px-3.5 py-2.5 text-[13px] text-danger"
                        >
                          {failure}
                        </motion.p>
                      ) : null}
                    </div>
                  </motion.form>
                )}
              </motion.div>
            </div>

            <div
              style={{ height: footerHeight }}
              className="shrink-0 border-t border-dialog-border bg-dialog-footer text-[12px] text-muted"
            >
              <motion.div
                style={footerStyle}
                className="flex h-full items-center justify-between px-3"
              >
                <button
                  type="button"
                  onClick={onClose}
                  className={`group inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1 transition-colors hover:text-foreground ${focusRing}`}
                >
                  <BackIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transition-none" />
                  Back
                </button>
                <span className="hidden items-center gap-4 pr-2 whitespace-nowrap sm:flex">
                  {status === "sent" ? null : (
                    <span className="flex items-center gap-1.5">
                      <kbd className="rounded-md border border-dialog-border bg-dialog-field px-1.5 py-0.5 font-sans text-[11px]">
                        {shortcut} ↵
                      </kbd>
                      send
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={onClose}
                    className={`flex cursor-pointer items-center gap-1.5 rounded-md transition-colors hover:text-foreground ${focusRing}`}
                  >
                    <kbd className="rounded-md border border-dialog-border bg-dialog-field px-1.5 py-0.5 font-sans text-[11px]">
                      esc
                    </kbd>
                    close
                  </button>
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
