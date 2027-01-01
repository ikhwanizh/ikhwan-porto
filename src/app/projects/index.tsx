import { View } from 'react-native';
import { PageShell, pageMetadata } from '@/components/PageShell';
import { ProjectGallery } from '@/components/ProjectGallery';
import { Text } from '@/components/Text';

const description = 'Work across deep learning research, on-device AI, computer vision, business intelligence, DevOps, and mobile apps.';

export function generateMetadata() {
  return pageMetadata('Projects', description);
}

export default function ProjectsPage() {
  return (
    <PageShell>
      <View style={{ gap: 10 }}>
        <Text variant="title">Projects</Text>
        <Text tone="muted">{description}</Text>
      </View>
      <ProjectGallery />
    </PageShell>
  );
}
