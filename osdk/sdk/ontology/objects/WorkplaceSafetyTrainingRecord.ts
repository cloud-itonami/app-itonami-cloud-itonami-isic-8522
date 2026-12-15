import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StudentIntakeRecord } from './StudentIntakeRecord.js';
import type { CertificationFinalization } from './CertificationFinalization.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WorkplaceSafetyTrainingRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCertified'
    | 'trainingCompletedDate'
    | 'trainingHours'
    | 'trainingProvider'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly certificationFinalizations: CertificationFinalization.ObjectSet;
    readonly studentIntakeRecord: $SingleLinkAccessor<StudentIntakeRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCertified'
     */
    readonly isCertified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrainingCompletedDate'
     */
    readonly trainingCompletedDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrainingHours'
     */
    readonly trainingHours: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrainingProvider'
     */
    readonly trainingProvider: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<
    WorkplaceSafetyTrainingRecord,
    WorkplaceSafetyTrainingRecord.ObjectSet
  > {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkplaceSafetyTrainingRecord.Props = keyof WorkplaceSafetyTrainingRecord.Props,
  > = $Osdk.Instance<WorkplaceSafetyTrainingRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkplaceSafetyTrainingRecord.Props = keyof WorkplaceSafetyTrainingRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WorkplaceSafetyTrainingRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WorkplaceSafetyTrainingRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WorkplaceSafetyTrainingRecord.ObjectSet;
    props: WorkplaceSafetyTrainingRecord.Props;
    linksType: WorkplaceSafetyTrainingRecord.Links;
    strictProps: WorkplaceSafetyTrainingRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'WorkplaceSafetyTrainingRecord';
    description: 'A record tracking completion and status of mandatory workplace-safety training for a student in a vocational program.';
    displayName: 'Workplace Safety Training Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      certificationFinalizations: $ObjectMetadata.Link<CertificationFinalization, true>;
      studentIntakeRecord: $ObjectMetadata.Link<StudentIntakeRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCertified'
       */
      isCertified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrainingCompletedDate'
       */
      trainingCompletedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrainingHours'
       */
      trainingHours: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrainingProvider'
       */
      trainingProvider: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WorkplaceSafetyTrainingRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const WorkplaceSafetyTrainingRecord = {
  type: 'object',
  apiName: 'WorkplaceSafetyTrainingRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WorkplaceSafetyTrainingRecord',
  },
} satisfies WorkplaceSafetyTrainingRecord & {
  internalDoNotUseMetadata: { rid: string };
} as WorkplaceSafetyTrainingRecord;
