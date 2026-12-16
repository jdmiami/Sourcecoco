import {ramp} from './scenery.js'

// Modelled internal volume at the original height is 73.825 mL.
export const cupScale=Math.sqrt(88.72059/73.8249)

// Cup-only motion. Keep the steel upright during the lift, tilt above
// the shot, and land before the pitcher starts moving again.
export function tasteMotion(t,n){
 const lift=ramp(t,.58,2.04)-ramp(t,2.85,4.09)
 const arc=4*lift*(1-lift)
 const tap=Math.max(0,1-((t-4.12)/.03)**2)
 return {
   x:(.173+.014*n)*lift-.036*arc,
   y:lift*(.418+.007*n)+.00082*tap,
   z:.06*lift+.015*arc,
   twist:.18*lift+.045*arc*(n-1),
   roll:.026*arc+.71*(ramp(t,2.04,2.4)-ramp(t,2.58,2.85))
 }
}
