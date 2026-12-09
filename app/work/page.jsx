import { redirect } from 'next/navigation';

// Work now lives on the homepage.
export default function Work() {
  redirect('/#experience');
}
