import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Eye, Lock, ShieldCheck, XCircle } from 'lucide-react';

interface SimulatorProps {
  onInteract: () => void;
}

type GenericsTab = 'type-safety' | 'wildcard' | 'enum';
type JavaType = 'String' | 'Integer' | 'Double';

interface CargoItem {
  label: string;
  value: string;
  type: JavaType;
}

const CARGO_PRESETS: CargoItem[] = [
  { label: 'Muatan Teks', value: '"Sapi"', type: 'String' },
  { label: 'Kode Tiket', value: '"KA-001"', type: 'String' },
  { label: 'Jumlah Penumpang', value: '100', type: 'Integer' },
  { label: 'Nomor Booking', value: '1002', type: 'Integer' },
  { label: 'Berat Kargo (kg)', value: '45.5', type: 'Double' },
];

const ENUM_VALUES = ['FOOD', 'BEVERAGE', 'DESSERT'] as const;

export function GenericsSimulator({ onInteract }: SimulatorProps) {
  const [mode, setMode] = useState<GenericsTab>('type-safety');

  // Mode 1: Object vs Generics<T>
  const [useGenerics, setUseGenerics] = useState(true);
  const [declaredType, setDeclaredType] = useState<JavaType>('String');
  const [storedCargo, setStoredCargo] = useState<CargoItem | null>(CARGO_PRESETS[0]);
  const [castTarget, setCastTarget] = useState<JavaType>('Integer');
  const [statusLog, setStatusLog] = useState<{
    kind: 'success' | 'compile-error' | 'runtime-crash' | 'info';
    title: string;
    detail: string;
  }>({
    kind: 'info',
    title: 'Siap Diuji',
    detail: 'Pilih tipe gerbong, muatkan data, lalu coba ambil data untuk melihat perbandingan Compile-Time vs Runtime.',
  });

  // Mode 2: Wildcard<?> Get & Put
  const [wildcardWagonType, setWildcardWagonType] = useState<JavaType>('String');
  const [wildcardResult, setWildcardResult] = useState<{
    kind: 'success' | 'compile-error' | 'info';
    title: string;
    detail: string;
  }>({
    kind: 'info',
    title: 'Inspektor Stasiun Aktif',
    detail: 'Uji operasi GET (baca) dan PUT (tulis) pada parameter method inspectWagon(Wagon<?> w).',
  });

  // Mode 3: Enum Guard
  const [enumUseString, setEnumUseString] = useState(false);
  const [freeInput, setFreeInput] = useState('makanan');
  const [selectedEnum, setSelectedEnum] = useState<(typeof ENUM_VALUES)[number]>('FOOD');
  const [enumResult, setEnumResult] = useState<{
    kind: 'success' | 'error' | 'info';
    title: string;
    detail: string;
  }>({
    kind: 'info',
    title: 'Pilih atau Masukkan Kategori',
    detail: 'Bandingkan keamanan input Enum FoodCategory dengan String bebas yang rentan salah ketik.',
  });

  const handleLoadCargo = (item: CargoItem) => {
    onInteract();
    if (useGenerics && item.type !== declaredType) {
      setStatusLog({
        kind: 'compile-error',
        title: 'Compile-Time Error — Ditolak Compiler',
        detail: `ModernWagon<${declaredType}> hanya menerima tipe ${declaredType}. Memasukkan ${item.value} (${item.type}) dicegah sebelum program sempat dijalankan.`,
      });
      return;
    }

    setStoredCargo(item);
    setStatusLog({
      kind: 'success',
      title: useGenerics ? 'Muatan Tersimpan Aman' : 'Muatan Masuk sebagai Object',
      detail: useGenerics
        ? `wagon.setCargo(${item.value}) valid karena bertipe ${declaredType}. Tidak perlu casting saat mengambilnya nanti.`
        : `oldWagon.setCargo(${item.value}) diterima karena tipe Object menampung apa saja — tetapi compiler tidak mencatat bahwa isinya ${item.type}.`,
    });
  };

  const handleRetrieveCargo = () => {
    onInteract();
    if (!storedCargo) {
      setStatusLog({
        kind: 'info',
        title: 'Gerbong Masih Kosong',
        detail: 'Masukkan satu muatan terlebih dahulu sebelum mengambil data dari gerbong.',
      });
      return;
    }

    if (useGenerics) {
      setStatusLog({
        kind: 'success',
        title: `Berhasil Diambil sebagai ${declaredType} (Tanpa Casting)`,
        detail: `${declaredType} content = wagon.getCargo(); → Menghasilkan ${storedCargo.value} dengan jaminan 100% Type Safety.`,
      });
    } else {
      if (castTarget === storedCargo.type) {
        setStatusLog({
          kind: 'success',
          title: `Casting Manual (${castTarget}) Kebetulan Cocok`,
          detail: `${castTarget} hasil = (${castTarget}) oldWagon.getCargo(); berhasil kali ini karena programmer kebetulan ingat isinya bertipe ${storedCargo.type}.`,
        });
      } else {
        setStatusLog({
          kind: 'runtime-crash',
          title: 'Runtime Crash: ClassCastException!',
          detail: `Program lolos kompilasi, tetapi CRASH saat dijalankan! Isi sebenarnya adalah ${storedCargo.type} (${storedCargo.value}), namun di-cast paksa menjadi (${castTarget}).`,
        });
      }
    }
  };

  const handleWildcardRead = () => {
    onInteract();
    const sample =
      wildcardWagonType === 'String' ? '"Sapi"' : wildcardWagonType === 'Integer' ? '100' : '45.5';
    setWildcardResult({
      kind: 'success',
      title: 'GET Diizinkan (Read-Only)',
      detail: `Object data = w.getCargo(); mengembalikan ${sample}. Aman dibaca karena semua kelas di Java adalah turunan dari Object.`,
    });
  };

  const handleWildcardWrite = () => {
    onInteract();
    setWildcardResult({
      kind: 'compile-error',
      title: 'PUT Ditolak — Compile-Time Error',
      detail: `w.setCargo("New Item") dilarang pada Wagon<?>. Compiler tidak tahu apakah gerbong ini Wagon<String>, Wagon<Integer>, atau Wagon<Double>, sehingga operasi tulis diblokir.`,
    });
  };

  const handleValidateEnum = () => {
    onInteract();
    if (enumUseString) {
      const normalized = freeInput.trim();
      const valid = (ENUM_VALUES as readonly string[]).includes(normalized);
      if (valid) {
        setEnumResult({
          kind: 'success',
          title: 'String Kebetulan Cocok',
          detail: `Input "${normalized}" kebetulan sama persis, namun tipe String tetap rawan typo di tempat lain dalam kode.`,
        });
      } else {
        setEnumResult({
          kind: 'error',
          title: 'Bug Input Tidak Valid Lolos Kompilasi!',
          detail: `String "${normalized || '(kosong)'}" lolos kompilasi Java padahal sistem hanya mengenali FOOD, BEVERAGE, atau DESSERT.`,
        });
      }
    } else {
      setEnumResult({
        kind: 'success',
        title: `Valid Compile-Time: FoodCategory.${selectedEnum}`,
        detail: `new FoodOrder(FoodCategory.${selectedEnum}) dijamin sah oleh compiler Java. Tidak mungkin terjadi salah ketik huruf besar/kecil.`,
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Sub-mode switcher */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-app-elevated rounded-lg w-fit border border-app-border">
        {(
          [
            { id: 'type-safety', label: '1. Object vs Generics <T>' },
            { id: 'wildcard', label: '2. Wildcard <?> (Get & Put)' },
            { id: 'enum', label: '3. Enum FoodCategory' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setMode(tab.id);
              onInteract();
            }}
            className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === tab.id
                ? 'bg-app-surface text-app-brand shadow-xs'
                : 'text-app-muted hover:text-app-ink'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {mode === 'type-safety' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Stage */}
          <div className="lg:col-span-7 bg-app-surface border border-app-border rounded-xl p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-app-border">
              <div>
                <h3 className="text-lg font-bold text-app-ink">
                  Visualisasi Memori Heap &amp; Gerbong Data
                </h3>
                <p className="text-sm text-app-muted">
                  {useGenerics
                    ? `ModernWagon<${declaredType}> mengunci tipe muatan saat kompilasi.`
                    : 'OldWagon (Object) menerima semua tipe tanpa pemeriksaan compiler.'}
                </p>
              </div>
              <div className="flex items-center gap-1 p-1 bg-app-elevated rounded-lg border border-app-border">
                <button
                  type="button"
                  onClick={() => {
                    setUseGenerics(false);
                    onInteract();
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    !useGenerics ? 'bg-app-surface text-app-ink shadow-xs' : 'text-app-muted'
                  }`}
                >
                  Tanpa Generics (Object)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setUseGenerics(true);
                    if (storedCargo && storedCargo.type !== declaredType) {
                      setStoredCargo(CARGO_PRESETS.find((c) => c.type === declaredType) || null);
                    }
                    onInteract();
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    useGenerics ? 'bg-app-primary text-white' : 'text-app-muted'
                  }`}
                >
                  Dengan Generics &lt;T&gt;
                </button>
              </div>
            </div>

            {/* Train Wagon Diagram */}
            <div className="bg-app-elevated border border-app-border rounded-lg p-6">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                {/* Container representation */}
                <div className="w-full sm:w-64 rounded-xl border-2 border-app-brand bg-app-surface overflow-hidden">
                  <div className="bg-app-primary text-white px-4 py-2.5 flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold">
                      {useGenerics ? `ModernWagon<${declaredType}>` : 'OldWagon (Object)'}
                    </span>
                    {useGenerics ? (
                      <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-[#F59E0B]" />
                    )}
                  </div>
                  <div className="p-5 text-center space-y-2">
                    <div className="text-xs text-app-muted">Isi Saat Ini di Heap</div>
                    {storedCargo ? (
                      <>
                        <div className="font-mono text-2xl font-bold text-app-ink">
                          {storedCargo.value}
                        </div>
                        <div className="text-xs text-app-muted">
                          Tipe Asli: <span className="font-mono font-semibold text-app-brand">{storedCargo.type}</span>
                        </div>
                      </>
                    ) : (
                      <div className="font-mono text-sm text-app-muted py-2">null (kosong)</div>
                    )}
                  </div>
                  <div className="bg-app-elevated px-4 py-2 border-t border-app-border flex items-center justify-between text-xs text-app-muted">
                    <span>Akses Ambil Data</span>
                    <span className="font-mono font-medium text-app-ink">
                      {useGenerics ? 'Otomatis' : 'Manual Casting'}
                    </span>
                  </div>
                </div>

                {/* Generated Java Preview */}
                <div className="flex-1 w-full bg-[#0F172A] text-slate-100 rounded-lg p-4 font-mono text-xs leading-6 overflow-x-auto">
                  {useGenerics ? (
                    <>
                      <div className="text-slate-400">/* Kode Dengan Generics (Aman) */</div>
                      <div>
                        ModernWagon&lt;<span className="text-amber-300">{declaredType}</span>&gt; wagon = new ModernWagon&lt;&gt;();
                      </div>
                      <div>
                        wagon.setCargo(<span className="text-emerald-300">{storedCargo?.value ?? 'null'}</span>);
                      </div>
                      <div className="mt-2">
                        <span className="text-amber-300">{declaredType}</span> content = wagon.getCargo();
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="text-slate-400">/* Kode Lama Tanpa Generics */</div>
                      <div>OldWagon wagon = new OldWagon();</div>
                      <div>
                        wagon.setCargo(<span className="text-emerald-300">{storedCargo?.value ?? 'null'}</span>);
                      </div>
                      <div className="mt-2">
                        <span className="text-amber-300">{castTarget}</span> val = (<span className="text-rose-300">{castTarget}</span>) wagon.getCargo();
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Dual-coded feedback banner */}
            <div
              className={`rounded-lg p-4 border flex items-start gap-3 ${
                statusLog.kind === 'success'
                  ? 'bg-app-success-soft/70 border-app-success-border text-emerald-950'
                  : statusLog.kind === 'compile-error'
                    ? 'bg-app-accent-soft/80 border-app-accent/45 text-amber-950'
                    : statusLog.kind === 'runtime-crash'
                      ? 'bg-app-danger-soft/80 border-app-danger-border text-red-950'
                      : 'bg-app-elevated border-app-border text-app-ink'
              }`}
            >
              {statusLog.kind === 'success' && (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              )}
              {statusLog.kind === 'compile-error' && (
                <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              )}
              {statusLog.kind === 'runtime-crash' && (
                <XCircle className="w-5 h-5 text-app-danger shrink-0 mt-0.5" />
              )}
              {statusLog.kind === 'info' && (
                <Eye className="w-5 h-5 text-app-brand shrink-0 mt-0.5" />
              )}
              <div>
                <div className="font-semibold text-sm">{statusLog.title}</div>
                <p className="text-sm mt-1 opacity-90">{statusLog.detail}</p>
              </div>
            </div>
          </div>

          {/* Right Control Deck */}
          <div className="lg:col-span-5 bg-app-surface border border-app-border rounded-xl p-6 space-y-5">
            {useGenerics && (
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-app-ink">
                  1. Pilih Parameter Tipe &lt;T&gt;
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['String', 'Integer', 'Double'] as JavaType[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setDeclaredType(t);
                        setStoredCargo(CARGO_PRESETS.find((c) => c.type === t) || null);
                        onInteract();
                      }}
                      className={`py-2 px-3 rounded-lg border text-sm font-mono font-medium transition-colors cursor-pointer ${
                        declaredType === t
                          ? 'bg-app-primary text-white border-app-brand'
                          : 'bg-app-surface text-app-ink border-app-border hover:bg-app-hover'
                      }`}
                    >
                      &lt;{t}&gt;
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-2">
              <div className="text-sm font-semibold text-app-ink">
                {useGenerics ? '2. Coba Masukkan Muatan ke Gerbong' : '1. Masukkan Muatan ke OldWagon'}
              </div>
              <div className="grid grid-cols-1 gap-2">
                {CARGO_PRESETS.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => handleLoadCargo(item)}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-lg border border-app-border bg-app-elevated hover:bg-app-surface hover:border-app-brand transition-colors text-left cursor-pointer"
                  >
                    <span className="text-sm text-app-ink font-medium">
                      {item.label}{' '}
                      <span className="font-mono text-app-brand">{item.value}</span>
                    </span>
                    <span className="font-mono text-xs text-app-muted">{item.type}</span>
                  </button>
                ))}
              </div>
            </div>

            {!useGenerics && (
              <div className="space-y-2 pt-2 border-t border-app-border">
                <label className="block text-sm font-semibold text-app-ink">
                  2. Pilih Target Casting Manual saat Ambil Data
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['String', 'Integer', 'Double'] as JavaType[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setCastTarget(t);
                        onInteract();
                      }}
                      className={`py-2 px-3 rounded-lg border text-xs font-mono font-medium transition-colors cursor-pointer ${
                        castTarget === t
                          ? 'bg-[#D97706] text-white border-[#D97706]'
                          : 'bg-app-surface text-app-ink border-app-border hover:bg-app-hover'
                      }`}
                    >
                      ({t})
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={handleRetrieveCargo}
              className="w-full py-2.5 px-4 rounded-lg bg-app-primary hover:bg-app-primary-hover text-white font-medium text-sm transition-colors cursor-pointer"
            >
              Jalankan getCargo() &amp; Uji Hasil
            </button>
          </div>
        </div>
      )}

      {mode === 'wildcard' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-app-surface border border-app-border rounded-xl p-6 space-y-5">
            <div>
              <h3 className="text-lg font-bold text-app-ink">
                Inspektor Stasiun: Wildcard &lt;?&gt;
              </h3>
              <p className="text-sm text-app-muted mt-1">
                Method <code className="text-app-brand">inspectWagon(Wagon&lt;?&gt; w)</code> menerima segala jenis gerbong, tetapi menerapkan prinsip <strong>Get and Put</strong> (read-only).
              </p>
            </div>

            <div className="bg-[#0F172A] text-slate-100 rounded-lg p-5 font-mono text-xs leading-6">
              <div>public static void inspectWagon(Wagon&lt;<span className="text-amber-300">?</span>&gt; w) {'{'}</div>
              <div className="pl-4 text-emerald-300">
                System.out.println("Inspecting: " + w.getCargo()); // READ OK
              </div>
              <div className="pl-4 text-rose-300">
                // w.setCargo("New Item"); // WRITE -&gt; COMPILE ERROR
              </div>
              <div>{'}'}</div>
            </div>

            <div
              className={`rounded-lg p-4 border flex items-start gap-3 ${
                wildcardResult.kind === 'success'
                  ? 'bg-app-success-soft/70 border-app-success-border text-emerald-950'
                  : wildcardResult.kind === 'compile-error'
                    ? 'bg-app-danger-soft/80 border-app-danger-border text-red-950'
                    : 'bg-app-elevated border-app-border text-app-ink'
              }`}
            >
              {wildcardResult.kind === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : wildcardResult.kind === 'compile-error' ? (
                <Lock className="w-5 h-5 text-app-danger shrink-0 mt-0.5" />
              ) : (
                <Eye className="w-5 h-5 text-app-brand shrink-0 mt-0.5" />
              )}
              <div>
                <div className="font-semibold text-sm">{wildcardResult.title}</div>
                <p className="text-sm mt-1">{wildcardResult.detail}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-app-surface border border-app-border rounded-xl p-6 space-y-5">
            <div className="space-y-2">
              <div className="text-sm font-semibold text-app-ink">
                1. Kirim Objek Gerbong ke inspectWagon()
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(['String', 'Integer', 'Double'] as JavaType[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setWildcardWagonType(t);
                      onInteract();
                    }}
                    className={`py-2 px-2 rounded-lg border text-xs font-mono font-medium cursor-pointer ${
                      wildcardWagonType === t
                        ? 'bg-app-primary text-white border-app-brand'
                        : 'bg-app-surface text-app-ink border-app-border hover:bg-app-hover'
                    }`}
                  >
                    Wagon&lt;{t}&gt;
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-app-border">
              <div className="text-sm font-semibold text-app-ink">2. Uji Operasi di Dalam Method</div>
              <button
                type="button"
                onClick={handleWildcardRead}
                className="w-full py-2.5 px-4 rounded-lg bg-app-primary hover:bg-app-primary-hover text-white font-medium text-sm transition-colors cursor-pointer"
              >
                Uji GET: w.getCargo()
              </button>
              <button
                type="button"
                onClick={handleWildcardWrite}
                className="w-full py-2.5 px-4 rounded-lg border border-red-300 bg-app-danger-soft hover:bg-red-100 text-app-danger font-medium text-sm transition-colors cursor-pointer"
              >
                Uji PUT: w.setCargo("New Item")
              </button>
            </div>
          </div>
        </div>
      )}

      {mode === 'enum' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-app-surface border border-app-border rounded-xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-app-border">
              <div>
                <h3 className="text-lg font-bold text-app-ink">
                  Validator Kategori Pesanan: Enum vs String
                </h3>
                <p className="text-sm text-app-muted">
                  Enum <code className="text-app-brand">FoodCategory</code> memastikan hanya konstanta resmi yang dapat digunakan.
                </p>
              </div>
              <div className="flex items-center gap-1 p-1 bg-app-elevated rounded-lg border border-app-border">
                <button
                  type="button"
                  onClick={() => {
                    setEnumUseString(false);
                    onInteract();
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                    !enumUseString ? 'bg-app-primary text-white' : 'text-app-muted'
                  }`}
                >
                  Pakai Enum
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEnumUseString(true);
                    onInteract();
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                    enumUseString ? 'bg-app-surface text-app-ink shadow-xs' : 'text-app-muted'
                  }`}
                >
                  String Bebas
                </button>
              </div>
            </div>

            <div className="bg-[#0F172A] text-slate-100 rounded-lg p-5 font-mono text-xs leading-6">
              <div>public enum FoodCategory {'{ FOOD, BEVERAGE, DESSERT }'}</div>
              <div className="mt-2">
                {enumUseString ? (
                  <>
                    FoodOrder order = new FoodOrder(<span className="text-amber-300">"{freeInput}"</span>);
                  </>
                ) : (
                  <>
                    FoodOrder order = new FoodOrder(<span className="text-emerald-300">FoodCategory.{selectedEnum}</span>);
                  </>
                )}
              </div>
            </div>

            <div
              className={`rounded-lg p-4 border flex items-start gap-3 ${
                enumResult.kind === 'success'
                  ? 'bg-app-success-soft/70 border-app-success-border text-emerald-950'
                  : enumResult.kind === 'error'
                    ? 'bg-app-danger-soft/80 border-app-danger-border text-red-950'
                    : 'bg-app-elevated border-app-border text-app-ink'
              }`}
            >
              {enumResult.kind === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : enumResult.kind === 'error' ? (
                <XCircle className="w-5 h-5 text-app-danger shrink-0 mt-0.5" />
              ) : (
                <ShieldCheck className="w-5 h-5 text-app-brand shrink-0 mt-0.5" />
              )}
              <div>
                <div className="font-semibold text-sm">{enumResult.title}</div>
                <p className="text-sm mt-1">{enumResult.detail}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-app-surface border border-app-border rounded-xl p-6 space-y-5">
            {enumUseString ? (
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-app-ink">
                  Ketik Kategori String Bebas (coba typo seperti "food" atau "minuman")
                </label>
                <input
                  type="text"
                  value={freeInput}
                  onChange={(e) => setFreeInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-app-border font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  placeholder="Contoh: food"
                />
              </div>
            ) : (
              <div className="space-y-2">
                <div className="text-sm font-semibold text-app-ink">
                  Pilih Konstanta FoodCategory
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {ENUM_VALUES.map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        setSelectedEnum(val);
                        onInteract();
                      }}
                      className={`px-3.5 py-2.5 rounded-lg border font-mono text-sm text-left transition-colors cursor-pointer ${
                        selectedEnum === val
                          ? 'bg-app-primary text-white border-app-brand'
                          : 'bg-app-elevated text-app-ink border-app-border hover:bg-app-surface'
                      }`}
                    >
                      FoodCategory.{val}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={handleValidateEnum}
              className="w-full py-2.5 px-4 rounded-lg bg-app-primary hover:bg-app-primary-hover text-white font-medium text-sm transition-colors cursor-pointer"
            >
              Buat Objek FoodOrder
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
