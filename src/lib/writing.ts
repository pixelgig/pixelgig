import {getCollection} from 'astro:content';
export async function published(){return (await getCollection('writing',e=>!e.data.draft)).sort((a,b)=>b.data.date.getTime()-a.data.date.getTime());}
export const articleUrl=(id:string)=>'/journal/'+id+'/';