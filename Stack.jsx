import React from 'react'

// A family of parallel curves wrapping a trefoil in three dimensions.
function filament(i){
 const a=i*Math.PI/72
 const points=[]
 for(let j=0;j<=480;j++){
  const t=j*Math.PI/240
  const r=146+62*Math.cos(3*t)+48*Math.cos(a+t*3)
  const z=74*Math.sin(3*t)+48*Math.sin(a+3*t)
  const x=r*Math.cos(2*t-.42), y=r*Math.sin(2*t-.42)
  points.push(Math.round(300+x*1.07)+','+Math.round(300+y*.93+z*.45))
 }
 return <polyline key={i} points={points.join(' ')} opacity={.52+.35*Math.sin(a*2)}/>
}
const lines=Array.from({length:144},(_,i)=>filament(i))
export default function Sculpture(){
 return <svg className="art" viewBox="0 0 600 600" aria-hidden="true">
  <defs><linearGradient id="blue" x1="0" y1="0" x2=".82" y2="1">
   <stop stopColor="#162fff"/><stop offset=".24" stopColor="#438eff"/><stop offset=".39" stopColor="#b0e2ff"/><stop offset=".52" stopColor="#2159ff"/><stop offset=".72" stopColor="#122ce2"/><stop offset=".9" stopColor="#789fff"/><stop offset="1" stopColor="#414fff"/>
  </linearGradient></defs>
  <g fill="none" stroke="url(#blue)" strokeWidth=".85">{lines}</g>
 </svg>
}
