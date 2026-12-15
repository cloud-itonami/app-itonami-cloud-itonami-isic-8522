import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerStudentIntake {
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
    enrollmentDate: {
      displayName: 'EnrollmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isEligible: {
      displayName: 'IsEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    priorEducationLevel: {
      displayName: 'PriorEducationLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    studentName: {
      displayName: 'StudentName';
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
   * Creates a new student intake record with eligibility evaluation based on prior education and application data.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enrollmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly priorEducationLevel: ActionParam.PrimitiveType<'string'>;

    readonly studentName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new student intake record with eligibility evaluation based on prior education and application data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerStudentIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerStudentIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new student intake record with eligibility evaluation based on prior education and application data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} enrollmentDate
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEligible]
 * @param {ActionParam.PrimitiveType<"string">} priorEducationLevel
 * @param {ActionParam.PrimitiveType<"string">} studentName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerStudentIntake extends ActionDefinition<registerStudentIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerStudentIntake';
    description: 'Creates a new student intake record with eligibility evaluation based on prior education and application data.';
    displayName: 'Register Student Intake';
    modifiedEntities: {
      StudentIntakeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerStudentIntake.ParamsDefinition;
    rid: 'ri.action.register-student-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-student-intake';

    signatures: registerStudentIntake.Signatures;
  };
  apiName: 'registerStudentIntake';
  type: 'action';
  unsanitizedApiName: 'register-student-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerStudentIntake: registerStudentIntake = {
  apiName: 'registerStudentIntake',
  type: 'action',
  unsanitizedApiName: 'register-student-intake',
  osdkMetadata: $osdkMetadata,
};
