export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4211" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-421-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitybuildingconstruction" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4211" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Building Construction Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4211 community-scale building construction, modelling robot-executed build phases, governor-gated operations, site records, and safety inspections under a forkable OSS business" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-building-construction-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BuildPhase": "phaseId",
  "ConstructionSite": "siteId",
  "RobotOperation": "operationId",
  "SafetyInspection": "inspectionId",
  "ConstructionGovernor": "governorId",
  "NecessityImpactRecord": "impactId"
} as const;
export const ACTION_BINDINGS = {
  "approve-robot-operation": {
    "objectType": "RobotOperation",
    "primaryKey": "operationId"
  },
  "complete-build-phase": {
    "objectType": "BuildPhase",
    "primaryKey": "phaseId"
  },
  "record-safety-inspection": {
    "objectType": "SafetyInspection",
    "primaryKey": "inspectionId"
  },
  "dispatch-robot-mission": {
    "objectType": "RobotOperation",
    "primaryKey": "operationId"
  },
  "assess-necessity-impact": {
    "objectType": "NecessityImpactRecord",
    "primaryKey": "impactId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
