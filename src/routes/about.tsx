import { createFileRoute } from "@tanstack/react-router";
import { AboutView } from "@/components/main/about-view";
import { MainLayout } from "@/components/main/main-layout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — TIN HỌC Office" },
      {
        name: "description",
        content:
          "TIN HỌC Office is a serverless, privacy-first office suite powered by OnlyOffice. Edit documents entirely in your browser — no data ever leaves your device.",
      },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: "https://office.tinhoc.io.vn/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <MainLayout>
      <AboutView />
    </MainLayout>
  );
}
