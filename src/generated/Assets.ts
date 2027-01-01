// Generated from App Store Connect 4.6.1 by scripts/codegen/generate.ts. Do not edit.
import type { RequestFor } from "../client.js";

export interface AssetFile {
  file: string;
  fileName?: string;
}
export interface AssetInputs {
  appAssetLibraryImages: AssetFile & { assetLibraryId: string } & {
    placementIds?: readonly string[];
  } & Omit<
      RequestFor<"appAssetLibraryImages_createInstance">["body"]["data"]["attributes"],
      "fileName" | "fileSize"
    >;
  appAssetLibraryVideos: AssetFile & { assetLibraryId: string } & {
    placementIds?: readonly string[];
  } & Omit<
      RequestFor<"appAssetLibraryVideos_createInstance">["body"]["data"]["attributes"],
      "fileName" | "fileSize"
    >;
  appClipAdvancedExperienceImages: AssetFile;
  appClipHeaderImages: AssetFile & { appClipDefaultExperienceLocalizationId: string };
  appEncryptionDeclarationDocuments: AssetFile & { appEncryptionDeclarationId: string };
  appEventScreenshots: AssetFile & { appEventLocalizationId: string } & Omit<
      RequestFor<"appEventScreenshots_createInstance">["body"]["data"]["attributes"],
      "fileName" | "fileSize"
    >;
  appEventVideoClips: AssetFile & { appEventLocalizationId: string } & Omit<
      RequestFor<"appEventVideoClips_createInstance">["body"]["data"]["attributes"],
      "fileName" | "fileSize"
    >;
  appPreviews: AssetFile & { appPreviewSetId: string } & Omit<
      RequestFor<"appPreviews_createInstance">["body"]["data"]["attributes"],
      "fileName" | "fileSize"
    >;
  appScreenshots: AssetFile & { appScreenshotSetId: string };
  appStoreReviewAttachments: AssetFile & { appStoreReviewDetailId: string };
  gameCenterAchievementImagesV2: AssetFile & { localizationId: string };
  gameCenterActivityImages: AssetFile &
    ({ localizationId: string; versionId?: never } | { localizationId?: never; versionId: string });
  gameCenterChallengeImages: AssetFile &
    ({ localizationId: string; versionId?: never } | { localizationId?: never; versionId: string });
  gameCenterLeaderboardImagesV2: AssetFile & { localizationId: string };
  gameCenterLeaderboardSetImagesV2: AssetFile & { localizationId: string };
  inAppPurchaseAppStoreReviewScreenshots: AssetFile & { inAppPurchaseV2Id: string };
  inAppPurchaseImages: AssetFile & { inAppPurchaseId: string };
  inAppPurchaseImagesV2: AssetFile & { versionId: string };
  routingAppCoverages: AssetFile & { appStoreVersionId: string };
  subscriptionAppStoreReviewScreenshots: AssetFile & { subscriptionId: string };
  subscriptionImages: AssetFile & { subscriptionId: string };
  subscriptionImagesV2: AssetFile & { versionId: string };
}

