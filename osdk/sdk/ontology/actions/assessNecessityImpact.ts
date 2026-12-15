import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assessNecessityImpact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessedAt: {
      displayName: 'AssessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    evidenceId: {
      displayName: 'EvidenceId';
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
    impactCategory: {
      displayName: 'ImpactCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    impactId: {
      displayName: 'ImpactId';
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
    measureId: {
      displayName: 'MeasureId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    necessityScore: {
      displayName: 'NecessityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    operationId: {
      displayName: 'OperationId';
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
   * Runs the necessity_impact analysis pipeline and records the social impact assessment for a construction operation.
   */
  export interface Params {
    readonly assessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evidenceId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly impactCategory: ActionParam.PrimitiveType<'string'>;

    readonly impactId: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measureId?: ActionParam.PrimitiveType<'string'> | null;

    readonly necessityScore: ActionParam.PrimitiveType<'double'>;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the necessity_impact analysis pipeline and records the social impact assessment for a construction operation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assessNecessityImpact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assessNecessityImpact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the necessity_impact analysis pipeline and records the social impact assessment for a construction operation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} evidenceId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} impactCategory
 * @param {ActionParam.PrimitiveType<"string">} impactId
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} [measureId]
 * @param {ActionParam.PrimitiveType<"double">} necessityScore
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assessNecessityImpact extends ActionDefinition<assessNecessityImpact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assessNecessityImpact';
    description: 'Runs the necessity_impact analysis pipeline and records the social impact assessment for a construction operation.';
    displayName: 'Assess Necessity Impact';
    modifiedEntities: {
      NecessityImpactRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: assessNecessityImpact.ParamsDefinition;
    rid: 'ri.action.assess-necessity-impact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assess-necessity-impact';

    signatures: assessNecessityImpact.Signatures;
  };
  apiName: 'assessNecessityImpact';
  type: 'action';
  unsanitizedApiName: 'assess-necessity-impact';
  osdkMetadata: typeof $osdkMetadata;
}

export const assessNecessityImpact: assessNecessityImpact = {
  apiName: 'assessNecessityImpact',
  type: 'action',
  unsanitizedApiName: 'assess-necessity-impact',
  osdkMetadata: $osdkMetadata,
};
