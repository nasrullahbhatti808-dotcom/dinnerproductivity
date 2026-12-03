import type { Metadata } from "next";
import CmsDashboard from "@/components/cms-dashboard";

export const metadata: Metadata = { title: "Admin Dashboard", robots: { index: false, follow: false } };

export default function AdminPage() {
  return <CmsDashboard />;
}
