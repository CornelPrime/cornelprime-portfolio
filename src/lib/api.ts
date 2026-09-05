import { createApiClient, safe, ApiError } from '@cornelprime/ui/site';
import { env } from './env';

export const api = createApiClient({ apiBase: env.apiBase, siteKey: env.siteKey });

export { safe, ApiError };
export type {
  PageMeta, MediaAsset, PostSummary, Post, Tag,
  ServiceSummary, Service, Settings, Redirect,
  Metric, Decision, CaseStudySummary, CaseStudy, CaseStudyDomain, AdjacentCaseStudies,
  Cv, ExperienceRecord, EducationRecord, CertificationRecord,
} from '@cornelprime/ui/site';
