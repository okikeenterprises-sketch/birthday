import { createFileRoute } from "@tanstack/react-router";
import { BirthdayPage } from "@/components/birthday/BirthdayPage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy Birthday, Rizz Bender 🎂" },
      { name: "description", content: "A 3D animated birthday tribute for Rizz Bender — full-stack, web3, devops legend." },
      { property: "og:title", content: "Happy Birthday, Rizz Bender 🎂" },
      { property: "og:description", content: "v(this year).0.0 — successfully deployed to production 🚀" },
    ],
  }),
  component: Index,
});

function Index() {
  return <BirthdayPage />;
}
