export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1113" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-111-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiisco1113villageadmin" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1113" as const;
export const ONTOLOGY_DISPLAY_NAME = "Traditional Chief Administrative Support" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 1113 (Traditional Chiefs and Heads of Villages) covering administrative back-office support, correspondence, meeting scheduling, and record-keeping under governor-gated actor cont" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-isco-1113-village-admin-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VillageCommunity": "entityId",
  "ChiefRecord": "entityId",
  "CorrespondenceDraft": "entityId",
  "CommunityMeeting": "entityId",
  "AdministrativeRecord": "entityId",
  "GovernorPolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "draft-correspondence": {
    "objectType": "CorrespondenceDraft",
    "primaryKey": "entityId"
  },
  "schedule-community-meeting": {
    "objectType": "CommunityMeeting",
    "primaryKey": "entityId"
  },
  "log-administrative-record": {
    "objectType": "AdministrativeRecord",
    "primaryKey": "entityId"
  },
  "review-correspondence-draft": {
    "objectType": "CorrespondenceDraft",
    "primaryKey": "entityId"
  },
  "sign-correspondence": {
    "objectType": "CorrespondenceDraft",
    "primaryKey": "entityId"
  },
  "update-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
