export const MAX_SAMPLE_BYTES = 10 * 1024 * 1024

export async function sha256Hex(data: ArrayBuffer): Promise<string> {
  const hash = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('')
}

export async function hashSample(file: File): Promise<string> {
  if (file.size > MAX_SAMPLE_BYTES) throw new Error('Sample files must be 10 MiB or smaller.')
  return sha256Hex(await file.arrayBuffer())
}
