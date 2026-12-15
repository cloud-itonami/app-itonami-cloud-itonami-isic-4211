import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4211 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBuildPhase = defineObject({
  apiName: "BuildPhase",
  displayName: "Build Phase",
  pluralDisplayName: "Build Phases",
  description: "A discrete construction phase (foundation, superstructure, envelope, finishing) within a community building project, tracked through the full lifecycle from planning to completion.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    status: str(),
    plannedStartDate: ts(),
    actualStartDate: ts(),
    completionPercentage: dbl(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConstructionSite = defineObject({
  apiName: "ConstructionSite",
  displayName: "Construction Site",
  pluralDisplayName: "Construction Sites",
  description: "A physical community-scale building site where construction robots and human operators perform ISIC 4211 structural, envelope, and finishing work.",
  primaryKeyPropertyApiName: "siteId",
  titlePropertyApiName: "siteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    siteId: str(),
    siteName: str(),
    communityName: str(),
    operatorId: str(),
    totalBudget: dbl(),
    spentBudget: dbl(),
    robotFleetId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotOperation = defineObject({
  apiName: "RobotOperation",
  displayName: "Robot Operation",
  pluralDisplayName: "Robot Operations",
  description: "A single robot-executed task on a construction site, such as bricklaying, 3D printing, lifting, or as-built survey, gated by the Construction Governor.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    operationType: str(),
    riskLevel: str(),
    requiresHumanSignoff: bool(),
    governorDecision: str(),
    telemetryProofId: str(),
    startedAt: ts(),
    phaseId: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyInspection = defineObject({
  apiName: "SafetyInspection",
  displayName: "Safety Inspection",
  pluralDisplayName: "Safety Inspections",
  description: "A formal safety or quality inspection record on a construction site, covering regulatory compliance, worker safety, and structural integrity checks.",
  primaryKeyPropertyApiName: "inspectionId",
  titlePropertyApiName: "inspectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    inspectionId: str(),
    inspectionType: str(),
    findingsCount: int(),
    criticalFindingsCount: int(),
    passed: bool(),
    inspectorId: str(),
    inspectionDate: ts(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConstructionGovernor = defineObject({
  apiName: "ConstructionGovernor",
  displayName: "Construction Governor",
  pluralDisplayName: "Construction Governors",
  description: "The governance entity that gates robot operations and human actions through legal-basis, threshold, and inspection checks, never dispatching hardware itself.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorName: str(),
    legalBasis: str(),
    thresholdPolicy: str(),
    totalDecisions: int(),
    approvalRate: dbl(),
    lastDecisionAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNecessityImpactRecord = defineObject({
  apiName: "NecessityImpactRecord",
  displayName: "Necessity Impact Record",
  pluralDisplayName: "Necessity Impact Records",
  description: "An impact assessment record evaluating the necessity and social impact of a construction operation, aligned with the hermes physai-isic-4211 profile.",
  primaryKeyPropertyApiName: "impactId",
  titlePropertyApiName: "impactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    impactId: str(),
    impactCategory: str(),
    necessityScore: dbl(),
    evidenceId: str(),
    measureId: str(),
    assessedAt: ts(),
    isVerified: bool(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteHasPhases = defineLink({
  apiName: "siteHasPhases",
  one: {
    object: objConstructionSite,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildPhase,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkPhaseContainsOperations = defineLink({
  apiName: "phaseContainsOperations",
  one: {
    object: objBuildPhase,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotOperation,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkSiteHasInspections = defineLink({
  apiName: "siteHasInspections",
  one: {
    object: objConstructionSite,
    metadata: {
      apiName: "inspections",
      displayName: "inspections",
      pluralDisplayName: "inspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyInspection,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkGovernorGatesOperations = defineLink({
  apiName: "governorGatesOperations",
  one: {
    object: objConstructionGovernor,
    metadata: {
      apiName: "gatedOperations",
      displayName: "gatedOperations",
      pluralDisplayName: "gatedOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotOperation,
    metadata: {
      apiName: "governingGovernor",
      displayName: "governingGovernor",
      pluralDisplayName: "governingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkOperationHasImpactRecord = defineLink({
  apiName: "operationHasImpactRecord",
  one: {
    object: objRobotOperation,
    metadata: {
      apiName: "impactRecords",
      displayName: "impactRecords",
      pluralDisplayName: "impactRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNecessityImpactRecord,
    metadata: {
      apiName: "sourceOperation",
      displayName: "sourceOperation",
      pluralDisplayName: "sourceOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const actionApproveRobotOperation = defineCreateObjectAction({
  objectType: objRobotOperation,
  apiName: "approve-robot-operation",
  displayName: "Approve Robot Operation",
  description: "Human sign-off action that approves a high or safety-critical robot operation after governor gating review.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    operationType: reqStr(),
    riskLevel: reqStr(),
    requiresHumanSignoff: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteBuildPhase = defineCreateObjectAction({
  objectType: objBuildPhase,
  apiName: "complete-build-phase",
  displayName: "Complete Build Phase",
  description: "Marks a build phase as complete after all contained robot operations and inspections have passed.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSafetyInspection = defineCreateObjectAction({
  objectType: objSafetyInspection,
  apiName: "record-safety-inspection",
  displayName: "Record Safety Inspection",
  description: "Logs a new safety or quality inspection result against a construction site.",
  status: "active",
  parameterConfiguration: {
    inspectionId: reqStr(),
    inspectionType: reqStr(),
    findingsCount: reqInt(),
    criticalFindingsCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRobotMission = defineCreateObjectAction({
  objectType: objRobotOperation,
  apiName: "dispatch-robot-mission",
  displayName: "Dispatch Robot Mission",
  description: "Initiates a new robot-executed pre-placement verification mission on a construction site.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    operationType: reqStr(),
    riskLevel: reqStr(),
    requiresHumanSignoff: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessNecessityImpact = defineCreateObjectAction({
  objectType: objNecessityImpactRecord,
  apiName: "assess-necessity-impact",
  displayName: "Assess Necessity Impact",
  description: "Runs the necessity_impact analysis pipeline and records the social impact assessment for a construction operation.",
  status: "active",
  parameterConfiguration: {
    impactId: reqStr(),
    impactCategory: reqStr(),
    necessityScore: reqDbl(),
    evidenceId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
