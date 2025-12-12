import React from 'react'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="grid grid-cols-12 gap-8 items-center py-16">
      <motion.div
        className="col-span-7"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-5xl font-bold leading-tight">Build beautiful UIs, faster.</h1>
        <p className="mt-6 text-lg text-gray-700">
          A pixel-perfect desktop UI built with React, TypeScript and Tailwind.
        </p>
        <div className="mt-8 flex gap-4">
          <a className="px-6 py-3 rounded-md bg-accent text-white" href="#">Get started</a>
          <a className="px-6 py-3 rounded-md border border-slate-200" href="#">View prototype</a>
        </div>
      </motion.div>

      <motion.div
        className="col-span-5"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <img src="/src/assets/placeholder-illustration.svg" alt="illustration" className="w-full rounded-2xl shadow-2xl" />
      </motion.div>
    </section>
  )
}
