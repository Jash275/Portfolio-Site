import dynamic from "next/dynamic";
import { useState } from "react";
import type { JobKey } from "./JobDialog";

// Loaded when the first game opens.
const loadDialog = () => import("./JobDialog");
const JobDialog = dynamic(loadDialog, { ssr: false });

type Options = {
  onShow?: (job: JobKey) => void;
  onClosed?: () => void;
  /** Called when the game cannot be loaded, for example without a connection. */
  onFail?: (job: JobKey) => void;
};

/** Opens a game or the shift report. Render `dialog` somewhere in the component. */
export function useJobDialog({ onShow, onClosed, onFail }: Options = {}) {
  const [job, setJob] = useState<JobKey | null>(null);

  function show(next: JobKey) {
    onShow?.(next);
    loadDialog().then(() => setJob(next), () => onFail?.(next));
  }

  function onClose() {
    setJob(null);
    onClosed?.();
  }

  return { show, dialog: job && <JobDialog job={job} onChange={show} onClose={onClose} /> };
}
