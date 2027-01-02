import {mkdir,writeFile} from 'node:fs/promises';
import {dirname} from 'node:path';
const revision='7b651b0ce743e799275fdd41c7b69e1ed9e2cfbc'; // openaa-ui 0.26.0
const privacyRevision = '4b3e63fcea580cd19aa519b025e6a854a591e895'; // content-only privacy policy; keep existing UI revision
for(const path of ['sites.json','about.json','privacy.json','tokens.css','header.css','footer.css','layout.css','controls.css','content.css','navigation.css','feedback.css','toast.js','floating-navigation.css','floating-navigation.js','scripts/actions.js','scripts/install.js','install.css','icons/grid.svg','icons/share.svg','subnav.css','dialog.css','dialog.js','lightbox.css','lightbox.js','progress.css','progress.js']){
 const response=await fetch('https://raw.githubusercontent.com/alititi-jackie/openaa-ui/'+(path === 'privacy.json' ? privacyRevision : revision)+'/'+path);
 if(!response.ok)throw Error('OpenAA UI sync: '+path);
 const bytes=Buffer.from(await response.arrayBuffer());
 const dest=path==='sites.json'?'src/config/openaa-sites.json':path==='about.json'?'src/config/openaa-about.json':path==='privacy.json'?'src/config/openaa-privacy.json':'public/openaa-ui/'+path;
 await mkdir(dirname(dest),{recursive:true});await writeFile(dest,bytes);
}
