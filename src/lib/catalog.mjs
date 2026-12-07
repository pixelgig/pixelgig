import {projects,projectDetails} from '../data/projects.mjs';
import github from '../data/github.json' with {type:'json'};
export {github};
export const catalog=projects.map(p=>{const details=projectDetails[p.id]||{};return {...p,details,github:github.repositories.find(r=>r.name.toLowerCase()===(details.repo||'').toLowerCase())||null};});
export const getProject=id=>catalog.find(p=>p.id===id);
