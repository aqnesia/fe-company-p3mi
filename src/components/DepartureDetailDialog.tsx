"use client";

import React, { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { PlacementCardItem } from "@/modules/departures/types";

let cachedSupportsDisplayTransition: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (cachedSupportsDisplayTransition !== undefined) return cachedSupportsDisplayTransition;
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  cachedSupportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return cachedSupportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
}

interface DepartureDetailDialogProps {
  selectedItem: PlacementCardItem | null;
  onClose: () => void;
  openerRef: React.RefObject<HTMLButtonElement | null>;
}

export default function DepartureDetailDialog({
  selectedItem,
  onClose,
  openerRef,
}: DepartureDetailDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !selectedItem) return;

    dialog.removeAttribute("data-closing");
    if (!dialog.open) {
      dialog.showModal();
    }
  }, [selectedItem]);

  const closeDetailModal = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) {
      onClose();
      return;
    }

    if (!supportsTopLayerExit()) {
      dialog.setAttribute("data-closing", "");
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => setTimeout(resolve, 400)),
        ]);
      }
      if (!dialog.hasAttribute("data-closing")) return;
      dialog.removeAttribute("data-closing");
    }

    dialog.close();
    onClose();
    openerRef.current?.focus({ preventScroll: true });
  }, [onClose, openerRef]);

  return (
    <>
      <style>{`
        .placement-dialog {
          opacity: 0;
          transition-property: opacity, transform, display, overlay;
          transition-duration: 0.25s;
          transition-timing-function: ease-out;
          transition-behavior: allow-discrete;
        }
        @media (prefers-reduced-motion: no-preference) {
          .placement-dialog {
            transform: scale(0.95);
          }
        }
        .placement-dialog:is([open]):where(:not([data-closing])) {
          opacity: 1;
        }
        @starting-style {
          .placement-dialog:is([open]):where(:not([data-closing])) {
            opacity: 0;
          }
        }
        @media (prefers-reduced-motion: no-preference) {
          .placement-dialog:is([open]):where(:not([data-closing])) {
            transform: scale(1);
          }
          @starting-style {
            .placement-dialog:is([open]):where(:not([data-closing])) {
              transform: scale(0.95);
            }
          }
        }
        .placement-dialog::backdrop {
          background-color: rgb(17 23 41 / 0);
          transition-property: background-color, display, overlay;
          transition-duration: 0.25s;
          transition-timing-function: ease-out;
          transition-behavior: allow-discrete;
        }
        .placement-dialog:is([open]):where(:not([data-closing]))::backdrop {
          background-color: rgb(17 23 41 / 0.55);
        }
        @starting-style {
          .placement-dialog:is([open]):where(:not([data-closing]))::backdrop {
            background-color: rgb(17 23 41 / 0);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .placement-dialog,
          .placement-dialog::backdrop {
            transition-duration: 0.1s;
          }
        }
      `}</style>

      <dialog
        ref={dialogRef}
        aria-labelledby="placement-dialog-title"
        onCancel={(e) => {
          e.preventDefault();
          void closeDetailModal();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            void closeDetailModal();
          }
        }}
        className="placement-dialog m-auto w-[min(92vw,540px)] rounded-[28px] bg-white border border-[#E2E8F0] p-0 shadow-2xl overflow-hidden text-[#111729]"
      >
        {selectedItem && (
          <div>
            <div className="relative w-full aspect-[16/10] bg-[#F2F5F7]">
              <Image
                src={selectedItem.image}
                alt={selectedItem.field}
                fill
                unoptimized={selectedItem.image.startsWith("/uploads/")}
                className="object-cover"
                sizes="540px"
              />
              <button
                type="button"
                onClick={() => void closeDetailModal()}
                aria-label="Close detail dialog"
                className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/95 border border-[#64748B] text-[#111729] hover:border-[#111729] flex items-center justify-center shadow-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111729]"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div>
                <h3
                  id="placement-dialog-title"
                  className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111729] mb-2"
                >
                  {selectedItem.field}
                </h3>
                <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-[#475569]">
                  <p>{selectedItem.date}</p>
                  <p>{selectedItem.location}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E8ECEF]">
                <p className="text-sm text-[#475569] leading-relaxed">
                  {selectedItem.detailPlaceholder}
                </p>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
