import {mkdir,writeFile} from 'node:fs/promises';
import {dirname} from 'node:path';
const revision='75a6506902b2ea72c5ddf177ef868cd3d54c8c15';
for(const path of ['sites.json','tokens.css','header.css','footer.css','floating-navigation.css','floating-navigation.js','scripts/actions.js','icons/grid.svg','icons/share.svg']){
 const response=await fetch('https://raw.githubusercontent.com/alititi-jackie/openaa-ui/'+revision+'/'+path);
 if(!response.ok)throw Error('OpenAA UI sync: '+path);
 const bytes=Buffer.from(await response.arrayBuffer());
 const dest=path==='sites.json'?'src/config/openaa-sites.json':'public/openaa-ui/'+path;
 await mkdir(dirname(dest),{recursive:true});await writeFile(dest,bytes);
}
