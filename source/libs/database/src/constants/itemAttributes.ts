// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AvatarOptionType, DEFAULT_AVATAR, DEFAULT_MIN_EVAL_TRIALS } from '@deepracer-indy/config';
import {
  CheckpointSelection,
  JobStatus,
  RaceType,
  TrackDirection,
  TrackId,
} from '@deepracer-indy/typescript-server-client';
import { CustomAttributeType, type Attribute, type Schema } from 'electrodb';

import type { ResourceId } from '../types/resource.js';
import { generateResourceId } from '../utils/resourceUtils.js';
import { s3PathHelper } from '../utils/S3PathHelper.js';

/**
 * Database item attributes.
 */
export enum DynamoDBItemAttribute {
  // Profile attributes
  ALIAS = 'alias',
  AVATAR = 'avatar',
  PROFILE_ID = 'profileId',
  EMAIL_ADDRESS = 'emailAddress',
  MAX_TOTAL_COMPUTE_MINUTES = 'maxTotalComputeMinutes',
  MODEL_COUNT = 'modelCount',
  MAX_MODEL_COUNT = 'maxModelCount',
  MODEL_STORAGE_USAGE = 'modelStorageUsage',
  TOTAL_MODEL_COUNT = 'totalModelCount',
  ROLE_NAME = 'roleName',
  COMPUTE_MINUTES_USED = 'computeMinutesUsed',
  COMPUTE_MINUTES_QUEUED = 'computeMinutesQueued',

  // Common attributes
  PK = 'pk',
  SK = 'sk',
  GSI1_PK = 'gsi1pk',
  GSI1_SK = 'gsi1sk',
  GSI2_PK = 'gsi2pk',
  GSI2_SK = 'gsi2sk',
  VERSION = 'version',
  CREATED_AT = 'createdAt',
  CREATED_BY = 'createdBy',
  UPDATED_AT = 'updatedAt',
  DESCRIPTION = 'description',
  NAME = 'name',
  STATUS = 'status',
  TRACK_ID = 'trackId',
  TRACK_DIRECTION = 'trackDirection',
  COLLISION_PENALTY_SECONDS = 'collisionPenaltySeconds',
  MAX_LAPS = 'maxLaps',
  MAX_TIME_IN_MINUTES = 'maxTimeInMinutes',
  NUMBER_OF_OBJECTS = 'numberOfObjects',
  OBJECT_AVOIDANCE_CONFIG = 'objectAvoidanceConfig',
  RESETTING_BEHAVIOR_CONFIG = 'resettingBehaviorConfig',
  RACE_TYPE = 'raceType',
  ASSET_S3_LOCATIONS = 'assetS3Locations',
  VIDEO_STREAM_URL = 'videoStreamUrl',

  // Workflow job shared attributes
  SAGEMAKER_JOB_ARN = 'sageMakerJobArn',
  TERMINATION_CONDITIONS = 'terminationConditions',
  TRACK_CONFIG = 'trackConfig',
  METRICS_S3_LOCATION = 'metricsS3Location',
  SIM_TRACE_S3_LOCATION = 'simTraceS3Location',
  SIMULATION_YAML_S3_LOCATION = 'simulationYamlS3Location',
  SIMULATION_HEARTBEAT_S3_LOCATION = 'simulationHeartbeatS3Location',
  SIMULATION_LOGS_S3_LOCATION = 'simulationLogsS3Location',
  TRAINING_LOGS_S3_LOCATION = 'trainingLogsS3Location',
  LOGS_ARCHIVE_S3_LOCATION = 'logsArchiveS3Location',
  VIDEOS_S3_LOCATION = 'videosS3Location',
  PRIMARY_VIDEO_S3_LOCATION = 'primaryVideoS3Location',
  START_TIME = 'startTime',
  END_TIME = 'endTime',

  // Submission & Ranking shared attributes
  AVG_LAP_TIME = 'avgLapTime',
  AVG_RESETS = 'avgResets',
  BEST_LAP_TIME = 'bestLapTime',
  COLLISION_COUNT = 'collisionCount',
  COMPLETED_LAP_COUNT = 'completedLapCount',
  MODEL_NAME = 'modelName',
  OFF_TRACK_COUNT = 'offTrackCount',
  BEST_LAP_OFF_TRACK_COUNT = 'bestLapOffTrackCount',
  AVG_LAP_OFF_TRACK_COUNT = 'avgLapOffTrackCount',
  RESET_COUNT = 'resetCount',
  STATS = 'stats',
  TOTAL_LAP_TIME = 'totalLapTime',

