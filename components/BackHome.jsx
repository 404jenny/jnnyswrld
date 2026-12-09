import Link from 'next/link';

export default function BackHome() {
  return <Link href="/#portals" className="backhome"><span aria-hidden="true">←</span> Back to home</Link>;
}
