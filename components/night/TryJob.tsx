"use client";

import type { RoomKey } from "@/lib/art";
import { useJobDialog } from "./useJobDialog";

export default function TryJob({ job }: { job: RoomKey }) {
  const { show, dialog } = useJobDialog();
  return (
    <>
      <button type="button" className="btn primary needs-js" onClick={() => show(job)}>Try this job</button>
      {dialog}
    </>
  );
}