  // Evaluation attributes
  COMPLETION_PERCENTAGE = 'completionPercentage',
  CRASH_COUNT = 'crashCount',
  ELAPSED_TIME_IN_MILLISECONDS = 'elapsedTimeInMilliseconds',
  EPISODE_STATUS = 'episodeStatus',
  EVALUATION_ID = 'evaluationId',
  EVALUATION_NAME = 'evaluationName',
  METRICS = 'metrics',
  TRIAL = 'trial',

  // Leaderboard attributes
  CLOSE_TIME = 'closeTime',
  CONTINUOUS_LAP = 'continuousLap',
  LANE_NUMBER = 'laneNumber',
  LEADERBOARD_ID = 'leaderboardId',
  MAX_SUBMISSIONS_PER_USER = 'maxSubmissionsPerUser',
  MINIMUM_LAPS = 'minimumLaps',
  OBJECT_POSITIONS = 'objectPositions',
  OFF_TRACK_PENALTY_SECONDS = 'offTrackPenaltySeconds',
  OPEN_TIME = 'openTime',
  PARTICIPANT_COUNT = 'participantCount',
  SUBMISSION_TERMINATION_CONDITIONS = 'submissionTerminationConditions',
  TIMING_METHOD = 'timingMethod',
  TOTAL_LAPS = 'totalLaps',
  // RaceStats aggregate attributes
  TOTAL_EVENTS = 'totalEvents',
  TOTAL_RACERS = 'totalRacers',
  TOTAL_VALID_LAPS = 'totalValidLaps',
  TOTAL_RACES = 'totalRaces',
  SUM_VALID_LAP_TIME_MS = 'sumValidLapTimeMs',
  FASTEST_LAPS_EVER = 'fastestLapsEver',
  TOTAL_COUNTRIES = 'totalCountries',
  EVENTS_BY_COUNTRY = 'eventsByCountry',
  EVENTS_BY_MONTH = 'eventsByMonth',
  EVENT_TYPE_BREAKDOWN = 'eventTypeBreakdown',
  TRACK_PERCENTAGE = 'trackPercentage',
  /** Set of profileIds that have submitted to this leaderboard */
  SUBMITTED_PROFILES = 'submittedProfiles',
  /** Distinguishes live vs community race */
  IS_LIVE = 'isLive',
  MAX_RESETS = 'maxResets',
  SUBMISSION_PERIOD_OPEN = 'submissionPeriodOpen',
  QUEUE_POSITION = 'queuePosition',
  SUBMITTED_AT = 'submittedAt',
  LAST_TRIGGERED_AT = 'lastTriggeredAt',
  LIVE_EVENT_TIME = 'liveEventTime',
  LIVE_EVENT_STATUS = 'liveEventStatus',
  AUTO_LAUNCH_ENABLED = 'autoLaunchEnabled',
  CURRENT_EXECUTION_ARN = 'currentExecutionArn',
  WINNER_ID = 'winnerId',
  WINNER_DECLARED_AT = 'winnerDeclaredAt',
  LAST_SF_FAILURE_AT = 'lastSFFailureAt',
  PARTICIPANT_NAME = 'participantName',
  /** Links a Leaderboard (track) to a physical Event. Null for standalone virtual leaderboards. */
  TRACK_TYPE = 'trackType',
  /** Per-track leaderboard footer text (physical events). Null for standalone virtual leaderboards. */
  LEADERBOARD_FOOTER = 'leaderBoardFooter',
  /** Fixed-width ordinal used to order tracks within a physical event. */
  TRACK_ORDER = 'trackOrder',

  // Event attributes
  EVENT_ID = 'eventId',
  EVENT_TYPE = 'eventType',
  EVENT_STATUS = 'eventStatus',
  EVENT_DATE = 'eventDate',
  COUNTRY_CODE = 'countryCode',
  SPONSOR = 'sponsor',
  RACE_FORMAT = 'raceFormat',
  COMBINED_SCORING_STRATEGY = 'combinedScoringStrategy',
  COMBINED_LEADERBOARD_HEADER = 'combinedLeaderBoardHeader',
  COMBINED_LEADERBOARD_FOOTER = 'combinedLeaderBoardFooter',
  MAX_RUNS_PER_RACER = 'maxRunsPerRacer',
  AVERAGE_LAPS_WINDOW = 'averageLapsWindow',

