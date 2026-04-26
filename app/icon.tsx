import { ImageResponse } from 'next/og'

export const size = { width: 32, height: 32 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: 32,
        height: 32,
        background: '#D97757',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 6,
      }}
    >
      <div
        style={{
          width: 14,
          height: 14,
          background: '#F4EFE6',
          borderRadius: 2,
          transform: 'rotate(45deg)',
        }}
      />
    </div>,
    { ...size }
  )
}
