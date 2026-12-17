// 16-bit PCM RIFF, mono. The microphone samples stay unprocessed.
export function wav(samples,rate){
 const n=samples.length,b=new ArrayBuffer(44+2*n),d=new DataView(b)
 function text(i,s){for(const c of s)d.setUint8(i++,c.charCodeAt(0))}
 const u=(i,v)=>d.setUint32(i,v,true),w=(i,v)=>d.setUint16(i,v,true)
 text(0,'RIFF');u(4,36+n*2);text(8,'WAVEfmt ');u(16,16);w(20,1);w(22,1);u(24,rate);u(28,rate*2);w(32,2);w(34,16);text(36,'data');u(40,n*2)
 for(let i=0;i<n;i++)d.setInt16(44+2*i,Math.round(Math.max(-1,Math.min(1,samples[i]))*32767),true)
 return new Blob([b],{type:'audio/wav'})
}
