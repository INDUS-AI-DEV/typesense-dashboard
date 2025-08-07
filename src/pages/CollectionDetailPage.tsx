import React from 'react';
import { useParams } from 'react-router-dom';
import { useEffect, useState, useMemo } from 'react';
import { useTypesense } from '../context/TypesenseContext';
import { Table } from '../components/Table';
import { ColumnDef, ColumnFiltersState, SortingState } from '@tanstack/react-table';
import { DocEditorDialog } from '../components/dialogs/DocEditorDialog';
import { BulkImportDialog } from '../components/dialogs/BulkImportDialog';
import { ChartCard } from '../components/ChartCard';
import { Trash2, Edit, PlusCircle, Upload } from 'lucide-react';

export default function CollectionDetailPage() {
  const { name } = useParams();
  const { client } = useTypesense();
  const [schema, setSchema] = useState<any>(null);
  const [docs, setDocs] = useState<any[]>([]);
  const [q, setQ] = useState('*');
  const [queryBy, setQueryBy] = useState('name');
  const [page, setPage] = useState(1);
  const perPage = 20;
  const [editorOpen,setEditorOpen]=useState(false);
  const [bulkOpen,setBulkOpen]=useState(false);
  const [currentDoc,setCurrentDoc]=useState<any>(null);
  const [facetData,setFacetData]=useState<{[k:string]:{name:string;value:number}[]}>({});
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [sorting, setSorting] = useState<SortingState>([]);

  const loadDocs = async () => {
    if (!client || !name) return;
    const res = await client.collections(name).documents().search({ q, query_by: queryBy, per_page: perPage, page });
    setDocs(res.hits?.map((h: any) => h.document) || []);
  };

  const loadFacets = async()=>{
    if(!client || !name) return;
    const facetFields = schema?.fields?.filter((f:any)=>f.facet).map((f:any)=>f.name).slice(0,2) || [];
    if(facetFields.length===0) return;
    const res = await client.collections(name).documents().search({ q:'*', query_by: schema.fields.filter((f:any)=>f.type==='string').map((f:any)=>f.name).slice(0,1).join(','), facet_by: facetFields.join(',') , per_page:1});
    const map: any = {};
    (res.facet_counts||[]).forEach((fc:any)=>{
      map[fc.field_name] = fc.counts.map((c:any)=>({name:c.value, value:c.count}));
    });
    setFacetData(map);
  };

  useEffect(() => { if (client && name){ client.collections(name).retrieve().then(setSchema); } }, [client, name]);
  useEffect(() => { loadDocs(); }, [page]); // eslint-disable-line
  useEffect(()=>{ if(schema) loadFacets(); }, [schema]);

  const cols: ColumnDef<any>[] = useMemo(()=>{
    // Add values for facet fields for dropdowns
    const fieldsWithValues = (schema?.fields||[]).map((f:any)=>{
      if (f.facet && facetData && facetData[f.name]) {
        return { ...f, values: facetData[f.name].map((v:any)=>v.name) };
      }
      return f;
    });
    const base = fieldsWithValues.map((f:any)=>({
      header: f.name,
      accessorKey: f.name,
      enableColumnFilter: true,
      cell: ({ getValue }:any)=>{
        const v=getValue();
        if(Array.isArray(v)) return v.join(', ');
        if(typeof v==='object' && v!==null) return JSON.stringify(v);
        return String(v??'');
      }
    }));
    base.push({
      header: 'Actions',
      id: 'actions',
      cell: ({ row }:any)=>{
        const d=row.original;
        return (
          <div className="flex gap-2">
            <button title="Edit" onClick={()=>{setCurrentDoc(d);setEditorOpen(true);}} className="text-blue-600"><Edit className="w-4 h-4"/></button>
            <button title="Delete" onClick={()=>handleDelete(d)} className="text-red-600"><Trash2 className="w-4 h-4"/></button>
          </div>
        );
      }
    });
    return base as ColumnDef<any>[];
  },[schema, facetData]);

  async function handleSave(doc:any){
    if(!client || !name) return;
    await client.collections(name).documents().upsert(doc);
    await loadDocs();
  }

  async function handleDelete(doc:any){
    if(!client || !name) return;
    const pkField = schema.fields[0].name;
    const pkVal = doc[pkField];
    if(!pkVal){ alert('Cannot find primary key field value'); return; }
    if(!confirm('Delete this document?')) return;
    await client.collections(name).documents(pkVal).delete();
    await loadDocs();
  }

  async function handleBulkImport(ndjson:string){
    if(!client || !name) return;
    const cfg = client.configuration;
    const node = cfg.nodes[0];
    const url = `${node.protocol}://${node.host}:${node.port}/collections/${name}/documents/import?action=upsert`;
    const res = await fetch(url, { method:'POST', headers:{ 'X-TYPESENSE-API-KEY': cfg.apiKey, 'Content-Type':'text/plain'}, body: ndjson});
    if(!res.ok){ throw new Error(await res.text()); }
    await loadDocs();
  }

  if (!client) return <div>Please configure Typesense in Settings.</div>;
  if (!schema) return <div>Loading schema…</div>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold flex items-center gap-3">{name}
        <button onClick={()=>{setCurrentDoc({});setEditorOpen(true);}} className="text-blue-600 text-sm flex items-center gap-1"><PlusCircle className="w-4 h-4"/> New</button>
        <button onClick={()=>setBulkOpen(true)} className="text-sm flex items-center gap-1"><Upload className="w-4 h-4"/> Bulk</button>
      </h1>

      <section className="space-y-2">
        <h2 className="font-semibold">Schema</h2>
        <pre className="bg-gray-100 dark:bg-gray-800 p-2 rounded text-xs overflow-auto max-h-48">{JSON.stringify(schema, null, 2)}</pre>
      </section>

      <form onSubmit={e => { e.preventDefault(); setPage(1); loadDocs(); }} className="flex flex-wrap gap-2 text-sm mb-2">
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="q" className="border px-2 py-1 rounded flex-1" />
        <input value={queryBy} onChange={e=>setQueryBy(e.target.value)} placeholder="query_by" className="border px-2 py-1 rounded" />
        <button type="submit" className="px-3 py-1 rounded bg-blue-600 text-white">Search</button>
      </form>
      <div className="overflow-x-auto overflow-y-auto bg-white dark:bg-gray-900 rounded border border-gray-200 dark:border-gray-800" style={{height: '50vh', minHeight:0}}>
        <Table
          columns={cols}
          data={docs}
        />
      </div>
      <div className="flex gap-2 mt-2 text-sm">
        <button disabled={page===1} onClick={()=>setPage(p=>p-1)} className="px-2 py-1 border rounded disabled:opacity-50">Prev</button>
        <span>Page {page}</span>
        <button onClick={()=>setPage(p=>p+1)} className="px-2 py-1 border rounded">Next</button>
      </div>

      {Object.keys(facetData).length>0 && (
        <section className="space-y-3">
          <h2 className="font-semibold">Facets</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {Object.entries(facetData).map(([field,data])=> (
              <ChartCard key={field} title={`Facet: ${field}`} data={data} type={data.length>8?'bar':'pie'} />
            ))}
          </div>
        </section>
      )}

      <DocEditorDialog open={editorOpen} onOpenChange={setEditorOpen} initialDoc={currentDoc||{}} title={currentDoc?'Edit Document':'New Document'} onSave={handleSave} />
      <BulkImportDialog open={bulkOpen} onOpenChange={setBulkOpen} onImport={handleBulkImport} />
    </div>
  );
}
