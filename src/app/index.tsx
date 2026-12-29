import { StyleSheet, View } from 'react-native';
import { PageShell, SiteLink, pageMetadata } from '@/components/PageShell';
import { ProjectCards } from '@/components/ProjectGallery';
import { Publication } from '@/components/Publication';
import { Section } from '@/components/Section';
import { Text } from '@/components/Text';
import { experience } from '@/content/experience';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';
import { useColors } from '@/theme/tokens';

export function generateMetadata() {
  return pageMetadata(profile.title, profile.description);
}

const featuredExperience = ['apple-academy', 'ntust', 'kedata', 'qiscus'];

function Tech({ name }: { name: string }) {
  const colors = useColors();
  return <Text variant="label" style={[styles.tech, { backgroundColor: colors.tint }]}>{` ${name} `}</Text>;
}

export default function Home() {
  return (
    <PageShell cover>
      <View style={styles.hero}>
        <Text variant="title">{profile.name}</Text>
        <Text variant="h3">Software engineer and AI researcher working on applied AI and on-device inference.</Text>
        <Text style={styles.line}>
          I build with <Tech name="Python" />, <Tech name="Go" />, <Tech name="Rust" />, and <Tech name="Swift" />.
        </Text>
        <Text tone="muted">3+ years of combined experience across software engineering and academic AI research.</Text>
        <View style={styles.actions}>
          <SiteLink href="/projects" primary>Explore My Work</SiteLink>
          <SiteLink href={profile.github}>GitHub</SiteLink>
          <SiteLink href={profile.linkedin}>LinkedIn</SiteLink>
        </View>
      </View>
      <Section title="Selected work">
        <ProjectCards items={projects.filter(({ featured }) => featured)} />
        <SiteLink href="/projects">All projects</SiteLink>
      </Section>
      <Section title="Experience">
        {featuredExperience.map((id) => {
          const item = experience.find((entry) => entry.id === id);
          return item && (
            <View key={item.id} style={styles.role}>
              <Text variant="h3">{item.org}</Text>
              <Text tone="muted">{item.role} · {item.start}–{item.end}</Text>
            </View>
          );
        })}
        <SiteLink href="/experience">Full experience</SiteLink>
      </Section>
      <Publication />
      <Section title="Contact">
        <Text tone="muted">Interested in collaborating on applied AI, deep learning, edge AI, or software engineering?</Text>
        <SiteLink href={`mailto:${profile.email}`}>{profile.email}</SiteLink>
      </Section>
    </PageShell>
  );
}

const styles = StyleSheet.create({
  hero: { gap: 12 },
  line: { lineHeight: 32 },
  tech: { borderRadius: 4, paddingVertical: 3 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 16, marginTop: 4 },
  role: { gap: 3 },
});
