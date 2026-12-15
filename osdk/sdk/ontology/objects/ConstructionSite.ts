import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BuildPhase } from './BuildPhase.js';
import type { SafetyInspection } from './SafetyInspection.js';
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

export namespace ConstructionSite {
  export type PropertyKeys =
    | 'communityName'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'operatorId'
    | 'robotFleetId'
    | 'siteId'
    | 'siteName'
    | 'spentBudget'
    | 'totalBudget'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly inspections: SafetyInspection.ObjectSet;
    readonly phases: BuildPhase.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CommunityName'
     */
    readonly communityName: $PropType['string'] | undefined;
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
     *   display name: 'OperatorId'
     */
    readonly operatorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RobotFleetId'
     */
    readonly robotFleetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteId'
     */
    readonly siteId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SiteName'
     */
    readonly siteName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpentBudget'
     */
    readonly spentBudget: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalBudget'
     */
    readonly totalBudget: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ConstructionSite, ConstructionSite.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConstructionSite.Props = keyof ConstructionSite.Props,
  > = $Osdk.Instance<ConstructionSite, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConstructionSite.Props = keyof ConstructionSite.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ConstructionSite extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ConstructionSite';
  primaryKeyApiName: 'siteId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ConstructionSite.ObjectSet;
    props: ConstructionSite.Props;
    linksType: ConstructionSite.Links;
    strictProps: ConstructionSite.StrictProps;
    requiredProps: 'siteId';
    apiName: 'ConstructionSite';
    description: 'A physical community-scale building site where construction robots and human operators perform ISIC 4211 structural, envelope, and finishing work.';
    displayName: 'Construction Site';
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
      inspections: $ObjectMetadata.Link<SafetyInspection, true>;
      phases: $ObjectMetadata.Link<BuildPhase, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'siteId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CommunityName'
       */
      communityName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'OperatorId'
       */
      operatorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotFleetId'
       */
      robotFleetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteId'
       */
      siteId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteName'
       */
      siteName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpentBudget'
       */
      spentBudget: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalBudget'
       */
      totalBudget: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.ConstructionSite';
    status: 'ACTIVE';
    titleProperty: 'siteId';
    type: 'object';
    visibility: undefined;
  };
}

export const ConstructionSite = {
  type: 'object',
  apiName: 'ConstructionSite',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'siteId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ConstructionSite',
  },
} satisfies ConstructionSite & { internalDoNotUseMetadata: { rid: string } } as ConstructionSite;
