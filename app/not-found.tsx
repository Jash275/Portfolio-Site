import type { Metadata } from "next";
import NotFoundComponent from "@/components/shared/NotFound";

export const metadata: Metadata = {
  title: "Error 404",
};

export default function NotFound() {
  return <NotFoundComponent />;
}
