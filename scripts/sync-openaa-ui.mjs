import {mkdir,writeFile} from 'node:fs/promises';
import {dirname} from 'node:path';
const revision='cf8b88f5d239e1bea18afd741db2f33c71b789d1'; // openaa-ui 0.25.0
for(const path of ['sites.json','about.json','tokens.css','header.css','footer.css','layout.css','controls.css','content.css','navigation.css','feedback.css','toast.js','floating-navigation.css','floating-navigation.js','scripts/actions.js','scripts/install.js','install.css','icons/grid.svg','icons/share.svg','subnav.css','dialog.css','dialog.js','lightbox.css','lightbox.js','progress.css','progress.js']){
 const response=await fetch('https://raw.githubusercontent.com/alititi-jackie/openaa-ui/'+revision+'/'+path);
 if(!response.ok)throw Error('OpenAA UI sync: '+path);
 const bytes=Buffer.from(await response.arrayBuffer());
 const dest=path==='sites.json'?'src/config/openaa-sites.json':path==='about.json'?'src/config/openaa-about.json':'public/openaa-ui/'+path;
 await mkdir(dirname(dest),{recursive:true});await writeFile(dest,bytes);
}
