import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeBuildPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualStartDate: {
      displayName: 'ActualStartDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    completionPercentage: {
      displayName: 'CompletionPercentage';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseName: {
      displayName: 'PhaseName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    plannedStartDate: {
      displayName: 'PlannedStartDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sequenceOrder: {
      displayName: 'SequenceOrder';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    siteId: {
      displayName: 'SiteId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    status: {
      displayName: 'Status';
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
   * Marks a build phase as complete after all contained robot operations and inspections have passed.
   */
  export interface Params {
    readonly actualStartDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly completionPercentage?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly phaseId: ActionParam.PrimitiveType<'string'>;

    readonly phaseName: ActionParam.PrimitiveType<'string'>;

    readonly plannedStartDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sequenceOrder: ActionParam.PrimitiveType<'integer'>;

    readonly siteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a build phase as complete after all contained robot operations and inspections have passed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeBuildPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeBuildPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a build phase as complete after all contained robot operations and inspections have passed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [actualStartDate]
 * @param {ActionParam.PrimitiveType<"double">} [completionPercentage]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} phaseId
 * @param {ActionParam.PrimitiveType<"string">} phaseName
 * @param {ActionParam.PrimitiveType<"timestamp">} [plannedStartDate]
 * @param {ActionParam.PrimitiveType<"integer">} sequenceOrder
 * @param {ActionParam.PrimitiveType<"string">} [siteId]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeBuildPhase extends ActionDefinition<completeBuildPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeBuildPhase';
    description: 'Marks a build phase as complete after all contained robot operations and inspections have passed.';
    displayName: 'Complete Build Phase';
    modifiedEntities: {
      BuildPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: completeBuildPhase.ParamsDefinition;
    rid: 'ri.action.complete-build-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-build-phase';

    signatures: completeBuildPhase.Signatures;
  };
  apiName: 'completeBuildPhase';
  type: 'action';
  unsanitizedApiName: 'complete-build-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeBuildPhase: completeBuildPhase = {
  apiName: 'completeBuildPhase',
  type: 'action',
  unsanitizedApiName: 'complete-build-phase',
  osdkMetadata: $osdkMetadata,
};
