import {mkdir,writeFile} from 'node:fs/promises';
import {dirname} from 'node:path';
const revision='271679ef3049ca990d5f5027c4ff890a2559221f';
for(const path of ['sites.json','tokens.css','header.css','footer.css','floating-navigation.css','floating-navigation.js','scripts/actions.js','icons/grid.svg','icons/share.svg']){
 const response=await fetch('https://raw.githubusercontent.com/alititi-jackie/openaa-ui/'+revision+'/'+path);
 if(!response.ok)throw Error('OpenAA UI sync: '+path);
 const bytes=Buffer.from(await response.arrayBuffer());
 const dest=path==='sites.json'?'src/config/openaa-sites.json':'public/openaa-ui/'+path;
 await mkdir(dirname(dest),{recursive:true});await writeFile(dest,bytes);
}
