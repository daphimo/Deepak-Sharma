# Supabase Storage configuration required for uploads

The browser validates files for usability, but a caller can bypass those checks and call Supabase Storage directly. Enforce the same restrictions in the Supabase project before relying on them in production.

## Application upload types

The active image upload controls accept PNG, JPEG, WebP, AVIF, and GIF. The contact/download metadata currently contains a PDF, so the download editor accepts PDF files. Both flows use a 10 MiB per-file client limit.

Configure the bucket selected by `VITE_SUPABASE_STORAGE_BUCKET` to:

- Allow `image/png`, `image/jpeg`, `image/webp`, `image/avif`, `image/gif`, and `application/pdf` only.
- Enforce a maximum file size of 10 MiB.
- Require an authenticated user with the intended administrator authorization to upload, replace, or remove objects.
- Deny anonymous insert, update, and delete operations.
- Allow public reads only if this bucket is intended to serve the portfolio’s public project images and download files. The application currently creates public URLs; a private bucket requires switching to signed URLs before removing public reads.

Review policies for both `storage.objects` and the relevant bucket. Do not rely on the frontend route guard as authorization.

## Verification checklist

After configuring Supabase, verify that an admin can upload an allowed image and PDF, that oversized and disallowed files are rejected by Storage itself, and that a signed-out client cannot upload, replace, or delete objects. Confirm public reads match the existing portfolio behavior. No Supabase policies were changed as part of this code batch.
