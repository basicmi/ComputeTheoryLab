import {literature,evidenceKinds} from '../../data/literature.mjs';
export const stances=['支持','反驳','限制','背景'];
export const readingStates=['未读','阅读中','已读','待复核'];
export function sourceURL(s){return s.doi?'https://doi.org/'+s.doi:''}
export function validateCitation(p,x){if(!literature.some(s=>s.id===x.sourceId))throw Error('未知文献');if(!['hypotheses','experiments','evidence'].includes(x.kind)||!p[x.kind]?.some(i=>i.id===x.itemId))throw Error('请选择有效研究条目');if(!stances.includes(x.stance)||!evidenceKinds.includes(x.evidenceKind))throw Error('无效证据分类');if(typeof x.note!=='string'||!x.note.trim())throw Error('请记录引用位置、论证及局限');return {sourceId:x.sourceId,kind:x.kind,itemId:x.itemId,stance:x.stance,evidenceKind:x.evidenceKind,note:x.note.trim()}}
export function addCitation(p,x){const c=validateCitation(p,x);return [...(p.citations||[]),c].filter((v,i,a)=>a.findIndex(w=>JSON.stringify(w)===JSON.stringify(v))===i)}
export function cleanCitations(p,items){return (Array.isArray(items)?items:[]).flatMap(x=>{try{return [validateCitation(p,x)]}catch{return []}})}
export function readingRecord(raw){return {status:readingStates.includes(raw?.status)?raw.status:'未读',note:typeof raw?.note==='string'?raw.note:''}}
