import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logAdministrativeRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    archiveStatus: {
      displayName: 'ArchiveStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    recordContent: {
      displayName: 'RecordContent';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordType: {
      displayName: 'RecordType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Logs a new administrative record (population, resource registration, etc.) for the chief's verification.
   */
  export interface Params {
    readonly archiveStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly loggedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly recordContent: ActionParam.PrimitiveType<'string'>;

    readonly recordType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a new administrative record (population, resource registration, etc.) for the chief's verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logAdministrativeRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logAdministrativeRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a new administrative record (population, resource registration, etc.) for the chief's verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [archiveStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} loggedAt
 * @param {ActionParam.PrimitiveType<"string">} recordContent
 * @param {ActionParam.PrimitiveType<"string">} recordType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logAdministrativeRecord extends ActionDefinition<logAdministrativeRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logAdministrativeRecord';
    description: "Logs a new administrative record (population, resource registration, etc.) for the chief's verification.";
    displayName: 'Log Administrative Record';
    modifiedEntities: {
      AdministrativeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logAdministrativeRecord.ParamsDefinition;
    rid: 'ri.action.log-administrative-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-administrative-record';

    signatures: logAdministrativeRecord.Signatures;
  };
  apiName: 'logAdministrativeRecord';
  type: 'action';
  unsanitizedApiName: 'log-administrative-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const logAdministrativeRecord: logAdministrativeRecord = {
  apiName: 'logAdministrativeRecord',
  type: 'action',
  unsanitizedApiName: 'log-administrative-record',
  osdkMetadata: $osdkMetadata,
};
