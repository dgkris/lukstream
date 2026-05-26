import * as esbuild from 'esbuild'

await esbuild.build({
  entryPoints: ['src/index.js'],
  bundle: true,
  minify: true,
  outfile: 'dist/lukstream-widget.min.js',
  format: 'iife',
  globalName: 'LukstreamWidget',
  target: ['es2017'],
  define: { 'process.env.NODE_ENV': '"production"' },
})

console.log('Widget built: dist/lukstream-widget.min.js')
