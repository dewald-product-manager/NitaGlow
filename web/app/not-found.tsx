import type { Metadata } from 'next';
import Link from 'next/link';
import { Masthead } from '@/components/Masthead';

export const metadata: Metadata = {
  title: 'Page not found | Oribi',
  description: 'This page has moved or no longer exists.',
};

export default function NotFound() {
  return (
    <Masthead
      label="Page not found"
      title={<>This page has <em>moved on.</em></>}
      lede="The link may be out of date. The farm, the market data and the team are all one click away."
      actions={<><Link className="btn btn-primary" href="/">Back to the beginning</Link> <Link className="btn btn-ghost" href="/flagship">See the Okahandja farm</Link></>}
    />
  );
}
