import CommandDemo from './CommandDemo';
import DemoNote from '@/components/DemoNote';

export const metadata = { title: 'Command Center' };

export default function Command() {
  return (
    <main className="wrap">
      <header className="intro">
        <h1>Command Center</h1>
        <p>My operating system for the year: goals break down into daily tasks and habits, and a weekly review closes the loop. It all lives in Notion, with a Claude app on top.</p>
      </header>
      <DemoNote />
      <CommandDemo />
    </main>
  );
}