  // Run attributes
  RUN_ID = 'runId',
  RUN_STATUS = 'runStatus',
  RACED_BY_PROXY = 'racedByProxy',
  LAP_COUNT = 'lapCount',

  // Evaluation and submission attributes
  /** The training checkpoint an evaluation or submission uses. */
  CHECKPOINT = 'checkpoint',

  // Lap attributes
  LAP_NUMBER = 'lapNumber',
  LAP_TIME_MS = 'lapTimeMs',
  DEVICE_ID = 'deviceId',
  IS_VALID = 'isValid',
  RESETS = 'resets',
  ORIGINAL_LAP_TIME_MS = 'originalLapTimeMs',
  EDITED_BY = 'editedBy',
  EDITED_AT = 'editedAt',
  EDIT_REASON = 'editReason',
  TIMING_SOURCE = 'timingSource',
  REVIEW_STATUS = 'reviewStatus',
  /** Client-supplied idempotency token for CreateLap (guards against duplicate laps on retry). */
  CLIENT_TOKEN = 'clientToken',

  // Model attributes
  ACTION_SPACE = 'actionSpace',
  AGENT_ALGORITHM = 'agentAlgorithm',
  CAR_CUSTOMIZATION = 'carCustomization',
  CLONED_FROM_MODEL_ID = 'clonedFromModelId',
  CLONED_FROM_CHECKPOINT = 'clonedFromCheckpoint',
  FILE_SIZE_IN_BYTES = 'fileSizeInBytes',
  HYPERPARAMETERS = 'hyperparameters',
  METADATA = 'metadata',
  MODEL_ARTIFACT_S3_LOCATION = 'modelArtifactS3Location',
  VIRTUAL_MODEL_ARTIFACT_S3_LOCATION = 'virtualModelArtifactS3Location',
  MODEL_ID = 'modelId',
  MODEL_METADATA_S3_LOCATION = 'modelMetadataS3Location',
  MODEL_ROOT_S3_LOCATION = 'modelRootS3Location',
  REWARD_FUNCTION = 'rewardFunction',
  REWARD_FUNCTION_S3_LOCATION = 'rewardFunctionS3Location',
  SAGEMAKER_ARTIFACTS_S3_LOCATION = 'sageMakerArtifactsS3Location',
  SENSORS = 'sensors',
  PACKAGING_STATUS = 'packagingStatus',
  PACKAGING_ERROR_REQUEST_ID = 'packagingErrorRequestId',
  PACKAGED_AT = 'packagedAt',
  IMPORT_ERROR_MESSAGE = 'importErrorMessage',
  STATUS_MESSAGE = 'statusMessage',

  // Model optimization attributes
  OPTIMIZATION_STATUS = 'optimizationStatus',
  OPTIMIZATION_ERROR_MESSAGE = 'optimizationErrorMessage',
  MODEL_SOURCE = 'modelSource',
  OPTIMIZED_ARTIFACTS_S3_PREFIX = 'optimizedArtifactsS3Prefix',

  // Training config attributes
  MIN_EVAL_TRIALS = 'minEvalTrials',

  // Ranking attributes
  RANKING_SCORE = 'rankingScore',
  SUBMISSION_VIDEO_S3_LOCATION = 'submissionVideoS3Location',

  // Submission attributes
  SUBMISSION_ID = 'submissionId',
  SUBMISSION_NUMBER = 'submissionNumber',
  USER_PROFILE = 'userProfile',

  // Resource usage attributes
  ACCOUNT_RESOURCE_COMPUTE_MINUTES_USED = 'accountComputeMinutesUsed',
  ACCOUNT_RESOURCE_COMPUTE_MINUTES_QUEUED = 'accountComputeMinutesQueued',
  ACCOUNT_RESOURCE_USAGE_MONTH = 'month',
  ACCOUNT_RESOURCE_USAGE_YEAR = 'year',

