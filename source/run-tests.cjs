const esbuild=require('esbuild')
const path=require('node:path')
const vm=require('node:vm')
for(const entry of ['film-boundary.test.mjs','hinge.test.mjs','barrow.test.mjs','physics.test.mjs','portions.test.mjs','saw.test.mjs','transfer.test.mjs','choreography.test.mjs','refinement.test.mjs','drive-path.test.mjs','places.test.mjs','segments.test.mjs','sample.test.mjs','circuit.test.mjs']){
  const bundle=esbuild.buildSync({
    entryPoints:[path.join(__dirname,entry)],
    write:false,bundle:true,platform:'node',format:'cjs',
    nodePaths:(process.env.NODE_PATH||'').split(path.delimiter).filter(Boolean)
  })
  vm.runInThisContext('(function(require){'+bundle.outputFiles[0].text+'\n})',{filename:entry})(require)
}
