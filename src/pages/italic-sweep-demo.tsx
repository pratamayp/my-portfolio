import { ItalicSweepScrollText } from '@/components/features/lab';
import { LabLayout } from '@/components/templates';

const PAPER =
  'color-mix(in oklab, var(--color-background) 95%, var(--color-foreground))';

export default function ItalicSweepDemo() {
  return (
    <LabLayout>
      <main
        className="text-foreground relative min-h-screen w-full"
        style={{ background: PAPER }}
      >
        <ItalicSweepScrollText autoPlay={9} />
      </main>
    </LabLayout>
  );
}