  // Race Manager — Device & Fleet attributes
  INSTANCE_ID = 'instanceId',
  DEVICE_TYPE = 'deviceType',
  CAR_TYPE = 'carType',
  FLEET_ID = 'fleetId',
  LAST_SEEN_AT = 'lastSeenAt',
  ACTIVATED_AT = 'activatedAt',
  TTL = 'ttl',
  IP_ADDRESS = 'ipAddress',
  ASSIGNED_AT = 'assignedAt',
  SSID = 'ssid',
  GPIO_PINS = 'gpioPins',
  // Async remote-command result (written by the SSM State Change Handler, Task 5;
  // consumed by the BroadcastHandler → IoT path, Task 11).
  LAST_COMMAND_ID = 'lastCommandId',
  LAST_COMMAND_STATUS = 'lastCommandStatus',
  LAST_COMMAND_AT = 'lastCommandAt',

  // Deployment attributes
  DEPLOYMENT_ID = 'deploymentId',
  BATCH_ID = 'batchId',
  CAR_INSTANCE_ID = 'carInstanceId',
  CAR_NAME = 'carName',
  ERROR_MESSAGE = 'errorMessage',
  UPLOAD_STARTED_AT = 'uploadStartedAt',
  COMPLETED_AT = 'completedAt',

  // Bulk invite job attributes (Epic 6)
  ADMIN_PROFILE_ID = 'adminProfileId',
  BULK_INVITE_JOB_ID = 'bulkInviteJobId',
  TOTAL_ENTRIES = 'totalEntries',
  PROCESSED_COUNT = 'processedCount',
  CREATED_COUNT = 'createdCount',
  SKIPPED_COUNT = 'skippedCount',
  FAILED_COUNT = 'failedCount',
  RESULTS = 'results',

  // Car log attributes
  CAR_LOG_JOB_ID = 'jobId',
  CAR_LOG_ASSET_ID = 'assetId',
  CAR_LOG_ASSET_TYPE = 'assetType',
  RESTRICT_TO_PROFILE_ID = 'restrictToProfileId',
  S3_KEY = 's3Key',
  FILENAME = 'filename',
  UPLOADED_AT = 'uploadedAt',
  MODELS = 'models',
  EVENT_NAME = 'eventName',
  FETCH_JOB_ID = 'fetchJobId',
  MEDIA_METADATA = 'mediaMetadata',
  RACER_NAME = 'racerName',
  LATER_THAN = 'laterThan',
  ENDED_AT = 'endedAt',
  LOGGING_CAPABLE = 'loggingCapable',
  EXECUTION_ARN = 'executionArn',
  SSM_COMMAND_ID = 'ssmCommandId',
  UPLOAD_KEY = 'uploadKey',
  BATCH_JOB_ID = 'batchJobId',
  SOURCE = 'source',
}

/**
 * Attributes definitions below should use this instead of the raw
 * enum to allow intellisense on item types to work properly.
 * Unable to determine the cause but this works for now.
 */
const Attribute = DynamoDBItemAttribute;

export const METADATA_ATTRIBUTES = {
  [Attribute.CREATED_AT]: {
    type: 'string',
    default: () => new Date().toISOString(),
    readOnly: true,
    required: true,
  },
  [Attribute.UPDATED_AT]: {
    type: 'string',
    default: () => new Date().toISOString(),
    // Watch for changes to any attribute
    watch: '*',
    // Set current timestamp when updated
    set: () => new Date().toISOString(),
    readOnly: true,
    required: true,
  },
  [Attribute.VERSION]: {
    type: 'number',
    default: 1,
    hidden: true,
  },
} satisfies Schema<any, any, any>['attributes'];

export const AVATAR_ATTRIBUTE = {
  type: 'map',
  required: true,
  default: DEFAULT_AVATAR,
  properties: Object.values(AvatarOptionType).reduce(
    (acc, currentVal) => ({
      ...acc,
      [currentVal]: {
        type: 'string',
      },
    }),
    {} as {
      [Option in AvatarOptionType]: {
        type: 'string';
      };
    },
  ),
} satisfies Attribute;

export const OBJECT_AVOIDANCE_CONFIG_ATTRIBUTE = {
  type: 'map',
  properties: {
    [Attribute.NUMBER_OF_OBJECTS]: {
      type: 'number',
      required: true,
    },
    [Attribute.OBJECT_POSITIONS]: {
      type: 'list',
      items: {
        type: 'map',
        properties: {
          [Attribute.TRACK_PERCENTAGE]: {
            type: 'number',
            required: true,
          },
          [Attribute.LANE_NUMBER]: {
            type: 'number',
            required: true,
          },
        },
      },
    },
  },
} satisfies Attribute;

