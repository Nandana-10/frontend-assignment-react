import React from 'react'

export default function Header() {
  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="container-desktop mx-auto px-8 py-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-accent rounded-full" aria-hidden />
          <span className="font-semibold text-lg">Company UI</span>
        </div>
        <nav aria-label="Primary" className="hidden md:flex gap-6">
          <a className="hover:text-accent transition" href="#features">Features</a>
          <a className="hover:text-accent transition" href="#pricing">Pricing</a>
          <a className="hover:text-accent transition" href="#contact">Contact</a>
        </nav>
        <div className="hidden md:block">
          <button className="px-4 py-2 rounded-md border border-slate-200 hover:bg-slate-50">Sign in</button>
        </div>
      </div>
    </header>
  )
}
