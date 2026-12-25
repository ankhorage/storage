import type {
  StorageListInput,
  StorageListResult,
  StorageRemoveInput,
  StorageResolveInput,
  StorageResolveResult,
  StorageResult,
  StorageUploadInput,
  StorageUploadResult,
} from '@ankhorage/contracts/storage';

/*** Define provider-neutral object-storage execution operations. */
export interface StoragePort {
  list(input: StorageListInput): Promise<StorageResult<StorageListResult>>;
  remove(input: StorageRemoveInput): Promise<StorageResult>;
  resolve(input: StorageResolveInput): Promise<StorageResult<StorageResolveResult>>;
  upload(input: StorageUploadInput): Promise<StorageResult<StorageUploadResult>>;
}
