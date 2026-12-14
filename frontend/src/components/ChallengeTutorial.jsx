import React from 'react';
import MovementDemo,{keyLabels} from './MovementDemo';
const labels={JUMP:'Jump',DUCK:'Duck',FLICK:'Flick upward',SHAKE:'Shake',STEER:'Steer',TILT:'Tilt',PRESS:'Press'};
export default function ChallengeTutorial({game:g,status,send}){
 const art=g.planet==='SATURN'?'saturn-expedition.jpg':g.planet==='EARTH'?'earth-orbit.jpg':['MARS','VENUS','MERCURY'].includes(g.planet)?'orange-frontier.jpg':'asteroid-nebula.jpg';
 return <section className="challenge-tutorial" style={{'--mission-art':`url('/art/${art}')`}}>
  <header><span>{g.planet} · 15 SECONDS · PLAYER VS PLAYER</span><h1>{g.mission.name}</h1><p>{g.mission.briefing}</p></header>
  <div className="tutorial-moves">{g.mission.movements.map(({control,instruction})=>(
    <article key={control}>
      <MovementDemo action={control}/>
      <div>
        <h2>{labels[control]}</h2>
        <div className="tutorial-keys">{keyLabels[control]?.map((key,i)=>(
          <span key={i}>P{i+1} {control==='DUCK'?'hold ':''}<kbd>{key}</kbd></span>
        ))}</div>
        <p>{instruction}</p>
      </div>
    </article>
  ))}</div>
  <aside className="tutorial-fact"><b>DISCOVER {g.planet}</b><p>{g.education?.fact}</p></aside>
  <p className="tutorial-tip">Share one keyboard or use your motion remotes.</p>
  <footer><div><button onClick={()=>send('FLIGHT,REGENERATE')}>Different game ↻</button><button onClick={()=>send('FLIGHT,SURFACE_GAME')}>{['MERCURY','VENUS','EARTH','MARS'].includes(g.planet)?'Play ground game':g.planet==='SATURN'?'Play ring course':'Play orbital game'}</button><button onClick={()=>send('FLIGHT,EXPLORE')}>Leave planet ↗</button></div><button className="tutorial-start" onClick={()=>send('FLIGHT,P1,SELECT')}>START CHALLENGE <small>P1 · ENTER, E OR JOYSTICK BUTTON</small></button></footer>
  <small className="tutorial-source">{g.source}</small>
 </section>;
}
