// src/utils/constants.js

// User roles
export const ROLES = {
  CONTRACTOR: 'CONTRACTOR',
  PROJECT_OWNER: 'PROJECT_OWNER',
}

// Project statuses
export const PROJECT_STATUS = {
  DRAFT: 'DRAFT',
  OPEN: 'OPEN',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
}

// Proposal statuses
export const PROPOSAL_STATUS = {
  PENDING: 'PENDING',
  ACCEPTED: 'ACCEPTED',
  REJECTED: 'REJECTED',
}

// Step statuses
export const STEP_STATUS = {
  NOT_STARTED: 'NOT_STARTED',
  IN_PROGRESS: 'IN_PROGRESS',
  AWAITING_APPROVAL: 'AWAITING_APPROVAL',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
}

// Step types
export const STEP_TYPE = {
  WORK: 'WORK',
  PAYMENT: 'PAYMENT',
}

// Subscription plans
export const SUBSCRIPTION_PLANS = {
  BASIC: 'BASIC',
  PRO: 'PRO',
}

// Notification types (for future use)
export const NOTIFICATION_TYPE = {
  PROPOSAL_SUBMITTED: 'PROPOSAL_SUBMITTED',
  PROPOSAL_ACCEPTED: 'PROPOSAL_ACCEPTED',
  PROPOSAL_REJECTED: 'PROPOSAL_REJECTED',
  STEP_READY: 'STEP_READY',
  STEP_APPROVED: 'STEP_APPROVED',
  STEP_REJECTED: 'STEP_REJECTED',
  AGREEMENT_SIGNED: 'AGREEMENT_SIGNED',
  PROJECT_COMPLETED: 'PROJECT_COMPLETED',
}

// API endpoints (optional, can be used to centralize)
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh',
  },
  PROJECTS: {
    BASE: '/projects',
    OPEN: '/projects/open',
    MY: '/projects/my',
    PUBLISH: (id) => `/projects/${id}/publish`,
  },
  PROPOSALS: {
    BASE: '/proposals',
    INCOMING: '/proposals/incoming',
    MY: '/proposals/my',
    ACCEPT: (id) => `/proposals/${id}/accept`,
    REJECT: (id) => `/proposals/${id}/reject`,
    BY_PROJECT: (projectId) => `/proposals/project/${projectId}`,
  },
  STEPS: {
    BY_PROJECT: (projectId) => `/projects/${projectId}/steps`,
    READY: (stepId) => `/projects/steps/${stepId}/ready`,
    APPROVE: (stepId) => `/projects/steps/${stepId}/approve`,
    REJECT: (stepId) => `/projects/steps/${stepId}/reject`,
  },
  MEDIA: {
    UPLOAD: (stepId) => `/steps/${stepId}/media`,
    DELETE: (mediaId) => `/media/${mediaId}`,
  },
  USERS: {
    PROFILE: '/users/profile',
    DELETE: '/users/profile',
  },
  SETTINGS: {
    BASE: '/settings',
    SUBSCRIPTION: '/settings/subscription',
  },
  AGREEMENT: {
    DOWNLOAD: (projectId) => `/projects/${projectId}/agreement/download`,
    SIGN: (projectId) => `/projects/${projectId}/agreement/sign`,
    STATUS: (projectId) => `/projects/${projectId}/agreement/signature-status`,
  },
}