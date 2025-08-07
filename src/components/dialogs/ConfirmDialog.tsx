import React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { useState } from 'react';

export const ConfirmDialog: React.FC<{open:boolean; onOpenChange:(v:boolean)=>void; title:string; description:string; onConfirm:()=>Promise<void>}> = ({open,onOpenChange,title,description,onConfirm})=>{
  const [loading,setLoading]=useState(false);
  async function go(){ setLoading(true); await onConfirm(); setLoading(false); onOpenChange(false);} 
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-gray-900 p-4 rounded shadow max-w-md w-full text-sm">
          <Dialog.Title className="text-lg font-semibold mb-2">{title}</Dialog.Title>
          <p className="mb-4 text-gray-600 dark:text-gray-300 text-sm">{description}</p>
          <div className="flex justify-end gap-2">
            <Dialog.Close asChild><button className="px-3 py-1 border rounded">Cancel</button></Dialog.Close>
            <button disabled={loading} onClick={go} className="px-3 py-1 rounded bg-red-600 text-white">{loading?'Deleting...':'Delete'}</button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
