// Downloads the portrait (me.png) from the old live site into /public.
// Project images are the designed covers in /public/covers and need no download.
// Run once:  npm run fetch-images
import { writeFile, access } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const dest = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'me.png')
try {
  await access(dest)
  console.log('me.png already exists, skipping')
} catch {
  const res = await fetch('https://abdul-hafeez-port.vercel.app/me.png')
  if (!res.ok) throw new Error('Download failed: ' + res.status)
  await writeFile(dest, Buffer.from(await res.arrayBuffer()))
  console.log('saved public/me.png')
}
