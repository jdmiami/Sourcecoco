class VoiceCapture extends AudioWorkletProcessor{
 constructor(){
  super()
  this.max=sampleRate*30
  this.buf=new Float32Array(this.max)
  this.i=0
  this.port.onmessage=()=>this.finish()
 }
 finish(){
  if(!this.buf)return
  const samples=this.buf.slice(0,this.i)
  this.buf=null
  this.port.postMessage(samples,[samples.buffer])
 }
 process(inputs){
  if(!this.buf)return false
  const channel=inputs[0][0]
  if(channel){
   const frame=channel.subarray(0,this.max-this.i)
   this.buf.set(frame,this.i)
   this.i+=frame.length
   if(this.i>=this.max)this.finish()
  }
  return !!this.buf
 }
}
registerProcessor('voice-capture',VoiceCapture)
