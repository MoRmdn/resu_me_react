"use client";

import { useEffect, useState } from "react";

const format = () => {
  try {
    return new Date().toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Africa/Cairo",
    });
  } catch {
    return "";
  }
};

/**
 * Mansoura's time beside the hero's status: when a message sent now is likely
 * to be read. Empty in the served HTML (a build-time clock would be wrong by
 * the time anyone reads it), then filled in by the browser and kept current
 * once a minute. `template` carries `{time}`.
 */
export function LocalTime({ template, className }: { template: string; className?: string }) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => setTime(format());
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  if (!time) return null;
  return (
    <span className={className}>
      <bdi dir="ltr">{template.split("{time}")[0]}</bdi>
      <span className="tabular">{time}</span>
      {template.split("{time}")[1]}
    </span>
  );
}
