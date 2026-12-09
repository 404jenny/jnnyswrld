'use client';
import { useState } from 'react';
import { command } from '@/lib/demo-data';

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export default function CommandDemo() {
  const [tasks, setTasks] = useState(command.tasks);
  const [log, setLog] = useState(command.habitLog);
  const done = tasks.filter((t) => t.done).length;

  const flipTask = (id) => setTasks((ts) => ts.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const flipHabit = (h, d) => setLog((l) => l.map((row, i) => (i === h ? row.map((v, j) => (j === d ? !v : v)) : row)));

  return (
    <div className="dash">
      <section className="panel">
        <h4>2027 goals</h4>
        <ul className="plain goals">
          {command.goals.map((g) => (
            <li key={g.name}>
              <div className="gl"><span>{g.name}</span><span className="muted">{g.area} · {g.progress}%</span></div>
              <div className="bar"><i style={{ width: `${g.progress}%` }} /></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel">
        <h4>Today <span className="muted">· {done}/{tasks.length} done</span></h4>
        <ul className="plain checks">
          {tasks.map((t) => (
            <li key={t.id}>
              <label>
                <input type="checkbox" checked={t.done} onChange={() => flipTask(t.id)} />
                <span className={t.done ? 'struck' : ''}>{t.text}</span>
                <span className="chip">{t.goal}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel">
        <h4>Habits this week</h4>
        <table className="habits">
          <thead><tr><th />{DAYS.map((d, i) => <th key={i}>{d}</th>)}</tr></thead>
          <tbody>
            {command.habits.map((h, hi) => (
              <tr key={h}>
                <th scope="row">{h}</th>
                {log[hi].map((v, di) => (
                  <td key={di}>
                    <button className="dot" aria-pressed={v} aria-label={`${h} day ${di + 1}`} onClick={() => flipHabit(hi, di)} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="panel">
        <h4>Weekly review</h4>
        <div className="review">
          <div><b>Wins</b><ul>{command.review.wins.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div><b>Lessons</b><ul>{command.review.lessons.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div><b>Next week</b><ul>{command.review.next.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
      </section>
    </div>
  );
}
