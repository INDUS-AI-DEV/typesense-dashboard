import React from 'react';

import { useEffect, useState } from 'react';
import { useTypesense } from '../context/TypesenseContext';
export default function KeysPage(){
  const { client } = useTypesense();
  const [keys,setKeys]=useState<any[]>([]); const [show,setShow]=useState(false); const [err,setErr]=useState<string|null>(null);
  useEffect(()=>{ if(!client) return; client.keys().retrieve().then((r:any)=>setKeys(r.keys||r)).catch(e=>setErr(String(e))); },[client]);
  if(!client) return <div>Configure Typesense in Settings.</div>;
  if(err) return <div className="text-red-500">{err}</div>;
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold flex items-center gap-3">API Keys <button className="text-xs underline" onClick={()=>setShow(s=>!s)}>{show?'hide':'show'} values</button></h1>
      <pre className="bg-gray-100 dark:bg-gray-800 p-2 rounded text-xs overflow-auto">{JSON.stringify(keys,(k,v)=>(k==='value'&&!show?'***':v),2)}</pre>
    </div>
  );
}
