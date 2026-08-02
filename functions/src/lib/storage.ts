import { randomUUID } from "node:crypto";
import type { getStorage } from "firebase-admin/storage";

type Bucket = ReturnType<ReturnType<typeof getStorage>["bucket"]>;

/**
 * Admin SDK has no client-SDK equivalent of getDownloadURL(). This
 * reproduces the same public download-token URL format the Firebase client
 * SDK produces, so renders can be displayed with a plain <img src>.
 */
export async function uploadAndGetDownloadUrl(
  bucket: Bucket,
  path: string,
  bytes: Buffer,
  contentType: string,
): Promise<string> {
  const token = randomUUID();
  const file = bucket.file(path);

  await file.save(bytes, {
    contentType,
    metadata: {
      metadata: { firebaseStorageDownloadTokens: token },
    },
  });

  const encodedPath = encodeURIComponent(path);
  return `https://firebasestorage.googleapis.com/v0/b/${bucket.name}/o/${encodedPath}?alt=media&token=${token}`;
}
