'use client'

import { useState } from 'react'
import { CustomIcon } from '@/components/shared/CustomIcon'

export default function CVDownloadButtons() {
  const [downloading, setDownloading] = useState<string | null>(null)

  const handleDownload = (filename: string, displayName: string) => {
    setDownloading(filename)
    
    // Create a link element and trigger download
    const link = document.createElement('a')
    link.href = `/cv/${filename}`
    link.download = displayName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    // Reset downloading state after a short delay
    setTimeout(() => setDownloading(null), 1000)
  }

  return (
    <div className="mt-10 flex flex-col gap-3 sm:flex-row">
      <button
        onClick={() => handleDownload('janescv15november2025.pdf', 'Jihen_Messaoud_CV_English.pdf')}
        disabled={downloading !== null}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <CustomIcon name="download" size={18} />
        {downloading === 'janescv15november2025.pdf' ? 'Downloading...' : 'Download CV (English)'}
      </button>
      
      <button
        onClick={() => handleDownload('janescvfrenchver.pdf', 'Jihen_Messaoud_CV_Francais.pdf')}
        disabled={downloading !== null}
        className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold transition hover:border-primary/50 hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
      >
        <CustomIcon name="download" size={18} />
        {downloading === 'janescvfrenchver.pdf' ? 'Downloading...' : 'Download CV (Français)'}
      </button>
    </div>
  )
}

