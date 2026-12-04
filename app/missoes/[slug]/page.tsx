import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { missions } from "@/lib/missions";
import { MissionView } from "./mission-view";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return missions.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const mission = missions.find((item) => item.slug === slug);
  return { title: mission ? `${mission.title} | Dev Hideout` : "Missão não encontrada | Dev Hideout" };
}

export default async function MissionPage({ params }: Props) {
  const { slug } = await params;
  const mission = missions.find((item) => item.slug === slug);
  if (!mission) notFound();
  return <MissionView mission={mission} />;
}
