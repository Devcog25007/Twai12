import type { Metadata } from "next";
import { PageHeader, RuledList, Section } from "@/components/marketing/blocks";
import { MONITORS } from "@/components/marketing/content";
import { MONITOR_NOTE } from "@/components/marketing/site";
import { TheWave } from "@/components/wave/TheWave";

export const metadata: Metadata = { title: "Monitors" };

export default function MonitorsPage() {
  return (
    <>
      <PageHeader eyebrow="Monitors" title="Eight monitors, each watching one system." intro={MONITOR_NOTE} />
      <Section id="list" eyebrow="The monitors" title="What each one watches." intro="Their status comes from real checks: feed messages, configured credentials, running jobs and your paper book. When there's nothing to do, a monitor says what the next step is.">
        <RuledList items={MONITORS.map((m) => ({ name: m.name, body: m.body }))} />
      </Section>
      <Section id="wave" eyebrow="Live" title="The Wave, right now.">
        <TheWave headingLevel={3} title="Pipeline status" />
      </Section>
    </>
  );
}
