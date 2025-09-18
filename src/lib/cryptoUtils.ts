
export async function sha256Hex(data: ArrayBuffer): Promise<string> {
  const hash = await crypto.subtle.digest('SHA-256', data)
  const bytes = new Uint8Array(hash)
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export async function simulateEncrypt(file: File, onProgress?: (pct: number) => void): Promise<{ ciphertext: ArrayBuffer; hashHex: string }> {
  const buf = await file.arrayBuffer()
  const hashHex = await sha256Hex(buf)
  for (let i = 0; i <= 100; i += 10) {
    onProgress?.(i)
    await new Promise((r) => setTimeout(r, 100))
  }
  // Demo: return original buffer as "ciphertext"
  return { ciphertext: buf, hashHex }
}