/**
 * The training checkpoint an evaluation or submission uses. Items created before it was recorded have
 * no value and used BEST.
 */
export const CHECKPOINT_ATTRIBUTE = {
  type: Object.values(CheckpointSelection),
  required: false,
  readOnly: true,
} satisfies Attribute;

export const RESETTING_BEHAVIOR_CONFIG_ATTRIBUTE = {
  type: 'map',
  required: true,
  properties: {
    [Attribute.CONTINUOUS_LAP]: {
      type: 'boolean',
      required: true,
    },
    [Attribute.COLLISION_PENALTY_SECONDS]: {
      type: 'number',
    },
    [Attribute.OFF_TRACK_PENALTY_SECONDS]: {
      type: 'number',
    },
  },
} satisfies Attribute;

export const getWorkflowJobAttributes = <
  IsTraining extends boolean,
  IsEvaluationOrSubmission extends (IsTraining extends true ? false : true),
>(
  isTrainingJob: IsTraining,
) =>
  ({
    [Attribute.ASSET_S3_LOCATIONS]: {
      type: 'map',
      readOnly: true,
      required: true,
      default: {
        [Attribute.METRICS_S3_LOCATION]: '',
        [Attribute.SIM_TRACE_S3_LOCATION]: '',
        [Attribute.SIMULATION_HEARTBEAT_S3_LOCATION]: '',
        [Attribute.SIMULATION_YAML_S3_LOCATION]: '',
        [Attribute.VIDEOS_S3_LOCATION]: '',
        [Attribute.PRIMARY_VIDEO_S3_LOCATION]: '',
      },
      watch: [Attribute.NAME],
      set: (_, { modelId, profileId, name: jobName }) => {
        // Generate a single timestamp so all timestamped asset locations (videos,
        // primary video, metrics, sim-trace) share the exact same base prefix.
        // Previously each helper called new Date() independently, so videosS3Location
        // and primaryVideoS3Location could resolve to different prefixes, causing the
        // simulator to upload to one path while lookup happened at another (missing video).
        const timestamp = new Date().toISOString();

        return {
          [Attribute.METRICS_S3_LOCATION]: s3PathHelper.getMetricsS3Location(modelId, profileId, jobName, timestamp),
          [Attribute.SIM_TRACE_S3_LOCATION]: s3PathHelper.getSimTraceS3Location(modelId, profileId, jobName, timestamp),
          [Attribute.SIMULATION_HEARTBEAT_S3_LOCATION]: s3PathHelper.getSimulationHeartbeatS3Location(
            modelId,
            profileId,
            jobName,
          ),
          [Attribute.SIMULATION_YAML_S3_LOCATION]: s3PathHelper.getSimulationYamlS3Location(modelId, profileId),
          [Attribute.VIDEOS_S3_LOCATION]: s3PathHelper.getVideosS3Location(modelId, profileId, jobName, timestamp),
          [Attribute.PRIMARY_VIDEO_S3_LOCATION]: s3PathHelper.getPrimaryVideoS3Location(
            modelId,
            profileId,
            jobName,
            timestamp,
          ),
        };
      },
      properties: {
        [Attribute.METRICS_S3_LOCATION]: {
          type: 'string',
          required: true,
          readOnly: true,
        },
        [Attribute.SIM_TRACE_S3_LOCATION]: {
          type: 'string',
          required: true,
          readOnly: true,
        },
        [Attribute.SIMULATION_YAML_S3_LOCATION]: {
          type: 'string',
          required: true,
          readOnly: true,
        },
        [Attribute.SIMULATION_HEARTBEAT_S3_LOCATION]: {
          type: 'string',
          required: true,
          readOnly: true,
        },
        [Attribute.VIDEOS_S3_LOCATION]: {
          type: 'string',
          required: true,
          readOnly: true,
        },
        [Attribute.PRIMARY_VIDEO_S3_LOCATION]: {
          type: 'string',
          required: true,
          readOnly: true,
        },
        [Attribute.SIMULATION_LOGS_S3_LOCATION]: {
          type: 'string',
        },
        [Attribute.TRAINING_LOGS_S3_LOCATION]: {
          type: 'string',
        },
        [Attribute.LOGS_ARCHIVE_S3_LOCATION]: {
          type: 'string',
        },
      },
    },
    [Attribute.MODEL_ID]: {
      type: CustomAttributeType<ResourceId>('string'),
      readOnly: true,
      required: true,
    },
    [Attribute.PROFILE_ID]: {
      type: CustomAttributeType<ResourceId>('string'),
      readOnly: true,
      required: true,
    },
    [Attribute.RACE_TYPE]: {
      type: Object.values(RaceType),
      readOnly: true,
      required: true,
    },
    [Attribute.START_TIME]: {
      type: 'string',
    },
    [Attribute.END_TIME]: {
      type: 'string',
    },
    [Attribute.SAGEMAKER_JOB_ARN]: {
      type: 'string',
    },
    [Attribute.STATUS]: {
      type: Object.values(JobStatus),
      required: true,
    },
    [Attribute.STATUS_MESSAGE]: {
      type: 'string',
    },
    [Attribute.TERMINATION_CONDITIONS]: {
      type: 'map',
      required: true,
      properties: {
        [Attribute.MAX_TIME_IN_MINUTES]: {
          type: 'number',
          required: true,
          readOnly: true,
        },
        [Attribute.MAX_LAPS]: {
          type: 'number',
          required: !isTrainingJob as IsEvaluationOrSubmission,
          readOnly: true,
        },
      },
    },
    [Attribute.TRACK_CONFIG]: {
      type: 'map',
      required: true,
      properties: {
        [Attribute.TRACK_ID]: {
          type: Object.values(TrackId),
          readOnly: true,
          required: true,
        },
        [Attribute.TRACK_DIRECTION]: {
          type: Object.values(TrackDirection),
          readOnly: true,
          required: true,
        },
      },
    },
    [Attribute.OBJECT_AVOIDANCE_CONFIG]: OBJECT_AVOIDANCE_CONFIG_ATTRIBUTE,
    [Attribute.MIN_EVAL_TRIALS]: {
      type: 'number',
      readOnly: true,
      default: DEFAULT_MIN_EVAL_TRIALS,
    },
    [Attribute.VIDEO_STREAM_URL]: {
      type: 'string',
    },
  }) satisfies Schema<any, any, any>['attributes'];

