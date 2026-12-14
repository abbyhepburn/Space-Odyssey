import React from 'react';
import './ControlsGuide.css';

const actions = [
  ['Steer / tilt', 'A / D', '← / →'],
  ['Jump', 'Space', 'I'],
  ['Duck (hold)', 'C', 'K'],
  ['Shake', 'Q', 'U'],
  ['Flick up', 'R', 'P'],
  ['Press', 'E or Enter', 'O'],
];

export default function ControlsGuide({back, close, error}) {
  return <div className="help-layer">
    <section className="help-card controls-guide" role="dialog" aria-modal="true" aria-label="Controls">
      <button className="close" onClick={close} aria-label="Close controls">×</button>
      <h2>One keyboard · Two players</h2>
      <h3>Spaceflight</h3>
      <p><strong>P1 · Pilot</strong> — Enter to launch. W or F to fly forward, S to reverse (↑ / ↓ also work). A / D to turn. E or Enter to select.</p>
      <p><strong>P2 · Stabilizer</strong> — J / L or ← / → to level the ship.</p>
      <table>
        <thead><tr><th>Minigames</th><th>Player 1</th><th>Player 2</th></tr></thead>
        <tbody>{actions.map(([action,p1,p2])=><tr key={action}>
          <th scope="row">{action}</th><td><kbd>{p1}</kbd></td><td><kbd>{p2}</kbd></td>
        </tr>)}</tbody>
      </table>
      <h3>Motion remotes</h3>
      <p>P1 flies with the stick and clicks to select. P2 tilts left or right to level the ship. In challenges, tilt up to jump and push the stick forward to duck. Follow the cues to steer, tilt, shake, flick up or press.</p>
      {error&&<small>{error}</small>}
      <button className="big-button" onClick={close}>{back}</button>
    </section>
  </div>;
}
