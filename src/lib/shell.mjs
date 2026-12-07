import {projects,profile,projectDetails} from '../data/projects.mjs';
import {github,catalog} from './catalog.mjs';
import {calculate} from './calculator.mjs';
export const help={
help:'Show available commands',whoami:'Show profile',about:'About PixelGig',ls:'List virtual directories or files',cd:'Change virtual directory',pwd:'Current virtual path',projects:'List projects',open:'Open a live project or repository by ID',github:'Open GitHub profile',repos:'List public GitHub repository metadata',skills:'Interests and technologies',blog:'List published content',lab:'List planned experiments',tools:'List utilities',contact:'Public GitHub link',neofetch:'Show shell information',theme:'Set theme: dark, light, amber, matrix, violet',themes:'List themes',history:'Show local history',clear:'Clear output',exit:'Return to portfolio',echo:'Print text',welcome:'Show welcome text',cat:'Read virtual file: about.txt, projects.json, github.json or project ID',tree:'Show virtual tree',find:'Search projects and published writing',man:'Describe a command',git:'git log — public portfolio commits',releases:'Show public stable releases',curl:'Read approved local metadata: github.json or project ID',calc:'Calculate arithmetic, e.g. calc (2+3)*4',fortune:'Show a development tip',matrix:'Start local Matrix animation',snake:'Play local Snake',2048:'Play local 2048',alias:'Define a local shortcut, e.g. alias p projects',download:'Download public favicon.svg',crt:'Toggle optional CRT style'};
export const commands=Object.keys(help),dirs=['home','projects','lab','journal','tools','about','notes','changelog','opensource'];
export const themes=['dark','light','amber','matrix','violet'];
const tips=['Small, reversible changes are easier to test.','Keep private data out of public repositories.','Measure performance before optimizing.','Make the keyboard path as useful as the mouse path.'];
const line=(p)=>p.id+' — '+p.name+' ['+p.status+']';
function readVirtual(arg,state){const name=arg.replace(/^\.\//,'').replace(/^~\//,'').replace(/^projects\//,'').replace(/\.json$/,'');if(name==='about.txt')return profile.bio+'\n'+profile.tagline;if(name==='projects')return projects.map(line).join('\n');if(name==='github')return JSON.stringify(github.repositories,null,2);const p=catalog.find(x=>x.id===name);if(p)return p.name+'\n'+p.details.summary+'\nFeatures: '+(p.details.features||[]).join('; ')+'\nLimitations: '+(p.details.limits||[]).join('; ');const e=state.index?.find(x=>x.url===arg||x.url==='/journal/'+arg.replace(/\.md$/,'')+'/');return e?e.title+'\n'+e.text:null;}
export function complete(raw,state={}){const [cmd,...rest]=raw.trimStart().split(/\s+/);if(!rest.length)return [...commands,...Object.keys(state.aliases||{})].filter(x=>x.startsWith(cmd));const prefix=rest.join(' '),options=cmd==='cd'?dirs:cmd==='theme'?themes:cmd==='man'?commands:['open','cat','curl'].includes(cmd)?[...projects.map(p=>p.id),...(cmd==='open'?[]:['about.txt','projects.json','github.json'])]:[];return options.filter(x=>x.startsWith(prefix)).map(x=>cmd+' '+x);}
export function execute(raw,state){let [cmd,...args]=raw.trim().split(/\s+/);cmd=cmd.toLowerCase();let arg=args.join(' ');if(Object.hasOwn(state.aliases||{},cmd)){const replacement=state.aliases[cmd].split(/\s+/);cmd=replacement.shift();arg=[...replacement,...args].join(' ');}
switch(cmd){
case 'help':return {text:Object.entries(help).map(([k,v])=>k.padEnd(10)+' '+v).join('\n')};
case 'man':return {text:help[arg]?arg+' — '+help[arg]:'Unknown command. Try help.'};
case 'whoami':case 'about':return {text:profile.name+' — '+profile.bio};
case 'welcome':return {text:profile.tagline+'\nType help to explore.'};
case 'ls':{const dir=arg||state.cwd;return {text:dir==='projects'?projects.map(p=>p.id+'/').join('  '):dir==='journal'||dir==='notes'?(state.index||[]).filter(x=>['article','note','changelog'].includes(x.kind)).map(x=>x.url.split('/').filter(Boolean).pop()+'.md').join('\n')||'Content index unavailable':dirs.join('/  ')+'/\nabout.txt  projects.json  github.json'};}
case 'tree':return {text:'~/\n├── about.txt\n├── projects/\n'+projects.map(p=>'│   ├── '+p.id+'/').join('\n')+'\n├── journal/\n├── notes/\n├── tools/\n└── github.json'};
case 'pwd':return {text:'~/'+state.cwd};
case 'cd':{let dest=arg.replace(/^~\//,'').replace(/\/$/,'');if(!dest||dest==='~'||dest==='..')dest='home';return dirs.includes(dest)?{cwd:dest,text:'~/'+dest}:{text:'Directory not found: '+arg};}
case 'projects':return {text:projects.map(line).join('\n')};
case 'open':{const p=projects.find(p=>p.id===arg.toLowerCase());return p?.url?{text:'Open '+p.name,url:p.url}: {text:p?'Project is planned; no public URL yet.':'Unknown project. Try projects.'};}
case 'cat':case 'curl':{const result=readVirtual(arg,state);return {text:result??'Virtual file not found. No arbitrary network or file access.'};}
case 'find':{if(!arg)return {text:'Usage: find <keyword>'};const q=arg.toLowerCase(),index=state.index||[];const matches=index.filter(x=>(x.title+' '+x.description+' '+x.text).toLowerCase().includes(q));return {text:matches.length?matches.map(x=>x.kind+' / '+x.title+' — '+x.url).join('\n'):projects.filter(p=>(p.name+' '+p.description).toLowerCase().includes(q)).map(line).join('\n')||'No matches.'};}
case 'github':case 'contact':return {text:'GitHub profile',url:profile.github};
case 'repos':return {text:github.repositories.length?github.repositories.map(r=>r.name+' · '+(r.language||'language unknown')+' · '+r.stars+' stars · '+r.forks+' forks').join('\n'):'GitHub metadata not available yet.',url:profile.github};
case 'git':return {text:arg==='log'?(github.commits||[]).map(c=>c.sha+' '+c.message+' ['+c.date.slice(0,10)+']').join('\n')||'Public commit snapshot unavailable.':'Usage: git log'};
case 'releases':return {text:github.repositories.filter(r=>r.release).map(r=>r.name+' — '+r.release.name+' ('+r.release.url+')').join('\n')||'No stable releases in available metadata.'};
case 'skills':return {text:'Web development · browser utilities · open-source exploration'};
case 'blog':return {text:(state.index||[]).filter(x=>['article','note','changelog'].includes(x.kind)).map(x=>x.title+' — '+x.url+'\nUse cat '+x.url+' to read here.').join('\n')||'Writing index unavailable.'};
case 'lab':return {text:projects.filter(p=>p.status==='Planned').map(p=>p.name+' — '+p.description).join('\n')};
case 'tools':return {text:projects.filter(p=>p.category==='Utility').map(p=>p.id+' — '+p.name).join('\n')};
case 'neofetch':return {text:'PixelGig Web\nShell: PixelShell 0.3\nHosting: Cloudflare Pages\nMode: simulated browser shell\nBudget: ₹0/month target'};
case 'themes':return {text:themes.join(' · ')};
case 'theme':return themes.includes(arg)?{theme:arg,text:'Theme: '+arg}:{text:'Usage: theme '+themes.join('|')};
case 'history':return {text:state.history.join('\n')};
case 'clear':return {clear:true};
case 'exit':return {navigate:'/'};
case 'echo':return {text:arg};
case 'calc':try{return {text:String(calculate(arg))}}catch(e){return {text:e.message}}
case 'fortune':return {text:tips[Math.floor(Math.random()*tips.length)]};
case 'alias':{if(!arg)return {text:Object.entries(state.aliases||{}).map(([a,v])=>a+' = '+v).join('\n')||'No aliases.'};const [key,...value]=arg.split(/\s+/);if(!/^[a-z][a-z0-9_-]{0,23}$/.test(key)||commands.includes(key)||!commands.includes(value[0])||value[0]==='alias')return {text:'Usage: alias <new-name> <existing-command> [arguments]'};return {alias:{key,value:value.join(' ')},text:key+' = '+value.join(' ')};}
case 'download':return arg==='favicon.svg'?{text:'Download public PixelGig icon',url:'/favicon.svg',download:true}:{text:'Usage: download favicon.svg'};
case 'crt':return {crt:true,text:'CRT effect toggled.'};
case 'matrix':case 'snake':case '2048':return {game:cmd,text:'Launching '+cmd+' locally.'};
case '':return {text:''};
default:return {text:'Command not found: '+cmd+'. Try help.'};}}
