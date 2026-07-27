import { StorageService } from '@/types/storage';
import { LocalStorageService } from './LocalStorageService';

// To switch to cloud storage in the future, create SupabaseStorageService or FirebaseStorageService
// implementing StorageService and swap constructor here.
export const storageService: StorageService = new LocalStorageService();
