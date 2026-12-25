import { supabase } from './client'

export const MEDIA_BUCKET = 'applicare-media'
export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024
export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'] as const

const imageExtensions: Record<(typeof ACCEPTED_IMAGE_TYPES)[number], string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
}

export async function uploadAdminImage(file: File, folder: 'products' | 'blogs'): Promise<string> {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type as (typeof ACCEPTED_IMAGE_TYPES)[number])) {
    throw new Error('Choose a JPG, PNG, WebP, or AVIF image.')
  }
  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    throw new Error('Images must be 5 MB or smaller.')
  }

  const { data: userData, error: userError } = await supabase.auth.getUser()
  if (userError) {
    console.error('Could not verify admin before image upload', userError)
    throw new Error('Your admin session could not be verified. Sign in again and retry.')
  }
  if (!userData.user) throw new Error('Sign in with an admin account before uploading images.')

  const path = `${folder}/${crypto.randomUUID()}.${imageExtensions[file.type as keyof typeof imageExtensions]}`
  const { error: uploadError } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(path, file, {
      cacheControl: '31536000',
      contentType: file.type,
      upsert: false,
    })

  if (uploadError) {
    console.error('Admin image upload failed', uploadError)
    throw new Error(`Image upload failed: ${uploadError.message}`)
  }

  const { error: assetError } = await supabase.from('media_assets').insert({
    storage_path: path,
    bucket_name: MEDIA_BUCKET,
    media_type: 'image',
    metadata: { size: file.size, contentType: file.type },
    is_public: true,
    uploaded_by: userData.user.id,
  })

  if (assetError) {
    console.error('Could not save uploaded image metadata', assetError)
    const { error: cleanupError } = await supabase.storage.from(MEDIA_BUCKET).remove([path])
    if (cleanupError) console.error('Could not clean up image after metadata failure', cleanupError)
    throw new Error('The image uploaded, but its media record could not be saved. Please try again.')
  }

  return supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl
}

export async function removeAdminImage(publicUrl: string): Promise<void> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  if (!supabaseUrl) throw new Error('Supabase URL is not configured.')

  const imageUrl = new URL(publicUrl)
  const projectUrl = new URL(supabaseUrl)
  const marker = `/storage/v1/object/public/${MEDIA_BUCKET}/`
  if (imageUrl.origin !== projectUrl.origin || !imageUrl.pathname.includes(marker)) return

  const storagePath = decodeURIComponent(imageUrl.pathname.split(marker)[1] ?? '')
  if (!storagePath) return

  const { error: storageError } = await supabase.storage.from(MEDIA_BUCKET).remove([storagePath])
  if (storageError) {
    console.error('Could not remove stored image', storageError)
    throw new Error(`The image file could not be removed: ${storageError.message}`)
  }

  const { error: assetError } = await supabase
    .from('media_assets')
    .delete()
    .eq('storage_path', storagePath)
    .eq('bucket_name', MEDIA_BUCKET)
  if (assetError) {
    console.error('Could not remove image metadata', assetError)
    throw new Error(`The image was removed, but its media record could not be cleaned up: ${assetError.message}`)
  }
}
