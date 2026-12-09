export default function DemoNote({ children }) {
  return (
    <div className="demonote">
      <b>Demo</b>
      <span>{children || 'Sample data only. My real version runs privately on my own Notion workspace.'}</span>
    </div>
  );
}
