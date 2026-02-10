import { QrCode } from 'lucide-react'
import { useState, type SetStateAction } from 'react'
import { theme } from '../lib/theme'
import type { Profile } from '../lib/types'
import { LinkRow } from './LinkRow'
import { PixModal } from './PixModal'

interface ProfileCardProps {
  profile: Profile
  onImageLoad?: React.Dispatch<SetStateAction<boolean>>
}

export function ProfileCard({ profile, onImageLoad }: ProfileCardProps) {
  const [pixOpen, setPixOpen] = useState(false);

  return (
    <section className="w-full max-w-xl rounded-3xl border border-black/5 bg-white/70 backdrop-blur shadow-[0_10px_30px_-10px_rgba(0,0,0,.25)] p-6">
      {/* Avatar */}
      <div className="w-full flex justify-center -mt-16">
        <div className="relative">
          <img
            onLoad={() => onImageLoad!(false)}
            src={profile.avatar}
            alt={profile.name}
            className="h-28 w-28 rounded-full object-cover ring-4 ring-white shadow-xl"
          />
          {/* brilho delicado */}
          <div className="absolute -inset-1 rounded-full bg-white/40 blur-lg -z-10 opacity-60" />
        </div>
      </div>

      {/* Header */}
      <div className="mt-4 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-[color:var(--ink)]" style={{ ['--ink' as any]: theme.ink }}>{profile.name}</h1>
        <p className="text-sm text-zinc-600 mt-1">{profile.role}</p>
      </div>

      {/* Bio */}
      <p className="text-sm text-zinc-700/90 leading-relaxed text-center mt-5">
        {profile.bio}
      </p>

      {/* Links */}
      <div className="mt-7 space-y-3">
        {profile.contacts.map((item) => (
          <LinkRow key={item.label} item={item} />
        ))}

        {/* PIX */}
        <button
          onClick={() => setPixOpen(true)}
          className="w-full group flex items-center gap-3 rounded-2xl px-5 py-4 font-medium border border-black/5 shadow-md"
          style={{ backgroundColor: theme.base }}
        >
          <span className="p-2 rounded-xl bg-white/40">
            <QrCode className="h-5 w-5" />
          </span>
          <span className="flex-1 text-left">Pagamento Pix</span>
          {/* <span className="opacity-70 group-hover:opacity-100 transition">➜</span> */}
        </button>
      </div>

      {/* Modal PIX */}
      {pixOpen && <PixModal onClose={() => setPixOpen(false)} pix={profile.pix} />}
    </section>
  );
}