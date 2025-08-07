import React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { useState } from 'react';

export const BulkImportDialog: React.FC<{open:boolean; onOpenChange:(v:boolean)=>void; onImport:(ndjson:string)=>Promise<void>}> = ({open,onOpenChange,onImport})=>{
  const [text,setText]=useState('');
  const [err,setErr]=useState<string|null>(null);
  const [loading,setLoading]=useState(false);
  const go = async()=>{
    try{ setErr(null); setLoading(true); await onImport(text); onOpenChange(false);}catch(e:any){setErr(String(e));}finally{setLoading(false);} };
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-gray-900 p-4 rounded shadow max-w-2xl w-full max-h-[80vh] overflow-auto text-sm">
          <Dialog.Title className="text-lg font-semibold mb-2">Bulk Import (NDJSON)</Dialog.Title>
          <textarea value={text} onChange={e=>setText(e.target.value)} placeholder={"{\"id\":1}\n{\"id\":2}"} className="w-full h-80 border rounded p-2 font-mono text-xs" />
          {err && <p className="text-red-500 text-xs mt-1">{err}</p>}
          <div className="mt-3 flex justify-end gap-2 text-sm">
            <Dialog.Close asChild><button className="px-3 py-1 border rounded">Cancel</button></Dialog.Close>
            <button disabled={loading} onClick={go} className="px-3 py-1 rounded bg-blue-600 text-white">{loading?'Importing...':'Import'}</button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
