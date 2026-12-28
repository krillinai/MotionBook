import {fileURLToPath} from 'node:url';

// The CLI bundles this entry for Node. Share the same source and React instance on the web.
export default {
  resolve:{alias:[
    {find:/^\.\/\.build\/library\.mjs$/,replacement:fileURLToPath(new URL('./plannerLibrary.ts',import.meta.url))},
  ]},
};
