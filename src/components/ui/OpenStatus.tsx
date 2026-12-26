"use client";

import { useEffect, useState } from "react";
import { contact, ui } from "@/data/data";

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function OpenStatus() {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const check = () => {
      const now = clock.format(new Date());
      setOpen(now >= contact.hours.open && now < contact.hours.close);
    };
    check();
    const timer = setInterval(check, 60_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <p className="min-h-7 text-lg font-semibold">
      {open === null ? "" : open ? ui.openNow : ui.closedNow}
    </p>
  );
}
