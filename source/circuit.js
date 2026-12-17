import cues from './cues.json'
// The truck covers exactly 24 m in 100 frames at 7.2 m/s.
// Time is unwrapped in the order state and local to the clip in the decoder.
export const circuitFrames=100
export const circuit=circuitFrames/30
export const departureTime=Math.round((cues.arrival-cues.drive)*30)/30
export function nextExit(t){
 const laps=Math.max(0,Math.ceil((t-departureTime)/circuit-1e-9))
 return Math.max(t,departureTime+laps*circuit)
}
export function roadSound(t){
 return t<departureTime?t:departureTime-circuit+(t-departureTime)%circuit
}
export function mediaDelta(current,reference,loop,duration){
 const elapsed=current-reference
 if(loop&&elapsed<-.5*duration)return elapsed+duration
 return Math.max(0,elapsed)
}
