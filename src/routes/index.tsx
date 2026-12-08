import { createFileRoute } from "@tanstack/react-router";
import { OpenView } from "@/components/main/open-view";
import { MainLayout } from "@/components/main/main-layout";
import { getRecommendedTemplates } from "@/utils/templates";
import { m } from "@/paraglide/messages.js";

const ogImageUrl = "https://office.tinhoc.io.vn/og.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: m.home_meta_title(),
      },
      {
        name: "description",
        content:
          "Open, view, and edit DOCX, XLSX, PPTX files directly in your browser for free. No upload, no login — your documents stay private.",
      },
      {
        name: "keywords",
        content:
          "online office editor, free Word editor online, free Excel editor online, free PowerPoint editor online, open docx online, edit xlsx in browser, edit pptx in browser, no upload document editor, privacy first office, TIN HỌC Office",
      },
      {
        property: "og:title",
        content: "Free Online Office Editor — Word, Excel, PowerPoint | TIN HỌC",
      },
      {
        property: "og:description",
        content:
          "Edit Office documents in your browser for free. No upload, no login — fully private.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://office.tinhoc.io.vn" },
      { property: "og:site_name", content: "TIN HỌC Office" },
      { property: "og:locale", content: "en_US" },
      {
        property: "og:image",
        content: ogImageUrl,
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Free Online Office Editor — Word, Excel, PowerPoint | TIN HỌC",
      },
      {
        name: "twitter:description",
        content:
          "Edit Office documents in your browser for free. No upload, no login — fully private.",
      },
      {
        name: "twitter:image",
        content: ogImageUrl,
      },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: "https://office.tinhoc.io.vn" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <MainLayout>
      <OpenView recommendedTemplates={getRecommendedTemplates()} />
    </MainLayout>
  );
}
