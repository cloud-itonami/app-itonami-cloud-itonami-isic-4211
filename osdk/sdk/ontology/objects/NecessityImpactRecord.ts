import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RobotOperation } from './RobotOperation.js';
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

export namespace NecessityImpactRecord {
  export type PropertyKeys =
    | 'assessedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'evidenceId'
    | 'executionMode'
    | 'governanceStatus'
    | 'impactCategory'
    | 'impactId'
    | 'isVerified'
    | 'measureId'
    | 'necessityScore'
    | 'operationId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceOperation: $SingleLinkAccessor<RobotOperation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssessedAt'
     */
    readonly assessedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'EvidenceId'
     */
    readonly evidenceId: $PropType['string'] | undefined;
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
     *   display name: 'ImpactCategory'
     */
    readonly impactCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ImpactId'
     */
    readonly impactId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasureId'
     */
    readonly measureId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NecessityScore'
     */
    readonly necessityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationId'
     */
    readonly operationId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<NecessityImpactRecord, NecessityImpactRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NecessityImpactRecord.Props = keyof NecessityImpactRecord.Props,
  > = $Osdk.Instance<NecessityImpactRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NecessityImpactRecord.Props = keyof NecessityImpactRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface NecessityImpactRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'NecessityImpactRecord';
  primaryKeyApiName: 'impactId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: NecessityImpactRecord.ObjectSet;
    props: NecessityImpactRecord.Props;
    linksType: NecessityImpactRecord.Links;
    strictProps: NecessityImpactRecord.StrictProps;
    requiredProps: 'impactId';
    apiName: 'NecessityImpactRecord';
    description: 'An impact assessment record evaluating the necessity and social impact of a construction operation, aligned with the hermes physai-isic-4211 profile.';
    displayName: 'Necessity Impact Record';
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
      sourceOperation: $ObjectMetadata.Link<RobotOperation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'impactId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssessedAt'
       */
      assessedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'EvidenceId'
       */
      evidenceId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ImpactCategory'
       */
      impactCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ImpactId'
       */
      impactId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasureId'
       */
      measureId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NecessityScore'
       */
      necessityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationId'
       */
      operationId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.NecessityImpactRecord';
    status: 'ACTIVE';
    titleProperty: 'impactId';
    type: 'object';
    visibility: undefined;
  };
}

export const NecessityImpactRecord = {
  type: 'object',
  apiName: 'NecessityImpactRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'impactId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.NecessityImpactRecord',
  },
} satisfies NecessityImpactRecord & { internalDoNotUseMetadata: { rid: string } } as NecessityImpactRecord;
