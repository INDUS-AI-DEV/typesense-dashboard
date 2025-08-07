import React from 'react';
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useTypesense } from '../context/TypesenseContext';
export default function SynonymsPage(){
  const { name } = useParams();
  const { client } = useTypesense();
  const [items,setItems]=useState<any[]>([]);
  useEffect(()=>{ if(!client||!name) return; client.collections(name).synonyms().retrieve().then((r:any)=>setItems(r.synonyms||r)).catch(()=>setItems([])); },[client,name]);
  if(!client) return <div>Configure Typesense</div>;
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Synonyms – {name}</h1>
      <pre className="bg-gray-100 dark:bg-gray-800 p-2 rounded text-xs overflow-auto">{JSON.stringify(items,null,2)}</pre>
    </div>
  );
}
