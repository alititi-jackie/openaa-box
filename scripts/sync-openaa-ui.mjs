import {mkdir,writeFile} from 'node:fs/promises';
import {dirname} from 'node:path';
const revision='78ab4aec02c18c3bc46161b0d58d45519c1eaec2'; // openaa-ui 0.24.1
for(const path of ['sites.json','tokens.css','header.css','footer.css','layout.css','controls.css','content.css','navigation.css','feedback.css','toast.js','floating-navigation.css','floating-navigation.js','scripts/actions.js','scripts/install.js','install.css','icons/grid.svg','icons/share.svg','subnav.css','dialog.css','dialog.js','lightbox.css','lightbox.js','progress.css','progress.js']){
 const response=await fetch('https://raw.githubusercontent.com/alititi-jackie/openaa-ui/'+revision+'/'+path);
 if(!response.ok)throw Error('OpenAA UI sync: '+path);
 const bytes=Buffer.from(await response.arrayBuffer());
 const dest=path==='sites.json'?'src/config/openaa-sites.json':'public/openaa-ui/'+path;
 await mkdir(dirname(dest),{recursive:true});await writeFile(dest,bytes);
}
