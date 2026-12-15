import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordSafetyTrainingCompletion {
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
    isCertified: {
      displayName: 'IsCertified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    trainingCompletedDate: {
      displayName: 'TrainingCompletedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    trainingHours: {
      displayName: 'TrainingHours';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    trainingProvider: {
      displayName: 'TrainingProvider';
      multiplicity: false;
      nullable: true;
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
   * Logs the completion of mandatory workplace-safety training and issues certification status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCertified: ActionParam.PrimitiveType<'boolean'>;

    readonly trainingCompletedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly trainingHours: ActionParam.PrimitiveType<'integer'>;

    readonly trainingProvider?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs the completion of mandatory workplace-safety training and issues certification status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordSafetyTrainingCompletion.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordSafetyTrainingCompletion.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs the completion of mandatory workplace-safety training and issues certification status.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isCertified
 * @param {ActionParam.PrimitiveType<"timestamp">} trainingCompletedDate
 * @param {ActionParam.PrimitiveType<"integer">} trainingHours
 * @param {ActionParam.PrimitiveType<"string">} [trainingProvider]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordSafetyTrainingCompletion extends ActionDefinition<recordSafetyTrainingCompletion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSafetyTrainingCompletion';
    description: 'Logs the completion of mandatory workplace-safety training and issues certification status.';
    displayName: 'Record Safety Training Completion';
    modifiedEntities: {
      WorkplaceSafetyTrainingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordSafetyTrainingCompletion.ParamsDefinition;
    rid: 'ri.action.record-safety-training-completion';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-safety-training-completion';

    signatures: recordSafetyTrainingCompletion.Signatures;
  };
  apiName: 'recordSafetyTrainingCompletion';
  type: 'action';
  unsanitizedApiName: 'record-safety-training-completion';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordSafetyTrainingCompletion: recordSafetyTrainingCompletion = {
  apiName: 'recordSafetyTrainingCompletion',
  type: 'action',
  unsanitizedApiName: 'record-safety-training-completion',
  osdkMetadata: $osdkMetadata,
};
