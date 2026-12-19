import { useState } from 'react';
import { ArrowRight, Eye, Plus, RotateCcw, Undo2 } from 'lucide-react';

interface SimulatorProps {
  onInteract: () => void;
}

const MAX_STACK_CAP = 5;

export function StackQueueSimulator({ onInteract }: SimulatorProps) {
  const [queue, setQueue] = useState<string[]>(['Ayub', 'Reno', 'Budi']);
  const [stack, setStack] = useState<string[]>(['Transaksi-KA01', 'Transaksi-KA02']);
  const [customerInput, setCustomerInput] = useState('Citra');
  const [stackInput, setStackInput] = useState('Transaksi-KA03');
  const [peekedQueue, setPeekedQueue] = useState(false);
  const [peekedStack, setPeekedStack] = useState(false);
  const [log, setLog] = useState<string>(
    'Uji Queue (FIFO) untuk melayani antrean dari depan, Stack (LIFO) untuk riwayat transaksi, atau gunakan tombol "Layani → Masuk Riwayat" untuk melihat integrasi keduanya.'
  );

  const handleEnqueue = () => {
    const name = customerInput.trim();
    if (!name) return;
    onInteract();
    setQueue((prev) => [...prev, name]);
    setPeekedQueue(false);
    setCustomerInput('');
    setLog(`Queue.add("${name}"): Masuk ke ujung belakang (REAR / Tail).`);
  };

  const handleDequeueOnly = () => {
    onInteract();
    setPeekedQueue(false);
    if (queue.length === 0) {
      setLog('Queue.poll() → null (Antrean kosong! Aman tanpa NoSuchElementException).');
      return;
    }
    const [first, ...rest] = queue;
    setQueue(rest);
    setLog(`Queue.poll() → "${first}" keluar dari ujung depan (FRONT / Head) sesuai prinsip FIFO.`);
  };

  const handleServeToHistory = () => {
    onInteract();
    setPeekedQueue(false);
    setPeekedStack(false);
    if (queue.length === 0) {
      setLog('Antrean kosong! Tambahkan pelanggan ke Queue terlebih dahulu.');
      return;
    }
    if (stack.length >= MAX_STACK_CAP) {
      setLog(`Stack Riwayat penuh (kapasitas maksimum ${MAX_STACK_CAP}). Lakukan pop() atau Undo terlebih dahulu.`);
      return;
    }
    const [served, ...rest] = queue;
    const txLabel = `Order-${served}`;
    setQueue(rest);
    setStack((prev) => [...prev, txLabel]);
    setLog(
      `Alur Terpadu: "${served}" dilayani dari FRONT Queue (poll) lalu dicatat ke TOP Stack (push "${txLabel}").`
    );
  };

  const handlePushStack = () => {
    const item = stackInput.trim();
    if (!item) return;
    onInteract();
    setPeekedStack(false);
    if (stack.length >= MAX_STACK_CAP) {
      setLog(`isFull() == true! Stack penuh (kapasitas ${MAX_STACK_CAP}). Tidak bisa push("${item}").`);
      return;
    }
    setStack((prev) => [...prev, item]);
    setStackInput('');
    setLog(`Stack.push("${item}"): Ditambahkan ke posisi paling atas (TOP, indeks ${stack.length}).`);
  };

  const handleUndoPop = () => {
    onInteract();
    setPeekedStack(false);
    if (stack.length === 0) {
      setLog('isEmpty() == true! Tidak ada riwayat transaksi untuk di-pop().');
      return;
    }
    const topItem = stack[stack.length - 1];
    setStack((prev) => prev.slice(0, -1));
    if (topItem.startsWith('Order-')) {
      const customerName = topItem.replace('Order-', '');
      setQueue((prev) => [...prev, customerName]);
      setLog(
        `Undo LIFO: Stack.pop() membatalkan "${topItem}" dari TOP dan mengembalikan "${customerName}" ke antrean Queue.`
      );
    } else {
      setLog(`Stack.pop() → "${topItem}" dihapus dari posisi TOP sesuai prinsip LIFO.`);
    }
  };

  const handleReset = () => {
    setQueue(['Ayub', 'Reno', 'Budi']);
    setStack(['Transaksi-KA01', 'Transaksi-KA02']);
    setCustomerInput('Citra');
    setStackInput('Transaksi-KA03');
    setPeekedQueue(false);
    setPeekedStack(false);
    setLog('Queue dan Stack dikembalikan ke kondisi awal modul.');
  };

  return (
    <div className="space-y-6">
      {/* Two-Column Interactive Visualizers */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Queue (FIFO) Stage */}
        <div className="lg:col-span-7 bg-app-surface border border-app-border rounded-xl p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-app-ink">Queue — Antrean FIFO</h3>
                <p className="text-xs text-app-muted">
                  Masuk dari REAR (kanan) · Keluar dari FRONT (kiri) · Ukuran:{' '}
                  <strong className="font-mono text-app-ink tabular-nums">{queue.length}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onInteract();
                  setPeekedQueue(true);
                  setLog(
                    queue.length > 0
                      ? `Queue.peek() → "${queue[0]}" (hanya melihat elemen FRONT tanpa menghapusnya).`
                      : 'Queue.peek() → null (Queue kosong).'
                  );
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-app-border text-xs font-medium text-app-brand hover:bg-app-hover cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" /> peek()
              </button>
            </div>

            {/* Visual Queue Pipe */}
            <div className="bg-app-elevated border border-app-border rounded-lg p-5 overflow-x-auto">
              <div className="flex items-center justify-between text-[11px] font-mono font-bold mb-2">
                <span className="text-app-accent">← DEQUEUE (FRONT / HEAD)</span>
                <span className="text-app-brand">ENQUEUE (REAR / TAIL) ←</span>
              </div>

              {queue.length === 0 ? (
                <div className="py-6 text-center font-mono text-sm text-app-muted">
                  [ Antrean Kosong — isEmpty() == true ]
                </div>
              ) : (
                <div className="flex items-center gap-2 min-w-max py-2">
                  {queue.map((person, idx) => {
                    const isFront = idx === 0;
                    const isRear = idx === queue.length - 1;
                    return (
                      <div key={`${person}-${idx}`} className="flex items-center gap-2">
                        <div
                          className={`px-4 py-3 rounded-lg border-2 font-mono text-sm font-semibold transition-all duration-200 ${
                            isFront
                              ? peekedQueue
                                ? 'border-[#D97706] bg-app-accent-soft text-app-ink ring-2 ring-amber-200'
                                : 'border-[#D97706] bg-app-surface text-app-ink'
                              : isRear
                                ? 'border-app-brand bg-app-elevated/40 text-app-ink'
                                : 'border-app-brand bg-app-surface text-app-ink'
                          }`}
                        >
                          <div>{person}</div>
                          <div className="text-[10px] font-normal text-app-muted mt-0.5">
                            {isFront && isRear
                              ? 'FRONT & REAR'
                              : isFront
                                ? 'FRONT'
                                : isRear
                                  ? 'REAR'
                                  : `Pos #${idx + 1}`}
                          </div>
                        </div>
                        {idx < queue.length - 1 && (
                          <ArrowRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Queue Controls */}
          <div className="space-y-3 pt-3 border-t border-app-border">
            <div className="flex gap-2">
              <input
                type="text"
                value={customerInput}
                onChange={(e) => setCustomerInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleEnqueue()}
                className="flex-1 px-3 py-2 rounded-lg border border-app-border font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                placeholder="Nama pelanggan..."
              />
              <button
                type="button"
                onClick={handleEnqueue}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-app-primary hover:bg-app-primary-hover text-white text-xs font-medium whitespace-nowrap cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Enqueue (add)
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleDequeueOnly}
                className="py-2.5 px-3 rounded-lg border border-app-border bg-app-elevated hover:bg-app-surface text-app-ink text-xs font-medium cursor-pointer"
              >
                Dequeue (poll)
              </button>
              <button
                type="button"
                onClick={handleServeToHistory}
                className="py-2.5 px-3 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-medium cursor-pointer"
              >
                Layani (poll) → Catat ke Stack (push)
              </button>
            </div>
          </div>
        </div>

        {/* Stack (LIFO) Stage */}
        <div className="lg:col-span-5 bg-app-surface border border-app-border rounded-xl p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-app-ink">Stack — Riwayat LIFO</h3>
                <p className="text-xs text-app-muted tabular-nums">
                  top = <strong className="font-mono text-app-ink">{stack.length - 1}</strong> ·
                  Kapasitas: <strong className="font-mono text-app-ink">{stack.length}/{MAX_STACK_CAP}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onInteract();
                  setPeekedStack(true);
                  setLog(
                    stack.length > 0
                      ? `Stack.peek() → "${stack[stack.length - 1]}" (melihat TOP tanpa menghapus).`
                      : 'Stack kosong! Memanggil peek() pada Stack kosong melempar EmptyStackException.'
                  );
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-app-border text-xs font-medium text-app-brand hover:bg-app-hover cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" /> peek()
              </button>
            </div>

            {/* Vertical Stack Container */}
            <div className="bg-app-elevated border border-app-border rounded-lg p-4 min-h-[220px] flex flex-col justify-end gap-2">
              {stack.length === 0 ? (
                <div className="text-center my-auto font-mono text-sm text-app-muted">
                  Stack Kosong (top = -1)
                </div>
              ) : (
                [...stack].reverse().map((item, revIdx) => {
                  const actualIdx = stack.length - 1 - revIdx;
                  const isTop = revIdx === 0;
                  return (
                    <div
                      key={`${item}-${actualIdx}`}
                      className={`px-4 py-2.5 rounded-lg border-2 flex items-center justify-between font-mono text-xs font-semibold transition-all duration-200 ${
                        isTop
                          ? peekedStack
                            ? 'border-[#D97706] bg-app-accent-soft text-app-ink ring-2 ring-amber-200'
                            : 'border-app-brand bg-app-primary text-white'
                          : 'border-app-border-strong bg-app-surface text-app-ink'
                      }`}
                    >
                      <span>{item}</span>
                      <span className={isTop && !peekedStack ? 'text-amber-300' : 'text-app-muted'}>
                        {isTop ? `TOP [${actualIdx}]` : `[${actualIdx}]`}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Stack Controls */}
          <div className="space-y-3 pt-3 border-t border-app-border">
            <div className="flex gap-2">
              <input
                type="text"
                value={stackInput}
                onChange={(e) => setStackInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handlePushStack()}
                className="flex-1 px-3 py-2 rounded-lg border border-app-border font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                placeholder="ID transaksi..."
              />
              <button
                type="button"
                onClick={handlePushStack}
                className="px-4 py-2 rounded-lg bg-app-primary hover:bg-app-primary-hover text-white text-xs font-medium whitespace-nowrap cursor-pointer"
              >
                push()
              </button>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleUndoPop}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border border-app-danger-border bg-app-danger-soft hover:bg-red-100 text-app-danger text-xs font-medium cursor-pointer"
              >
                <Undo2 className="w-3.5 h-3.5" /> Undo / pop()
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border border-app-border text-app-muted hover:text-app-ink text-xs font-medium cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Shared Log */}
      <div className="bg-app-surface border border-app-border rounded-xl p-4 text-sm">
        <span className="font-semibold text-app-brand mr-2">Status Operasi:</span>
        <span className="text-app-body">{log}</span>
      </div>
    </div>
  );
}
