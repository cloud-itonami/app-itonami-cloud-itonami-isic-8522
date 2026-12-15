import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeGraduation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    diplomaNumber: {
      displayName: 'DiplomaNumber';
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
    graduationDate: {
      displayName: 'GraduationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isGraduated: {
      displayName: 'IsGraduated';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    transcriptVersion: {
      displayName: 'TranscriptVersion';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Executes the final graduation administrative step, issuing the diploma and closing the student's academic record.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly diplomaNumber: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly graduationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isGraduated: ActionParam.PrimitiveType<'boolean'>;

    readonly transcriptVersion?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes the final graduation administrative step, issuing the diploma and closing the student's academic record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeGraduation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeGraduation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes the final graduation administrative step, issuing the diploma and closing the student's academic record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} diplomaNumber
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} graduationDate
 * @param {ActionParam.PrimitiveType<"boolean">} isGraduated
 * @param {ActionParam.PrimitiveType<"integer">} [transcriptVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeGraduation extends ActionDefinition<finalizeGraduation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeGraduation';
    description: "Executes the final graduation administrative step, issuing the diploma and closing the student's academic record.";
    displayName: 'Finalize Graduation';
    modifiedEntities: {
      GraduationFinalization: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeGraduation.ParamsDefinition;
    rid: 'ri.action.finalize-graduation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-graduation';

    signatures: finalizeGraduation.Signatures;
  };
  apiName: 'finalizeGraduation';
  type: 'action';
  unsanitizedApiName: 'finalize-graduation';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeGraduation: finalizeGraduation = {
  apiName: 'finalizeGraduation',
  type: 'action',
  unsanitizedApiName: 'finalize-graduation',
  osdkMetadata: $osdkMetadata,
};
