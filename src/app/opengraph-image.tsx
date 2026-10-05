import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { siteConfig } from '@/lib/seo-utils'

export const alt = siteConfig.name
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), 'public', 'Logo NO BG.png'))
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'radial-gradient(circle at 50% 40%, #2a2a2a 0%, #000000 70%)',
          color: '#ffffff',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={logoSrc} width={760} height={321} />
        <div
          style={{
            marginTop: 24,
            fontSize: 34,
            letterSpacing: 14,
            textTransform: 'uppercase',
            color: '#d4d4d4',
          }}
        >
          Mirrorworks
        </div>
        <div style={{ marginTop: 28, fontSize: 26, color: '#8f8f8f' }}>
          Handcrafted mosaic mirror art · Lahore, Pakistan
        </div>
      </div>
    ),
    size
  )
}
