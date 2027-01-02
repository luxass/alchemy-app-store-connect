// Creation requires a reviewed identity and a way to find it before writing.
// A related collection scopes the identity to the create request's parent.
export const identities: Record<string, string[]> = {
  AccessibilityDeclaration: ["deviceFamily"],
  AndroidToIosAppMappingDetail: ["packageName"],
  AppCustomProductPage: ["name"],
  AppEvent: ["referenceName"],
  AppStoreVersion: ["platform", "versionString"],
  AppStoreVersionExperiment: ["name"],
  AppStoreVersionExperimentV2: ["platform", "name"],
  BackgroundAsset: ["assetPackIdentifier"],
  BetaTester: ["email"],
  GameCenterGroup: ["referenceName"],
  GameCenterMatchmakingRuleSet: ["referenceName"],
  GameCenterMatchmakingRule: ["referenceName"],
  GameCenterMatchmakingTeam: ["referenceName"],
  InAppPurchaseV2: ["productId"],
  MerchantId: ["identifier"],
  PassTypeId: ["identifier"],
  RetentionMessage: ["referenceName"],
  Subscription: ["productId"],
  SubscriptionGroup: ["referenceName"],
};

// Only adopt and edit these records. Provisioning, publishing, revocation,
// financial changes and write-only fields stay explicit operations.
export const editable: Record<string, string[]> = {
  AppAssetLibraryImage: ["referenceName"],
  AppAssetLibraryVideo: ["referenceName", "previewFrameTimeCode"],
  AppClipAdvancedExperience: ["action", "defaultLanguage", "isPoweredBy", "businessCategory"],
  AppClipDefaultExperience: ["action"],
  AppClipAppStoreReviewDetail: ["invocationUrls"],
  AppCustomProductPageVersion: ["deepLink"],
  AppEventVideoClip: ["previewFrameTimeCode"],
  AppPreview: ["previewFrameTimeCode"],
  AppStoreReviewDetail: [
    "contactFirstName",
    "contactLastName",
    "contactPhone",
    "contactEmail",
    "notes",
  ],
  AppStoreVersionExperimentTreatment: ["name", "appIconName"],
  BetaAppClipInvocation: ["url"],
  BetaAppReviewDetail: [
    "contactFirstName",
    "contactLastName",
    "contactPhone",
    "contactEmail",
    "notes",
  ],
  BetaLicenseAgreement: ["agreementText"],
  BuildBetaDetail: ["autoNotifyEnabled"],
  CiWorkflow: ["name", "description", "clean", "containerFilePath"],
  Device: ["name"],
  GameCenterAchievement: ["referenceName", "points", "showBeforeEarned"],
  GameCenterAchievementV2: ["referenceName", "points", "showBeforeEarned"],
  GameCenterActivity: [
    "referenceName",
    "minimumPlayersCount",
    "maximumPlayersCount",
    "supportsPartyCode",
  ],
  GameCenterActivityVersion: ["fallbackUrl"],
  GameCenterChallenge: ["referenceName"],
  GameCenterDetail: ["challengeEnabled"],
  GameCenterLeaderboard: ["referenceName", "defaultFormatter", "scoreRangeStart", "scoreRangeEnd"],
  GameCenterLeaderboardV2: [
    "referenceName",
    "defaultFormatter",
    "scoreRangeStart",
    "scoreRangeEnd",
  ],
  GameCenterLeaderboardSet: ["referenceName"],
  GameCenterLeaderboardSetV2: ["referenceName"],
  GameCenterMatchmakingQueue: ["classicMatchmakingBundleIds"],
  Nomination: ["name", "description", "notes"],
  Webhook: ["enabled", "eventTypes", "name", "url"],
};

// Apple exposes these records only through their parent or collection.
export const indirect: Record<string, string[]> = {
  ageRatingDeclarations: ["appInfos_ageRatingDeclaration_getToOneRelated", "appInfoId"],
  betaRecruitmentCriteria: ["betaGroups_betaRecruitmentCriteria_getToOneRelated", "betaGroupId"],
  marketplaceSearchDetails: ["apps_marketplaceSearchDetail_getToOneRelated", "appId"],
  marketplaceWebhooks: ["marketplaceWebhooks_getCollection"],
  sandboxTestersV2: ["sandboxTestersV2_getCollection"],
};

// Never copy signed upload operations, delivery URLs or demo credentials into state.
// These resources expose their managed metadata plus a few safe display fields.
export const projectAttributes: Record<string, string[]> = {
  AppAssetLibraryImage: ["fileName", "fileSize", "category", "state"],
  AppAssetLibraryVideo: ["fileName", "fileSize", "category", "state"],
  AppEventVideoClip: ["fileName", "fileSize", "appEventAssetType"],
  AppPreview: ["fileName", "fileSize", "mimeType"],
  AppStoreReviewDetail: [],
  BetaAppReviewDetail: [],
};

export const omitOnCreate: Record<string, string[]> = {
  Subscription: ["familySharable"],
  InAppPurchaseV2: ["familySharable"],
};

// One owner per edge. Use individualTesters rather than a tester's potentially
// inherited builds. Never infer membership lifecycles from a collection PATCH.
export const memberships: [string, string, string, string, string, string?][] = [
  ["BetaGroupBetaTester", "v1/betaGroups", "betaTesters", "betaGroupId", "betaTesterId"],
  ["BetaGroupBuild", "v1/betaGroups", "builds", "betaGroupId", "buildId", "hasAccessToAllBuilds"],
  ["BuildIndividualTester", "v1/builds", "individualTesters", "buildId", "betaTesterId"],
  [
    "AppCustomProductPageLocalizationSearchKeyword",
    "v1/appCustomProductPageLocalizations",
    "searchKeywords",
    "appCustomProductPageLocalizationId",
    "appKeywordId",
  ],
  [
    "AppStoreVersionLocalizationSearchKeyword",
    "v1/appStoreVersionLocalizations",
    "searchKeywords",
    "appStoreVersionLocalizationId",
    "appKeywordId",
  ],
  [
    "GameCenterAppVersionCompatibilityVersion",
    "v1/gameCenterAppVersions",
    "compatibilityVersions",
    "gameCenterAppVersionId",
    "compatibilityVersionId",
  ],
  [
    "GameCenterLeaderboardSetGameCenterLeaderboard",
    "v2/gameCenterLeaderboardSets",
    "gameCenterLeaderboards",
    "gameCenterLeaderboardSetId",
    "gameCenterLeaderboardId",
  ],
  [
    "SubscriptionRetentionMessageOffer",
    "v1/subscriptions",
    "retentionMessageOffers",
    "subscriptionId",
    "retentionOfferId",
  ],
  ["UserVisibleApp", "v1/users", "visibleApps", "userId", "appId", "allAppsVisible"],
];
