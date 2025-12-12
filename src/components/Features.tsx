import React from 'react'

const FeatureCard = ({ title, desc }) => (
  <article className="p-6 border rounded-lg hover:shadow-lg transition">
    <h3 className="font-semibold text-xl">{title}</h3>
    <p className="mt-3 text-gray-600">{desc}</p>
  </article>
)

export default function Features() {
  return (
    <section id="features" className="mt-12 grid grid-cols-3 gap-6">
      <FeatureCard title="Pixel-perfect UI" desc="Matches design guidelines and spacing" />
      <FeatureCard title="Accessible" desc="Keyboard focus and semantic HTML" />
      <FeatureCard title="Performance" desc="Lightweight bundle and optimized assets" />
    </section>
  )
}
