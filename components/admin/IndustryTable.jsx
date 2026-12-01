'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Pencil, Trash2, ArrowUp, ArrowDown, ExternalLink } from 'lucide-react';

export default function IndustryTable({ initialIndustries }) {
  const router = useRouter();
  const [industries, setIndustries] = useState(initialIndustries);
  const [deletingId, setDeletingId] = useState(null);
  const [movingId, setMovingId] = useState(null);

  async function handleDelete(id) {
    if (!confirm('Delete this industry and its page? This cannot be undone.')) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/industries/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      setIndustries((list) => list.filter((item) => item.id !== id));
      router.refresh();
    } catch {
      alert('Could not delete this industry. Try again.');
    } finally {
      setDeletingId(null);
    }
  }

  async function handleMove(item, direction) {
    setMovingId(item.id);
    try {
      const res = await fetch('/api/industries/reorder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: item.id, direction })
      });
      if (!res.ok) throw new Error('Move failed');

      setIndustries((list) => {
        const index = list.findIndex((x) => x.id === item.id);
        const neighbour = direction === 'up' ? index - 1 : index + 1;
        if (neighbour < 0 || neighbour >= list.length) return list;
        const copy = [...list];
        [copy[index], copy[neighbour]] = [copy[neighbour], copy[index]];
        return copy;
      });
      router.refresh();
    } catch {
      alert('Could not change the order. Try again.');
    } finally {
      setMovingId(null);
    }
  }

  if (industries.length === 0) {
    return <p className="text-slate-500 text-sm">No industries yet — add your first one.</p>;
  }

  return (
    <div className="card overflow-x-auto">
      <table className="admin-table w-full text-sm">
        <thead>
          <tr className="text-left text-slate-400 border-b border-slate-100">
            <th className="pb-3 font-semibold">Order</th>
            <th className="pb-3 font-semibold">Picture</th>
            <th className="pb-3 font-semibold">Name</th>
            <th className="pb-3 font-semibold">Page address</th>
            <th className="pb-3 font-semibold">Status</th>
            <th className="pb-3 font-semibold"></th>
          </tr>
        </thead>
        <tbody>
          {industries.map((item, index) => {
            const thumb = item.cardImage || item.heroImage;
            return (
              <tr key={item.id} className="border-b border-slate-50 last:border-0">
                <td data-label="Order" className="py-3">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleMove(item, 'up')}
                      disabled={index === 0 || movingId !== null}
                      aria-label={`Move ${item.name} up`}
                      className="text-slate-400 hover:text-brand disabled:opacity-30 disabled:hover:text-slate-400"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMove(item, 'down')}
                      disabled={index === industries.length - 1 || movingId !== null}
                      aria-label={`Move ${item.name} down`}
                      className="text-slate-400 hover:text-brand disabled:opacity-30 disabled:hover:text-slate-400"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                  </div>
                </td>
                <td data-label="Picture" className="py-3">
                  {thumb ? (
                    <img src={thumb} alt="" className="w-14 h-10 object-cover rounded border border-slate-100" />
                  ) : (
                    <span className="text-slate-300">—</span>
                  )}
                </td>
                <td data-label="Name" className="py-3 font-medium text-brand-navy">{item.name}</td>
                <td data-label="Page address" className="py-3 text-slate-400">/industries/{item.slug}</td>
                <td data-label="Status" className="py-3">
                  {item.isActive ? (
                    <span className="text-xs font-semibold px-2 py-1 rounded-full bg-green-50 text-green-600">Live</span>
                  ) : (
                    <span className="text-xs font-semibold px-2 py-1 rounded-full bg-slate-100 text-slate-500">Hidden</span>
                  )}
                </td>
                <td data-label="" className="py-3 text-right">
                  <div className="flex items-center justify-end gap-3">
                    {item.isActive && (
                      <a
                        href={`/industries/${item.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="View page"
                        className="text-slate-400 hover:text-brand"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    <Link href={`/admin/industries/${item.id}/edit`} aria-label="Edit" className="text-slate-400 hover:text-brand">
                      <Pencil className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => handleDelete(item.id)}
                      disabled={deletingId === item.id}
                      aria-label="Delete"
                      className="text-slate-400 hover:text-red-500 disabled:opacity-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
