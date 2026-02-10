import { Check, Copy, QrCode } from 'lucide-react'
import { useState } from 'react'
import type { Pix } from '../lib/types'
import { theme } from '../lib/theme'

interface PixModalProps {
  onClose: () => void
  pix: Pix
}

export function PixModal({ onClose, pix }: PixModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(pix.key);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { }
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4 bg-black/40">
      <div className="w-full max-w-md rounded-3xl bg-white/90 backdrop-blur border border-black/10 shadow-2xl overflow-hidden">
        <div className="h-2 w-full" style={{ background: `linear-gradient(90deg, ${theme.headerFrom}, ${theme.headerTo})` }} />
        <div className="p-6">
          <h2 className="text-lg font-semibold text-zinc-800 flex items-center gap-2">
            <QrCode className="h-5 w-5" /> PIX
          </h2>
          <p className="mt-2 text-sm text-zinc-600">Escaneie o QR ou copie a chave abaixo.</p>

          <div className="mt-4 grid place-items-center">
            {pix.qrImage ? (
              <img src={pix.qrImage} alt="QR Code PIX" className="h-48 w-48 rounded-xl border border-black/10 object-contain bg-white" />
            ) : (
              <div className="h-48 w-48 grid place-items-center rounded-xl border border-dashed border-black/20 text-xs text-zinc-500 bg-white/60">
                Adicione um arquivo em <code className="mx-1">public/pix-qr-wlady.png</code>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center gap-2">
            <code className="flex-1 text-xs md:text-[13px] break-all bg-white border border-black/10 rounded-xl px-3 py-3 text-zinc-700">
              {pix.key}
            </code>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-xl px-3 py-3 border border-black/10 text-sm font-medium"
              style={{ backgroundColor: theme.base }}
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copiado" : "Copiar"}
            </button>
          </div>

          <div className="mt-6 flex justify-end gap-2">
            <button onClick={onClose} className="rounded-xl px-4 py-2 text-sm text-zinc-600 hover:text-zinc-800 hover:bg-black/5">
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}