export const assets = {
  appAssetLibraryImages: {
    type: "appAssetLibraryImages",
    reserve: "appAssetLibraryImages_createInstance",
    commit: "appAssetLibraryImages_updateInstance",
    read: "appAssetLibraryImages_getInstance",
    checksum: false,
    parents: [{ name: "assetLibrary", target: "appAssetLibraries", key: "assetLibraryId" }],
    placements: true,
    extra: { category: ["CREATIVE_ASSETS", "APP_SCREENSHOTS_AND_PREVIEWS"], referenceName: null },
    required: ["category"],
  },
  appAssetLibraryVideos: {
    type: "appAssetLibraryVideos",
    reserve: "appAssetLibraryVideos_createInstance",
    commit: "appAssetLibraryVideos_updateInstance",
    read: "appAssetLibraryVideos_getInstance",
    checksum: false,
    parents: [{ name: "assetLibrary", target: "appAssetLibraries", key: "assetLibraryId" }],
    placements: true,
    extra: {
      category: ["CREATIVE_ASSETS", "APP_SCREENSHOTS_AND_PREVIEWS"],
      previewFrameTimeCode: null,
      referenceName: null,
    },
    required: ["category"],
  },
  appClipAdvancedExperienceImages: {
    type: "appClipAdvancedExperienceImages",
    reserve: "appClipAdvancedExperienceImages_createInstance",
    commit: "appClipAdvancedExperienceImages_updateInstance",
    read: "appClipAdvancedExperienceImages_getInstance",
    checksum: true,
    parents: [],
    placements: false,
    extra: {},
    required: [],
  },
  appClipHeaderImages: {
    type: "appClipHeaderImages",
    reserve: "appClipHeaderImages_createInstance",
    commit: "appClipHeaderImages_updateInstance",
    read: "appClipHeaderImages_getInstance",
    checksum: true,
    parents: [
      {
        name: "appClipDefaultExperienceLocalization",
        target: "appClipDefaultExperienceLocalizations",
        key: "appClipDefaultExperienceLocalizationId",
      },
    ],
    placements: false,
    extra: {},
    required: [],
  },
  appEncryptionDeclarationDocuments: {
    type: "appEncryptionDeclarationDocuments",
    reserve: "appEncryptionDeclarationDocuments_createInstance",
    commit: "appEncryptionDeclarationDocuments_updateInstance",
    read: "appEncryptionDeclarationDocuments_getInstance",
    checksum: true,
    parents: [
      {
        name: "appEncryptionDeclaration",
        target: "appEncryptionDeclarations",
        key: "appEncryptionDeclarationId",
      },
    ],
    placements: false,
    extra: {},
    required: [],
  },
  appEventScreenshots: {
    type: "appEventScreenshots",
    reserve: "appEventScreenshots_createInstance",
    commit: "appEventScreenshots_updateInstance",
    read: "appEventScreenshots_getInstance",
    checksum: false,
    parents: [
      {
        name: "appEventLocalization",
        target: "appEventLocalizations",
        key: "appEventLocalizationId",
      },
    ],
    placements: false,
    extra: { appEventAssetType: ["EVENT_CARD", "EVENT_DETAILS_PAGE"] },
    required: ["appEventAssetType"],
  },
  appEventVideoClips: {
    type: "appEventVideoClips",
    reserve: "appEventVideoClips_createInstance",
    commit: "appEventVideoClips_updateInstance",
    read: "appEventVideoClips_getInstance",
    checksum: false,
    parents: [
      {
        name: "appEventLocalization",
        target: "appEventLocalizations",
        key: "appEventLocalizationId",
      },
    ],
    placements: false,
    extra: { previewFrameTimeCode: null, appEventAssetType: ["EVENT_CARD", "EVENT_DETAILS_PAGE"] },
    required: ["appEventAssetType"],
  },
  appPreviews: {
    type: "appPreviews",
    reserve: "appPreviews_createInstance",
    commit: "appPreviews_updateInstance",
    read: "appPreviews_getInstance",
    checksum: true,
    parents: [{ name: "appPreviewSet", target: "appPreviewSets", key: "appPreviewSetId" }],
    placements: false,
    extra: { previewFrameTimeCode: null, mimeType: null },
    required: [],
  },
  appScreenshots: {
    type: "appScreenshots",
    reserve: "appScreenshots_createInstance",
    commit: "appScreenshots_updateInstance",
    read: "appScreenshots_getInstance",
    checksum: true,
    parents: [{ name: "appScreenshotSet", target: "appScreenshotSets", key: "appScreenshotSetId" }],
    placements: false,
    extra: {},
    required: [],
  },
  appStoreReviewAttachments: {
    type: "appStoreReviewAttachments",
    reserve: "appStoreReviewAttachments_createInstance",
    commit: "appStoreReviewAttachments_updateInstance",
    read: "appStoreReviewAttachments_getInstance",
    checksum: true,
    parents: [
      {
        name: "appStoreReviewDetail",
        target: "appStoreReviewDetails",
        key: "appStoreReviewDetailId",
      },
    ],
    placements: false,
    extra: {},
    required: [],
  },
  gameCenterAchievementImagesV2: {
    type: "gameCenterAchievementImages",
    reserve: "gameCenterAchievementImagesV2_createInstance",
    commit: "gameCenterAchievementImagesV2_updateInstance",
    read: "gameCenterAchievementImagesV2_getInstance",
    checksum: false,
    parents: [
      { name: "localization", target: "gameCenterAchievementLocalizations", key: "localizationId" },
    ],
    placements: false,
    extra: {},
    required: [],
  },
  gameCenterActivityImages: {
    type: "gameCenterActivityImages",
    reserve: "gameCenterActivityImages_createInstance",
    commit: "gameCenterActivityImages_updateInstance",
    read: "gameCenterActivityImages_getInstance",
    checksum: false,
    parents: [
      { name: "localization", target: "gameCenterActivityLocalizations", key: "localizationId" },
      { name: "version", target: "gameCenterActivityVersions", key: "versionId" },
    ],
    placements: false,
    extra: {},
    required: [],
  },
  gameCenterChallengeImages: {
    type: "gameCenterChallengeImages",
    reserve: "gameCenterChallengeImages_createInstance",
    commit: "gameCenterChallengeImages_updateInstance",
    read: "gameCenterChallengeImages_getInstance",
    checksum: false,
    parents: [
      { name: "localization", target: "gameCenterChallengeLocalizations", key: "localizationId" },
      { name: "version", target: "gameCenterChallengeVersions", key: "versionId" },
    ],
    placements: false,
    extra: {},
    required: [],
  },
  gameCenterLeaderboardImagesV2: {
    type: "gameCenterLeaderboardImages",
    reserve: "gameCenterLeaderboardImagesV2_createInstance",
    commit: "gameCenterLeaderboardImagesV2_updateInstance",
    read: "gameCenterLeaderboardImagesV2_getInstance",
    checksum: false,
    parents: [
      { name: "localization", target: "gameCenterLeaderboardLocalizations", key: "localizationId" },
    ],
    placements: false,
    extra: {},
    required: [],
  },
  gameCenterLeaderboardSetImagesV2: {
    type: "gameCenterLeaderboardSetImages",
    reserve: "gameCenterLeaderboardSetImagesV2_createInstance",
    commit: "gameCenterLeaderboardSetImagesV2_updateInstance",
    read: "gameCenterLeaderboardSetImagesV2_getInstance",
    checksum: false,
    parents: [
      {
        name: "localization",
        target: "gameCenterLeaderboardSetLocalizations",
        key: "localizationId",
      },
    ],
    placements: false,
    extra: {},
    required: [],
  },
  inAppPurchaseAppStoreReviewScreenshots: {
    type: "inAppPurchaseAppStoreReviewScreenshots",
    reserve: "inAppPurchaseAppStoreReviewScreenshots_createInstance",
    commit: "inAppPurchaseAppStoreReviewScreenshots_updateInstance",
    read: "inAppPurchaseAppStoreReviewScreenshots_getInstance",
    checksum: true,
    parents: [{ name: "inAppPurchaseV2", target: "inAppPurchases", key: "inAppPurchaseV2Id" }],
    placements: false,
    extra: {},
    required: [],
  },
  inAppPurchaseImages: {
    type: "inAppPurchaseImages",
    reserve: "inAppPurchaseImages_createInstance",
    commit: "inAppPurchaseImages_updateInstance",
    read: "inAppPurchaseImages_getInstance",
    checksum: true,
    parents: [{ name: "inAppPurchase", target: "inAppPurchases", key: "inAppPurchaseId" }],
    placements: false,
    extra: {},
    required: [],
  },
  inAppPurchaseImagesV2: {
    type: "inAppPurchaseImages",
    reserve: "inAppPurchaseImagesV2_createInstance",
    commit: "inAppPurchaseImagesV2_updateInstance",
    read: "inAppPurchaseImagesV2_getInstance",
    checksum: false,
    parents: [{ name: "version", target: "inAppPurchaseVersions", key: "versionId" }],
    placements: false,
    extra: {},
    required: [],
  },
  routingAppCoverages: {
    type: "routingAppCoverages",
    reserve: "routingAppCoverages_createInstance",
    commit: "routingAppCoverages_updateInstance",
    read: "routingAppCoverages_getInstance",
    checksum: true,
    parents: [{ name: "appStoreVersion", target: "appStoreVersions", key: "appStoreVersionId" }],
    placements: false,
    extra: {},
    required: [],
  },
  subscriptionAppStoreReviewScreenshots: {
    type: "subscriptionAppStoreReviewScreenshots",
    reserve: "subscriptionAppStoreReviewScreenshots_createInstance",
    commit: "subscriptionAppStoreReviewScreenshots_updateInstance",
    read: "subscriptionAppStoreReviewScreenshots_getInstance",
    checksum: true,
    parents: [{ name: "subscription", target: "subscriptions", key: "subscriptionId" }],
    placements: false,
    extra: {},
    required: [],
  },
  subscriptionImages: {
    type: "subscriptionImages",
    reserve: "subscriptionImages_createInstance",
    commit: "subscriptionImages_updateInstance",
    read: "subscriptionImages_getInstance",
    checksum: true,
    parents: [{ name: "subscription", target: "subscriptions", key: "subscriptionId" }],
    placements: false,
    extra: {},
    required: [],
  },
  subscriptionImagesV2: {
    type: "subscriptionImages",
    reserve: "subscriptionImagesV2_createInstance",
    commit: "subscriptionImagesV2_updateInstance",
    read: "subscriptionImagesV2_getInstance",
    checksum: false,
    parents: [{ name: "version", target: "subscriptionVersions", key: "versionId" }],
    placements: false,
    extra: {},
    required: [],
  },
} as const;
