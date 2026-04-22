export const QUEUE_NAMES = {
  POST_SCHEDULE: 'post-schedule',
  DISPATCH: 'dispatch',
  PROVIDER_EITAA: 'provider-eitaa',
  PROVIDER_BALE: 'provider-bale',
  PROVIDER_SOROUSH: 'provider-soroush',
  MEDIA: 'media',
} as const;

export const JOB_NAMES = {
  SCHEDULE_POST: 'schedule-post',
  DISPATCH_POST: 'dispatch-post',
  SEND_MESSAGE: 'send-message',
  MEDIA_PROCESS: 'process',
} as const;
