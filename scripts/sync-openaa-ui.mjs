import {mkdir,writeFile} from 'node:fs/promises';
import {dirname} from 'node:path';
const revision='84b10f97db1feb29d2d15611664a17e33d974b88';
for(const path of ['sites.json','tokens.css','header.css','footer.css','floating-navigation.css','floating-navigation.js','scripts/actions.js','icons/grid.svg','icons/share.svg']){
 const response=await fetch('https://raw.githubusercontent.com/alititi-jackie/openaa-ui/'+revision+'/'+path);
 if(!response.ok)throw Error('OpenAA UI sync: '+path);
 const bytes=Buffer.from(await response.arrayBuffer());
 const dest=path==='sites.json'?'src/config/openaa-sites.json':'public/openaa-ui/'+path;
 await mkdir(dirname(dest),{recursive:true});await writeFile(dest,bytes);
}
