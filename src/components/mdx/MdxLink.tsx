import type { AnchorHTMLAttributes } from 'react';
import { Link } from 'react-router-dom';

/**
 * Resolve internal MDX column links under the `/auto` React Router basename
 * so raw markdown links like `/chapter/9/` never bypass the basename and fall through.
 */
export default function MdxLink({ href = '', children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (href.startsWith('/chapter/') || href.startsWith('/appendix/')) {
    return (
      <Link to={href} {...(rest as Record<string, unknown>)}>
        {children}
      </Link>
    );
  }
  if (href.startsWith('/auto/chapter/') || href.startsWith('/auto/appendix/')) {
    return (
      <Link to={href.replace(/^\/auto/, '')} {...(rest as Record<string, unknown>)}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}
