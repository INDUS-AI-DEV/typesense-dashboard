import React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { useState } from 'react';
import { clsx } from 'clsx';

interface Props {
  open: boolean;
  onOpenChange: (v:boolean)=>void;
  initialDoc: any;
  title: string;
  onSave: (doc:any)=>Promise<void>;
}

export const DocEditorDialog: React.FC<Props> = ({open,onOpenChange,initialDoc,title,onSave})=>{
  const [text,setText] = useState(()=>JSON.stringify(initialDoc, null, 2));
  const [err,setErr] = useState<string|null>(null);
  const [saving,setSaving]=useState(false);
  const save = async()=>{
    try{
      setErr(null); setSaving(true);
      const obj = JSON.parse(text);
      await onSave(obj);
      onOpenChange(false);
    }catch(e:any){ setErr(String(e)); }
    finally{ setSaving(false); }
  };
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-gray-900 p-4 rounded shadow max-w-2xl w-full max-h-[80vh] overflow-auto text-sm">
          <Dialog.Title className="text-lg font-semibold mb-2">{title}</Dialog.Title>
          <textarea value={text} onChange={e=>setText(e.target.value)} className="w-full h-80 border rounded p-2 font-mono text-xs" />
          {err && <p className="text-red-500 text-xs mt-1">{err}</p>}
          <div className="mt-3 flex justify-end gap-2 text-sm">
            <Dialog.Close asChild><button className="px-3 py-1 border rounded">Cancel</button></Dialog.Close>
            <button disabled={saving} onClick={save} className={clsx('px-3 py-1 rounded text-white', saving?'bg-gray-400':'bg-blue-600')}>{saving?'Saving...':'Save'}</button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
