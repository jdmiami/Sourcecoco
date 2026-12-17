// Runtime of the finished takes. The offsets in the long master stay fixed.
export const packingDuration=cold=>(cold?180:141)/30
// The field recording starts 90 ms before the latch clicks in the master.
export const latchTime=cold=>cold?5.78:4.48
export function packingSound(t,cold){
 return t<3.29?t:t+7.91-latchTime(cold)
}
