import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reviewCorrespondenceDraft {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    draftContent: {
      displayName: 'DraftContent';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isReviewed: {
      displayName: 'IsReviewed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    isSigned: {
      displayName: 'IsSigned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    subjectLine: {
      displayName: 'SubjectLine';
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
   * Marks a correspondence draft as reviewed by the chief, updating the review status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftContent: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReviewed: ActionParam.PrimitiveType<'boolean'>;

    readonly isSigned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly subjectLine: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a correspondence draft as reviewed by the chief, updating the review status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reviewCorrespondenceDraft.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reviewCorrespondenceDraft.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a correspondence draft as reviewed by the chief, updating the review status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} draftContent
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isReviewed
 * @param {ActionParam.PrimitiveType<"boolean">} [isSigned]
 * @param {ActionParam.PrimitiveType<"string">} subjectLine
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reviewCorrespondenceDraft extends ActionDefinition<reviewCorrespondenceDraft.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reviewCorrespondenceDraft';
    description: 'Marks a correspondence draft as reviewed by the chief, updating the review status.';
    displayName: 'Review Correspondence Draft';
    modifiedEntities: {
      CorrespondenceDraft: {
        created: true;
        modified: false;
      };
    };
    parameters: reviewCorrespondenceDraft.ParamsDefinition;
    rid: 'ri.action.review-correspondence-draft';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'review-correspondence-draft';

    signatures: reviewCorrespondenceDraft.Signatures;
  };
  apiName: 'reviewCorrespondenceDraft';
  type: 'action';
  unsanitizedApiName: 'review-correspondence-draft';
  osdkMetadata: typeof $osdkMetadata;
}

export const reviewCorrespondenceDraft: reviewCorrespondenceDraft = {
  apiName: 'reviewCorrespondenceDraft',
  type: 'action',
  unsanitizedApiName: 'review-correspondence-draft',
  osdkMetadata: $osdkMetadata,
};
