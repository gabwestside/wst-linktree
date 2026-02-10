import { useState } from 'react'
import { Loading } from './components/Loading'
import { ProfileCard } from './components/ProfileCard'
import { profile } from './lib/data'
import { theme } from './lib/theme'

export default function App() {
  const [loading, setLoading] = useState(true)

  return (
    <div className='min-h-screen w-full bg-neutral-900 text-white'>
      {loading && (
        <div className='absolute inset-0 flex items-center justify-center h-screen bg-zinc-900 opacity-90 z-50'>
          <Loading />
        </div>
      )}

      <div className="min-h-screen w-full bg-[#fdeee7] text-[15px] text-zinc-900">
        <div
          className="relative h-48 w-full"
          style={{ background: `linear-gradient(180deg, ${theme.headerFrom}, ${theme.headerTo})` }}
        >
          <img src={profile.cover} alt="Capa" className="absolute inset-0 h-full w-full object-cover opacity-60" />
        </div>

        <main className="-mt-16 pb-24 flex items-start justify-center px-4">
          <ProfileCard profile={profile} onImageLoad={setLoading} />
        </main>

        <footer className="text-center text-xs text-zinc-500 pb-8">
          Feito com ❤️ por{' '}
          <a
            href="https://gabwestside.vercel.app/pt"
            target="_blank"
            rel="noreferrer"
            className="underline"
          >
            Gabwestside
          </a>
          ✨
        </footer>
      </div>
    </div>
  )
}
