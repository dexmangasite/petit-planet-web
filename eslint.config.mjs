export default [
 {ignores:['app.js','node_modules/**']},
 {files:['**/*.js','**/*.mjs','**/*.cjs'],rules:{
 'no-unreachable':'error','no-dupe-args':'error','no-dupe-keys':'error','no-duplicate-case':'error',
 'no-invalid-regexp':'error','no-unsafe-finally':'error','no-const-assign':'error','no-func-assign':'error',
 'no-import-assign':'error','no-self-assign':'error','no-new-symbol':'error','no-obj-calls':'error'
 }}
]