export const getSubmissionAndRankingSharedAttributes = <
  IsRanking extends boolean,
  IsSubmission extends (IsRanking extends true ? false : true),
>(
  isRanking: IsRanking,
) =>
  ({
    [Attribute.STATS]: {
      type: 'map',
      required: isRanking as IsRanking,
      properties: {
        [Attribute.AVG_LAP_TIME]: {
          type: 'number',
          required: true,
        },
        [Attribute.AVG_RESETS]: {
          type: 'number',
          required: true,
        },
        [Attribute.BEST_LAP_TIME]: {
          type: 'number',
          required: true,
        },
        [Attribute.COLLISION_COUNT]: {
          type: 'number',
          required: true,
        },
        [Attribute.COMPLETED_LAP_COUNT]: {
          type: 'number',
          required: true,
        },
        [Attribute.OFF_TRACK_COUNT]: {
          type: 'number',
          required: true,
        },
        [Attribute.BEST_LAP_OFF_TRACK_COUNT]: {
          type: 'number',
        },
        [Attribute.AVG_LAP_OFF_TRACK_COUNT]: {
          type: 'number',
        },
        [Attribute.RESET_COUNT]: {
          type: 'number',
          required: true,
        },
        [Attribute.TOTAL_LAP_TIME]: {
          type: 'number',
          required: true,
        },
      },
    },
    [Attribute.SUBMISSION_NUMBER]: {
      type: 'number',
      required: true,
    },
    [Attribute.MODEL_NAME]: {
      type: 'string',
      required: true,
      readOnly: !isRanking as IsSubmission,
    },
    [Attribute.RANKING_SCORE]: {
      type: 'number',
      required: isRanking as IsRanking,
    },
    [Attribute.LEADERBOARD_ID]: {
      type: CustomAttributeType<ResourceId>('string'),
      readOnly: true,
      required: true,
    },
    [Attribute.SUBMISSION_ID]: {
      type: CustomAttributeType<ResourceId>('string'),
      default: () => generateResourceId(),
      readOnly: !isRanking as IsSubmission,
      required: true,
    },
  }) satisfies Schema<any, any, any>['attributes'];
