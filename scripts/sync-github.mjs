import {readFile,writeFile} from 'node:fs/promises';
const file=new URL('../src/data/github.json',import.meta.url),allow=new Set(JSON.parse(await readFile(new URL('../src/data/github-allowlist.json',import.meta.url),'utf8')).map(x=>x.toLowerCase()));
const old=JSON.parse(await readFile(file,'utf8'));
const request=async path=>{const res=await fetch('https://api.github.com'+path,{headers:{Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','User-Agent':'PixelGig-static-build'},signal:AbortSignal.timeout(10000)});if(!res.ok)throw Error('GitHub '+res.status);return res.json();};
try{
 let publicRepos=[];for(let page=1;page<=10;page++){const list=await request('/users/pixelgig/repos?type=owner&per_page=100&page='+page);if(!Array.isArray(list))throw Error('Invalid repo data');publicRepos.push(...list);if(list.length<100)break;}
 const repos=publicRepos.filter(r=>r.private===false&&r.owner?.login?.toLowerCase()==='pixelgig'&&allow.has(r.name.toLowerCase())).map(r=>({name:r.name,description:r.description||'',language:r.language||null,stars:r.stargazers_count,forks:r.forks_count,updatedAt:r.pushed_at,archived:r.archived,url:r.html_url,release:null})).sort((a,b)=>a.name.localeCompare(b.name));
 const previous=new Map(old.repositories.map(r=>[r.name,r]));
 await Promise.all(repos.map(async r=>{try{const list=await request('/repos/pixelgig/'+encodeURIComponent(r.name)+'/releases?per_page=5');const rel=list.find(x=>!x.draft&&!x.prerelease);if(rel)r.release={name:rel.name||rel.tag_name,url:rel.html_url,date:rel.published_at};}catch{r.release=previous.get(r.name)?.release||null;}}));
 let commits=old.commits||[];try{commits=(await request('/repos/pixelgig/pixelgig/commits?per_page=8')).map(c=>({sha:c.sha.slice(0,7),message:c.commit.message.split('\n')[0],date:c.commit.committer.date,url:c.html_url}));}catch{}
 // Compare metadata without timestamp to avoid empty scheduled commits.
 const stable=JSON.stringify({repositories:repos,commits}), prior=JSON.stringify({repositories:old.repositories,commits:old.commits||[]});
 if(stable!==prior||!old.syncedAt){await writeFile(file,JSON.stringify({syncedAt:new Date().toISOString(),repositories:repos,commits},null,2)+'\n');}
 console.log('GitHub public allowlisted repositories:',repos.length,'(total public discovered:',publicRepos.filter(r=>r.private===false).length+')');
}catch(err){console.warn('GitHub sync unavailable; using committed snapshot:',err.message);}
