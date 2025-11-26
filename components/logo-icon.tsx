import Image from "next/image"

interface LogoIconProps {
  className?: string
  size?: number
}

export function LogoIcon({ className = "", size }: LogoIconProps) {
  // Extract width/height from className if size not provided
  const sizeMatch = className.match(/w-(\d+)/)
  const defaultSize = sizeMatch ? Number.parseInt(sizeMatch[1]) * 4 : 20 // Convert Tailwind units to pixels
  const pixelSize = size || defaultSize

  return <Image src="/logo.png" alt="Logo" width={pixelSize} height={pixelSize} className={className} />
}
