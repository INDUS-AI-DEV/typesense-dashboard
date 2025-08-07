import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTypesense } from '../context/TypesenseContext';

const schema = z.object({ host:z.string().min(1), port:z.string().min(1), protocol:z.enum(['http','https']), apiKey:z.string().min(1) });
type FormVals = z.infer<typeof schema>;

export default function SettingsPage(){
  const { cfg, setCfg } = useTypesense();
  const { register, handleSubmit, formState:{errors} } = useForm<FormVals>({ resolver:zodResolver(schema), defaultValues: cfg || {host:'localhost',port:'8108',protocol:'http',apiKey:''} });
  const onSubmit = (vals:FormVals)=>setCfg(vals);
  return (
    <div className="max-w-lg space-y-4">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 text-sm">
        <div><label className="block mb-1">Host</label><input {...register('host')} className="border px-2 py-1 rounded w-full" />{errors.host && <p className="text-red-500 text-xs">{errors.host.message}</p>}</div>
        <div><label className="block mb-1">Port</label><input {...register('port')} className="border px-2 py-1 rounded w-full" />{errors.port && <p className="text-red-500 text-xs">{errors.port.message}</p>}</div>
        <div><label className="block mb-1">Protocol</label><select {...register('protocol')} className="border px-2 py-1 rounded w-full"><option value="http">http</option><option value="https">https</option></select></div>
        <div><label className="block mb-1">API Key</label><input type="password" {...register('apiKey')} className="border px-2 py-1 rounded w-full" />{errors.apiKey && <p className="text-red-500 text-xs">{errors.apiKey.message}</p>}</div>
        <button type="submit" className="px-3 py-1 rounded bg-blue-600 text-white">Save</button>
      </form>
    </div>
  );
}
