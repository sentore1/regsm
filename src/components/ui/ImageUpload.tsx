'use client'
import { useRef, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Upload, X, ImageIcon } from 'lucide-react'
import Image from 'next/image'

interface ImageUploadProps {
  value: string | null
  onChange: (url: string | null) => void
  folder?: string   // e.g. 'journals' | 'articles'
  label?: string
}

export default function ImageUpload({
  value,
  onChange,
  folder = 'misc',
  label = 'Cover Image',
}: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  async function handleFile(file: File) {
    if (!file) return
    setUploading(true)
    setError('')
    try {
      const sb = createClient()
      const ext = file.name.split('.').pop()
      const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
      const { error: upErr } = await sb.storage
        .from('covers')
        .upload(path, file, { upsert: true, contentType: file.type })
      if (upErr) throw upErr
      const { data } = sb.storage.from('covers').getPublicUrl(path)
      onChange(data.publicUrl)
    } catch (e: any) {
      setError(e.message ?? 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  async function handleRemove() {
    if (!value) return
    // Extract path after /covers/
    const match = value.match(/\/covers\/(.+)$/)
    if (match) {
      const sb = createClient()
      await sb.storage.from('covers').remove([match[1]])
    }
    onChange(null)
  }

  return (
    <div>
      <label className="block text-xs font-semibold text-gray-700 mb-1.5">{label}</label>

      {value ? (
        <div className="relative rounded-xl overflow-hidden border border-gray-200 bg-gray-50">
          <img
            src={value}
            alt="Cover"
            className="w-full h-48 object-cover object-center"
          />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute top-2 right-2 bg-black/60 hover:bg-black/80 text-white rounded-full p-1.5 transition-colors"
            title="Remove image"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="w-full h-36 rounded-xl border-2 border-dashed border-gray-200 hover:border-[#0f2744] flex flex-col items-center justify-center gap-2 text-gray-400 hover:text-[#0f2744] transition-colors disabled:opacity-50 bg-gray-50"
        >
          {uploading ? (
            <div className="w-6 h-6 border-2 border-[#0f2744] border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <ImageIcon className="w-7 h-7" />
              <span className="text-xs font-medium">Click to upload image</span>
              <span className="text-[11px] text-gray-300">JPG, PNG, WEBP — max 5 MB</span>
            </>
          )}
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f) }}
      />

      {error && <p className="text-[11px] text-red-500 mt-1">{error}</p>}
      <p className="text-[11px] text-gray-400 mt-1">
        {value ? 'Image will appear on the landing page and journal page.' : 'No image — a colour background will be used instead.'}
      </p>
    </div>
  )
}
