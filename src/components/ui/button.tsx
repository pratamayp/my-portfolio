import { Button as ButtonPrimitive } from '@base-ui/react/button';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  "group/button focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 inline-flex shrink-0 items-center justify-center rounded-md border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all duration-150 ease-out outline-none select-none focus-visible:ring-3 active:not-aria-[haspopup]:translate-y-px active:not-aria-[haspopup]:scale-[0.96] disabled:pointer-events-none disabled:opacity-50 aria-invalid:ring-3 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground hover:bg-primary-hover border-transparent',
        outline:
          'border-border hover:border-primary hover:text-foreground aria-expanded:text-foreground dark:border-border dark:hover:border-primary bg-transparent backdrop-blur-sm hover:bg-[color-mix(in_oklch,var(--background),black_7%)] aria-expanded:bg-[color-mix(in_oklch,var(--background),black_7%)] dark:bg-transparent dark:hover:bg-[color-mix(in_oklch,var(--background),black_25%)] dark:aria-expanded:bg-[color-mix(in_oklch,var(--background),black_25%)]',
        secondary:
          'bg-secondary text-secondary-foreground aria-expanded:bg-secondary aria-expanded:text-secondary-foreground border-transparent hover:bg-[color-mix(in_oklch,var(--secondary),black_14%)]',
        ghost:
          'hover:text-foreground aria-expanded:text-foreground border-transparent hover:bg-[color-mix(in_oklch,var(--background),black_7%)] aria-expanded:bg-[color-mix(in_oklch,var(--background),black_7%)] dark:hover:bg-[color-mix(in_oklch,var(--background),black_25%)] dark:aria-expanded:bg-[color-mix(in_oklch,var(--background),black_25%)]',
        destructive:
          'bg-destructive/15 text-destructive focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/25 dark:focus-visible:ring-destructive/40 border-transparent hover:bg-[color-mix(in_oklch,var(--destructive)_22%,black_10%)] dark:hover:bg-[color-mix(in_oklch,var(--destructive)_25%,black_25%)]',
        link: 'text-primary border-transparent underline-offset-4 hover:underline',
      },
      size: {
        default:
          'h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),8px)] px-2 text-xs in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: 'h-8 gap-1 rounded-[min(var(--radius-md),10px)] px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5',
        lg: 'h-10 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
        icon: 'size-9',
        'icon-xs':
          "size-6 rounded-[min(var(--radius-md),8px)] in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3",
        'icon-sm':
          'size-8 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-md',
        'icon-lg': 'size-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

function Button({
  className,
  variant = 'default',
  size = 'default',
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export { Button, buttonVariants };
