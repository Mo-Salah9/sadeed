"use client";

import { ArrowDown, ArrowUp } from "lucide-react";
import { useState } from "react";

export function GalleryToggle({ more, less }: { more: string; less: string }) {
  const [open, setOpen] = useState(false);
  const Icon = open ? ArrowUp : ArrowDown;
  return (
    <button type="button" className="text-link" aria-controls="more-projects" aria-expanded={open}
      onClick={() => {
        setOpen(!open);
        if (!open) requestAnimationFrame(() => {
          const row = document.getElementById("more-projects");
          if (row && row.getBoundingClientRect().bottom > window.innerHeight) {
            row.scrollIntoView({block: "center"});
          }
        });
      }}>
      {open ? less : more} <Icon size={16} aria-hidden="true" />
    </button>
  );
}
