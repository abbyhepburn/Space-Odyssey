import React,{useState} from 'react';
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
  const [mode,setMode]=useState('Keyboard');
  const keyboard=mode==='Keyboard';
  return <div className="help-layer">
    <section className="help-card controls-guide" role="dialog" aria-modal="true" aria-label="Controls">
      <button className="close" onClick={close} aria-label="Close controls">×</button>
      <h2>Controls</h2>
      <div role="tablist" aria-label="Control type" className="guide-tabs">
        {['Keyboard','Joystick'].map(name=><button key={name} id={'tab-'+name}
          role="tab" aria-selected={mode===name} aria-controls="guide-panel"
          tabIndex={mode===name?0:-1} onClick={()=>setMode(name)}
          onKeyDown={e=>{
            if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
            e.preventDefault();
            const next=e.key==='Home'?'Keyboard':e.key==='End'?'Joystick':keyboard?'Joystick':'Keyboard';
            setMode(next);
            document.getElementById('tab-'+next).focus();
          }}>{name}</button>)}
      </div>
      <div role="tabpanel" id="guide-panel" aria-labelledby={'tab-'+mode}>
      {keyboard?<>
      <h3>Spaceflight</h3>
      <p><strong>P1 · Pilot</strong> — Enter to launch. W or F to fly forward, S to reverse (↑ / ↓ also work). A / D to turn. E or Enter to select.</p>
      <p><strong>P2 · Stabilizer</strong> — J / L or ← / → to level the ship.</p>
      <table>
        <thead><tr><th>Minigames</th><th>Player 1</th><th>Player 2</th></tr></thead>
        <tbody>{actions.map(([action,p1,p2])=><tr key={action}>
          <th scope="row">{action}</th><td><kbd>{p1}</kbd></td><td><kbd>{p2}</kbd></td>
        </tr>)}</tbody>
      </table>
      </>:<>
        <h3>Spaceflight</h3>
        <p><strong>P1 · Pilot</strong> — Push forward to fly, pull back to reverse and move left or right to turn. Click the stick to launch or select a destination.</p>
        <p><strong>P2 · Stabilizer</strong> — Tilt the remote left or right to keep the ship level.</p>
        <table>
          <thead><tr><th>Minigames</th><th>Both players</th></tr></thead>
          <tbody>{[
            ['Steer','Move the stick left or right'],
            ['Tilt','Tilt the remote left or right'],
            ['Jump','Tilt the remote up'],
            ['Duck','Hold the stick forward'],
            ['Shake','Shake the remote'],
            ['Flick up','Flick the remote upward'],
            ['Press','Click the stick']
          ].map(([action,move])=><tr key={action}><th scope="row">{action}</th><td>{move}</td></tr>)}</tbody>
        </table>
      </>}
      </div>
      {error&&<small>{error}</small>}
      <button className="big-button" onClick={close}>{back}</button>
    </section>
  </div>;
}
