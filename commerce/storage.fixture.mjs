// An in-memory stand-in for D1, for tests only.
import {DatabaseSync} from 'node:sqlite'
import fs from 'node:fs'
export function storage(){
 const sql=new DatabaseSync(':memory:')
 sql.exec(fs.readFileSync(new URL('schema.sql',import.meta.url),'utf8'))
 const bind=(s,...v)=>{
  const stmt=sql.prepare(s)
  const args=()=>/\?\d/.test(s)?[Object.fromEntries(v.map((value,i)=>['?'+(i+1),value]))]:v
  return {bind:(...w)=>bind(s,...w),first:async()=>stmt.get(...args()),run:async()=>({meta:stmt.run(...args())}),all:async()=>({results:stmt.all(...args())})}
 }
 return {prepare:bind,batch:async stmts=>{
  sql.exec('BEGIN IMMEDIATE')
  try{const ret=[];for(const x of stmts)ret.push(await x.run());sql.exec('COMMIT');return ret}
  catch(e){sql.exec('ROLLBACK');throw e}
 }}
}
