import { createFileRoute } from "@tanstack/react-router";
import { MainLayout } from "@/components/main/main-layout";
import { SettingsView } from "@/components/main/settings-view";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — TIN HỌC Office" },
      {
        name: "description",
        content:
          "Customize your TIN HỌC Office experience: change editor theme, language, and plugin preferences.",
      },
      { name: "robots", content: "noindex, follow" },
    ],
    links: [{ rel: "canonical", href: "https://office.tinhoc.io.vn/settings" }],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <MainLayout>
      <SettingsView />
    </MainLayout>
  );
}
