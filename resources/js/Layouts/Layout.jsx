import React from 'react'
import { Link, usePage } from '@inertiajs/react'
import { Toaster } from 'react-hot-toast'
import * as NavigationMenu from '@radix-ui/react-navigation-menu'

function Layout({ children }) {
  const { flash } = usePage().props

  return (
    <>
      <Toaster
        position="top-right"
        reverseOrder={false}
        gutter={8}
        toastOptions={{
          duration: 2000,
          style: {
            backdropFilter: 'blur(10px)',
            background: 'rgba(30,30,30,0.7)',
            color: '#fff',
            borderRadius: '12px',
            padding: '12px 16px',
          },
          success: {
            style: { background: 'rgba(22,163,74,0.9)' },
          },
          error: {
            style: { background: 'rgba(220,38,38,0.9)' },
          },
        }}
      />

      <header className="sticky top-0 z-50 bg-gradient-to-r from-zinc-900/80 via-zinc-800/60 to-zinc-900/80 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-amber-300 tracking-wide drop-shadow-md">
            <Link href="/">🚀 MyApp</Link>
          </h1>

          <NavigationMenu.Root>
            <NavigationMenu.List className="flex space-x-6">
              <NavigationMenu.Item>
                <Link
                  className="text-gray-300 hover:text-amber-300 px-3 py-2 rounded-lg transition-all hover:bg-white/5"
                  href="/"
                >
                  Home
                </Link>
              </NavigationMenu.Item>
              <NavigationMenu.Item>
                <Link
                  className="text-gray-300 hover:text-amber-300 px-3 py-2 rounded-lg transition-all hover:bg-white/5"
                  href="/posts/create"
                >
                  Create
                </Link>
              </NavigationMenu.Item>
            </NavigationMenu.List>
          </NavigationMenu.Root>
        </div>
      </header>


      <main className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-6">
        <div className="max-w-4xl mx-auto">{children}</div>
      </main>
    </>
  )
}

export default Layout
