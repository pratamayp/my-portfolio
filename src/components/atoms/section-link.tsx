import type { ComponentPropsWithoutRef } from 'react';
import { Link, useLocation } from 'react-router-dom';

import { ROUTES } from '@/lib';

export interface SectionLinkProps extends Omit<
  ComponentPropsWithoutRef<'a'>,
  'href'
> {
  href: string;
}

/**
 * Navigates to an in-page `#section` anchor when already on the home route,
 * or routes back to `/#section` via React Router when on another page.
 */
export function SectionLink({ href, ...props }: SectionLinkProps) {
  const { pathname } = useLocation();

  if (href.startsWith('#') && pathname !== ROUTES.HOME) {
    return <Link to={`${ROUTES.HOME}${href}`} {...props} />;
  }

  return <a href={href} {...props} />;
}
