import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace performIntegrityScreening {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hasViolations: {
      displayName: 'HasViolations';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    integrityScore: {
      displayName: 'IntegrityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    reviewerNotes: {
      displayName: 'ReviewerNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    screeningDate: {
      displayName: 'ScreeningDate';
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
   * Triggers an academic integrity review and records the screening outcome for a student.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasViolations: ActionParam.PrimitiveType<'boolean'>;

    readonly integrityScore: ActionParam.PrimitiveType<'double'>;

    readonly reviewerNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly screeningDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers an academic integrity review and records the screening outcome for a student.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: performIntegrityScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<performIntegrityScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers an academic integrity review and records the screening outcome for a student.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hasViolations
 * @param {ActionParam.PrimitiveType<"double">} integrityScore
 * @param {ActionParam.PrimitiveType<"string">} [reviewerNotes]
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface performIntegrityScreening extends ActionDefinition<performIntegrityScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'performIntegrityScreening';
    description: 'Triggers an academic integrity review and records the screening outcome for a student.';
    displayName: 'Perform Academic Integrity Screening';
    modifiedEntities: {
      AcademicIntegrityScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: performIntegrityScreening.ParamsDefinition;
    rid: 'ri.action.perform-integrity-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'perform-integrity-screening';

    signatures: performIntegrityScreening.Signatures;
  };
  apiName: 'performIntegrityScreening';
  type: 'action';
  unsanitizedApiName: 'perform-integrity-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const performIntegrityScreening: performIntegrityScreening = {
  apiName: 'performIntegrityScreening',
  type: 'action',
  unsanitizedApiName: 'perform-integrity-screening',
  osdkMetadata: $osdkMetadata,
};
