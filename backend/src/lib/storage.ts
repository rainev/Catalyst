import { S3Client, CreateBucketCommand, HeadBucketCommand } from '@aws-sdk/client-s3'
import { env } from '../env.js'

// MinIO speaks the S3 API, so we use the AWS S3 SDK pointed at the MinIO endpoint.
// `forcePathStyle` is required for MinIO (bucket in the path, not the hostname).
export const BUCKET = env.MINIO_BUCKET

export const s3 = new S3Client({
  endpoint: env.MINIO_ENDPOINT,
  region: 'us-east-1', // arbitrary; MinIO ignores it but the SDK requires one
  forcePathStyle: true,
  credentials: {
    accessKeyId: env.MINIO_ROOT_USER,
    secretAccessKey: env.MINIO_ROOT_PASSWORD,
  },
})

// Safety net in case the bucket doesn't exist yet. In dev the one-shot
// `minio-setup` container normally creates it first; this makes the backend
// self-sufficient (e.g. against Spaces in prod).
export async function ensureBucket() {
  try {
    await s3.send(new HeadBucketCommand({ Bucket: BUCKET }))
  } catch {
    await s3.send(new CreateBucketCommand({ Bucket: BUCKET }))
    console.log(`Created bucket "${BUCKET}"`)
  }
}
