import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleCommunityMeeting {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expectedAttendees: {
      displayName: 'ExpectedAttendees';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isHeld: {
      displayName: 'IsHeld';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    meetingLocation: {
      displayName: 'MeetingLocation';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    meetingTitle: {
      displayName: 'MeetingTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Schedules a new community meeting on the chief's authority, recording date, location, and expected attendees.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedAttendees: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHeld?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly meetingLocation?: ActionParam.PrimitiveType<'string'> | null;

    readonly meetingTitle: ActionParam.PrimitiveType<'string'>;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Schedules a new community meeting on the chief's authority, recording date, location, and expected attendees.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleCommunityMeeting.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleCommunityMeeting.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Schedules a new community meeting on the chief's authority, recording date, location, and expected attendees.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} expectedAttendees
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHeld]
 * @param {ActionParam.PrimitiveType<"string">} [meetingLocation]
 * @param {ActionParam.PrimitiveType<"string">} meetingTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleCommunityMeeting extends ActionDefinition<scheduleCommunityMeeting.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleCommunityMeeting';
    description: "Schedules a new community meeting on the chief's authority, recording date, location, and expected attendees.";
    displayName: 'Schedule Community Meeting';
    modifiedEntities: {
      CommunityMeeting: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleCommunityMeeting.ParamsDefinition;
    rid: 'ri.action.schedule-community-meeting';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-community-meeting';

    signatures: scheduleCommunityMeeting.Signatures;
  };
  apiName: 'scheduleCommunityMeeting';
  type: 'action';
  unsanitizedApiName: 'schedule-community-meeting';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleCommunityMeeting: scheduleCommunityMeeting = {
  apiName: 'scheduleCommunityMeeting',
  type: 'action',
  unsanitizedApiName: 'schedule-community-meeting',
  osdkMetadata: $osdkMetadata,
};
