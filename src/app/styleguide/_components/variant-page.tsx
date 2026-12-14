import { BodyClass } from "./body-class";
import { Styleguide } from "./styleguide";
import { VARIANTS, type Variant } from "./variants";

export function VariantPage({ variant }: { variant: Variant }) {
  const { bodyClass } = VARIANTS[variant];
  return (
    <div className={`${bodyClass} flex flex-1 flex-col bg-background font-sans text-foreground`}>
      <BodyClass className={bodyClass} />
      <Styleguide variant={variant} />
    </div>
  );
}
