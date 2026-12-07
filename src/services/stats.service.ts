import type { CommunityStats, LibraryStats } from '../models/stats.model';
import { apiRequest } from './api.service';

export const statsService = {
  library: () => apiRequest<LibraryStats>('/public/library'),
  community: () => apiRequest<CommunityStats>('/public/community'),
};
