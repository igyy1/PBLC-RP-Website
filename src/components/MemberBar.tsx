import { useEffect, useState } from 'react';
import { content } from '../data/content';

const { goal, lastKnown, show } = content.members;
const invite = content.site.links.discord.split('/').filter(Boolean).pop();
const format = (n: number) => n.toLocaleString('en-GB');

/** Progress towards the member goal. Discord publishes the count with the public invitation, so no key is needed. */
export function MemberBar() {
  const [count, setCount] = useState(lastKnown);

  useEffect(() => {
    if (!show) return;
    const abort = new AbortController();
    const load = () => {
      if (document.hidden) return;
      fetch(`https://discord.com/api/v10/invites/${invite}?with_counts=true`, { signal: abort.signal })
        .then((r) => (r.ok ? r.json() : null))
        .then((j: { approximate_member_count?: number } | null) => { if (j?.approximate_member_count) setCount(j.approximate_member_count); })
        .catch(() => {}); // Offline or blocked: the last saved number stays.
    };
    load();
    const timer = setInterval(load, 5 * 60_000);
    return () => { abort.abort(); clearInterval(timer); };
  }, []);

  if (!show) return null;
  const percent = Math.min(100, Math.floor((count / goal) * 100));
  return (
    <div className="members">
      <p><strong>{format(count)}</strong> members</p>
      <p>Goal {format(goal)}</p>
      <div className="members__bar" role="progressbar" aria-label="Progress to the member goal" aria-valuemin={0} aria-valuemax={goal} aria-valuenow={Math.min(count, goal)} aria-valuetext={`${format(count)} of ${format(goal)} members, ${percent}%`}>
        <span style={{ transform: `scaleX(${Math.min(1, count / goal)})` }} />
      </div>
      <p className="members__percent" aria-hidden="true">{percent}%</p>
    </div>
  );
}
