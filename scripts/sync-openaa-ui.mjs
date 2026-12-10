import {mkdir,writeFile} from 'node:fs/promises';
import {dirname} from 'node:path';
const revision='7fba4484dbc71f25091b64096803eb71720e1990';
for(const path of ['sites.json','tokens.css','header.css','footer.css','layout.css','controls.css','content.css','navigation.css','feedback.css','toast.js','floating-navigation.css','floating-navigation.js','scripts/actions.js','scripts/install.js','install.css','icons/grid.svg','icons/share.svg']){
 const response=await fetch('https://raw.githubusercontent.com/alititi-jackie/openaa-ui/'+revision+'/'+path);
 if(!response.ok)throw Error('OpenAA UI sync: '+path);
 const bytes=Buffer.from(await response.arrayBuffer());
 const dest=path==='sites.json'?'src/config/openaa-sites.json':'public/openaa-ui/'+path;
 await mkdir(dirname(dest),{recursive:true});await writeFile(dest,bytes);
}
