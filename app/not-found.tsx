import type { Metadata } from "next";
import NotFoundComponent from "@/components/shared/NotFound";

export const metadata: Metadata = {
  title: "Jash Jivani | Page not found",
};

export default function NotFound() {
  return <NotFoundComponent />;
}
