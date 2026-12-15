import { LabLayout } from '@/components/templates';
import AnimatedWaveFooter from '@/components/ui/animated-wave-footer';

export default function AnimatedWaveFooterDemo() {
  return (
    <LabLayout>
      <div className="bg-background text-foreground flex min-h-screen flex-col justify-between pt-28">
        <div className="container mx-auto px-4 md:px-6">
          <span className="text-muted-foreground font-mono text-xs tracking-widest uppercase">
            Lab Experiment
          </span>
          <h1 className="font-heading mt-2 text-3xl font-bold md:text-4xl">
            Animated Wave Footer
          </h1>
          <p className="text-muted-foreground mt-2 max-w-xl text-sm md:text-base">
            Layered SVG wave footer with continuous CSS wave animation,
            newsletter subscription form, navigation links, and social actions.
          </p>
        </div>

        <AnimatedWaveFooter />
      </div>
    </LabLayout>
  );
}
