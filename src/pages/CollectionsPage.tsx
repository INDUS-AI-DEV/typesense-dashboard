import React from 'react';
import { useEffect, useState } from 'react';
import { useTypesense } from '../context/TypesenseContext';
import { Link } from 'react-router-dom';
import { Table } from '../components/Table';
import { ColumnDef } from '@tanstack/react-table';

interface CollectionRow { name: string; num_documents: number; created_at: number; }
export default function CollectionsPage() {
  const { client } = useTypesense();
  const [rows, setRows] = useState<CollectionRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    if (!client) return;
    setLoading(true);
    client.collections().retrieve()
      .then((cols: any[]) => setRows(cols))
      .catch((e: any) => setError(String(e)))
      .finally(() => setLoading(false));
  }, [client]);
  const cols: ColumnDef<CollectionRow>[] = [
    { header: 'Name', accessorKey: 'name', cell: ({ getValue }) => <Link className="text-blue-600" to={`/collections/${getValue<string>()}`}>{getValue<string>()}</Link> },
    { header: '# Docs', accessorKey: 'num_documents' },
    { header: 'Created', accessorKey: 'created_at', cell: ({ getValue }) => new Date((getValue<number>()||0)*1000).toLocaleString() },
  ];
  if (!client) return <div>Please configure Typesense in Settings.</div>;
  if (loading) return <div>Loading…</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Collections</h1>
      <Table columns={cols} data={rows} />
    </div>
  );
}
