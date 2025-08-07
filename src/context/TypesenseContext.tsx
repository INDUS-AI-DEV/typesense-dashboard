import React, { createContext, useContext, useMemo, useState } from 'react';
import Typesense from 'typesense';

type Cfg = { host: string; port: string; protocol: 'http'|'https'; apiKey: string; };
interface TypesenseCtx { client: Typesense.Client | null; cfg: Cfg | null; setCfg: (c: Cfg)=>void; }
const Ctx = createContext<TypesenseCtx|undefined>(undefined);

export const TypesenseProvider: React.FC<{children:React.ReactNode}> = ({children}) => {
  const [cfg, setCfgState] = useState<Cfg|null>(()=>{ const raw=localStorage.getItem('ts_cfg'); return raw?JSON.parse(raw):null; });
  const client = useMemo(()=> cfg? new Typesense.Client({ nodes:[{host:cfg.host,port:Number(cfg.port),protocol:cfg.protocol}], apiKey:cfg.apiKey, connectionTimeoutSeconds:5 }): null ,[cfg]);
  const setCfg = (c: Cfg)=>{ setCfgState(c); localStorage.setItem('ts_cfg', JSON.stringify(c)); };
  return <Ctx.Provider value={{client,cfg,setCfg}}>{children}</Ctx.Provider>;
};
export const useTypesense = ()=>{ const ctx=useContext(Ctx); if(!ctx) throw new Error('useTypesense outside provider'); return ctx; };
