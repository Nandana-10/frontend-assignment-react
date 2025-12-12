import React from 'react'

export default function Footer(){
  return (
    <footer className="border-t mt-16 py-8">
      <div className="container-desktop px-8">
        <div className="flex justify-between items-center">
          <div>
            <strong>Company UI</strong>
            <p className="text-sm text-gray-600">Made with care — accessible and production ready.</p>
          </div>
          <div className="text-sm text-gray-500">© {new Date().getFullYear()} Company</div>
        </div>
      </div>
    </footer>
  )
}
