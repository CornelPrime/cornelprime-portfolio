import { createApiClient, safe, ApiError } from '@cornelprime/ui/site';
import { env } from './env';

export const api = createApiClient({ apiBase: env.apiBase, siteKey: env.siteKey });

export { safe, ApiError };
export type {
  PageMeta, MediaAsset, PostSummary, Post, Tag,
  ServiceSummary, Service, Settings, Redirect,
} from '@cornelprime/ui/site';
