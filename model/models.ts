import localVarRequest from 'request';

export * from './a2PApplicationSubmission';
export * from './a2PBillingConsent';
export * from './a2PGovernmentSubmission';
export * from './a2PNonProfitSubmission';
export * from './a2PPublicSubmission';
export * from './a2PSoleProprietorSubmission';
export * from './a2PStandardSubmission';
export * from './advertisementCredit';
export * from './advertisementCreditBroadcast';
export * from './advertisementCreditScan';
export * from './amenity';
export * from './amenityAccess';
export * from './amenityActionType';
export * from './amenityBadge';
export * from './amenityHours';
export * from './amenityId';
export * from './amenityOpenNow';
export * from './announcement';
export * from './applicableTerminals';
export * from './assistant';
export * from './authError';
export * from './availablePhoneNumbersRequest';
export * from './browserDetails';
export * from './businessClassification';
export * from './businessClassificationGovernment';
export * from './businessClassificationNonProfit';
export * from './businessClassificationPrivate';
export * from './businessClassificationPublic';
export * from './businessIndustry';
export * from './businessIndustryGOVERNMENT';
export * from './businessIndustryNOTFORPROFIT';
export * from './businessRegionsOfOperation';
export * from './businessRegistrationIdentifier';
export * from './businessStockExchanges';
export * from './businessType';
export * from './businessTypeNonProfit';
export * from './businessTypeSoleProprietorship';
export * from './cSPViolationSummaryRow';
export * from './chatCompletionAudio';
export * from './chatCompletionMessage';
export * from './chatCompletionMessageAudio';
export * from './chatCompletionMessageFunctionCall';
export * from './chatCompletionMessageToolCall';
export * from './chatCompletionMessageToolCallFunction';
export * from './claimTicketRequest';
export * from './contentStatus';
export * from './createFile200Response';
export * from './createRunOnThreadRequest';
export * from './createStaticVoucherCampaign';
export * from './createStaticVoucherCampaignWithVoucherWithCSV';
export * from './dining';
export * from './diningDressCode';
export * from './document';
export * from './duplicateRowFound';
export * from './dynamicVoucher';
export * from './dynamicVoucherBroadcast';
export * from './dynamicVoucherBroadcastListType';
export * from './dynamicVoucherTemporalDecreaseFrequencyType';
export * from './emailSubscriber';
export * from './employee';
export * from './employeeAPIKey';
export * from './employeeActivityLog';
export * from './employeeAlert';
export * from './employeeChromeTheme';
export * from './employeeScheduleStartDay';
export * from './employeeScheduleStartHour';
export * from './employeeScheduleStartMeridiem';
export * from './employeeScheduleStartMinute';
export * from './entityTooLarge';
export * from './exportDataFile';
export * from './falsumError';
export * from './falsumField';
export * from './feature';
export * from './fetchAdvertisementCreditScansFromListRequest';
export * from './fetchAllCountries200ResponseInner';
export * from './fetchAllLedgerTransactions200Response';
export * from './fetchAllStaticVouchersAssociatedWithCustomerWithVoucherID200ResponseInner';
export * from './fetchAllStaticVouchersAssociatedWithCustomerWithVoucherID200ResponseInnerValueType';
export * from './fetchCustomerTicketsWithTokenRequest';
export * from './fetchImportedListRecipientsByPage200Response';
export * from './fetchInboundSMSByPage200Response';
export * from './fetchIndustry200Response';
export * from './fetchIndustry200ResponseAnyOf';
export * from './fetchIndustry200ResponseAnyOf1';
export * from './fetchMembersCount200Response';
export * from './fetchMerchantURLRequestsPaged200Response';
export * from './fetchOptInListSubscribersByPage200Response';
export * from './fetchOutboundSMSByPage200Response';
export * from './fetchPerformanceTicketsPage200Response';
export * from './fetchStaticVouchersPage200Response';
export * from './forbiddenRequest';
export * from './foreignKeyDoesNotExist';
export * from './gaming';
export * from './gamingAgeLimit';
export * from './helpDeskRequest';
export * from './imageGrid';
export * from './importTicketsFromFile409Response';
export * from './importTicketsRequest';
export * from './importedList';
export * from './importedListRecipient';
export * from './inboundSMS';
export * from './internalServerError500';
export * from './jobPosition';
export * from './ledgerEntry';
export * from './ledgerEntryParentObjectID';
export * from './ledgerEntryTransactionType';
export * from './linkBook';
export * from './linkBookSection';
export * from './loginStatus200Response';
export * from './lounge';
export * from './mSAnalyticsMemberCountPartitionedByDate';
export * from './mSAnalyticsMemberPointsRedeemedPartitionedByDate';
export * from './mSAnalyticsMemberPointsRefundedPartitionedByDate';
export * from './mSAnalyticsMembershipTierAmountRedeemedPartitionedByDate';
export * from './mSAnalyticsMembershipTierAmountRefundedPartitionedByDate';
export * from './mSMemberHistory';
export * from './mSMemberHistoryPagination';
export * from './mSMemberRedemption';
export * from './mSMemberRedemptionPagination';
export * from './mSMemberRedemptionRegisterID';
export * from './mSMemberRedemptionTransactionType';
export * from './mSMembershipTierHistory';
export * from './mSMembershipTierHistoryPagination';
export * from './mSMembershipTierRedemption';
export * from './mSMembershipTierRedemptionPagination';
export * from './mSMerchantCreditHistory';
export * from './mSMerchantCreditHistoryPagination';
export * from './mSMerchantCreditRedemption';
export * from './mSMerchantCreditRedemptionPagination';
export * from './mediaFile';
export * from './member';
export * from './memberSearch';
export * from './memberSearchSearchKey';
export * from './memberSearchSortKey';
export * from './merchant';
export * from './merchantCreditSearch';
export * from './merchantNotInitialized';
export * from './merchantTermsDocumentType';
export * from './merchantURL';
export * from './message';
export * from './moduleError';
export * from './newsArticle';
export * from './notFound';
export * from './oAIAssistantUpdateParams';
export * from './oAIAssistantUpdateParamsCreateParams';
export * from './optInList';
export * from './optInListSource';
export * from './optInListSubscriber';
export * from './optInListSubscriberOptInSourceID';
export * from './order';
export * from './orderStatus';
export * from './outboundSMS';
export * from './outboundSMSPaymentObjectBroadcastID';
export * from './outboundSMSStatus';
export * from './paginatedWTMembers';
export * from './paginatedWTMerchantCredits';
export * from './paginationRequestWithIDAndWithoutSortOptions';
export * from './paginationRequestWithSortOptions';
export * from './paginationRequestWithSortOptionsSortOrder';
export * from './paymentDesign';
export * from './performance';
export * from './phoneNumber';
export * from './phoneNumberCapabilities';
export * from './pickA2PApplicationSubmissionExcludeKeyofA2PApplicationSubmissionStockExchangeOrStockTickerOrBrandContactEmailOrVerificationMobile';
export * from './pickA2PBaseIntakeExcludeKeyofA2PBaseIntakeBusinessClassificationOrBusinessIndustryOrTaxIDTypeOrTaxIDOrWebsiteURLOrSocialMediaURLOrRegionsOfOperationOrMessagingVolumeHighOrJobTitleOrJobPosition';
export * from './pickCreateStaticVoucherCampaignWithVoucherExcludeKeyofcreateStaticVoucherCampaignWithVoucherIsActive';
export * from './pickCreateStaticVoucherCampaignWithVoucherExcludeKeyofcreateStaticVoucherCampaignWithVoucherSourceID';
export * from './pickMSEmployeeAPIKeyCreateParamsExcludeKeyofMSEmployeeAPIKeyCreateParamsEmployeeID';
export * from './pickMSEmployeeAPIKeyUpdateParamsExcludeKeyofMSEmployeeAPIKeyUpdateParamsId';
export * from './pickMSMemberCreationParamsExcludeKeyofMSMemberCreationParamsMemberIdentifier';
export * from './pickMSMemberExcludeKeyofMSMemberMemberIdentifier';
export * from './pickMSMerchantCreditCreationParamsExcludeKeyofMSMerchantCreditCreationParamsMemberIdentifier';
export * from './pickMSMerchantCreditExcludeKeyofMSMerchantCreditMemberIdentifier';
export * from './pickPaginationRequestWithSortOptionsExcludeKeyofPaginationRequestWithSortOptionsSortKey';
export * from './pickPaginationRequestWithSortOptionsExcludeKeyofPaginationRequestWithSortOptionsSortKeySortOrder';
export * from './pickPaginationRequestWithoutSortOptionsExcludeKeyofPaginationRequestWithoutSortOptionsIsArchiveIncluded';
export * from './pickSSImportedListRecipientFromMembershipTierImportExcludeKeyofSSImportedListRecipientFromMembershipTierImportEmployeeIDOrTierID';
export * from './pickSSImportedListUpdateParamsExcludeKeyofSSImportedListUpdateParamsId';
export * from './pickSSMobileNumberUpdateParamsExcludeKeyofSSMobileNumberUpdateParamsId';
export * from './pickSSOptInListCreateParamsExcludeKeyofSSOptInListCreateParamsEmployeeIDOrOptInConfirmedMediaURLsOrOptOutConfirmedMediaURLs';
export * from './pickSSOptInListMemberUpdateParamsExcludeKeyofSSOptInListMemberUpdateParamsMerchantCreatedAtOrMaxSMSCount';
export * from './pickSSOptInListMemberUpdateParamsExcludeKeyofSSOptInListMemberUpdateParamsMerchantCreatedAtOrMaxSMSCountOptInSourceID';
export * from './pickSSOptInListUpdateParamsExcludeKeyofSSOptInListUpdateParamsId';
export * from './pickSSOptInSourceUpdateParamsExcludeKeyofSSOptInSourceUpdateParamsId';
export * from './pickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhone';
export * from './pickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhonePaymentObjectBroadcastID';
export * from './pickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhoneStatus';
export * from './pickVSAdvertisementCreditCreateParamsExcludeKeyofVSAdvertisementCreditCreateParamsEmployeeID';
export * from './pickVSAdvertisementCreditScanExcludeKeyofVSAdvertisementCreditScanRedeemedAtOrRefundedAt';
export * from './pickVSAdvertisementCreditUpdateParamsExcludeKeyofVSAdvertisementCreditUpdateParamsId';
export * from './pickVSCampaignUpdateParamsExcludeKeyofVSCampaignUpdateParamsStartDateOrExpirationDate';
export * from './pickVSCampaignUpdateParamsExcludeKeyofVSCampaignUpdateParamsStartDateOrExpirationDateValueType';
export * from './pickVSDynamicVoucherExcludeKeyofVSDynamicVoucherTemporalDecreaseFrequencyType';
export * from './pickVSPaymentDesignCreateParamsExcludeKeyofVSPaymentDesignCreateParamsEmployeeIDOrAbbreviationOrAcronym';
export * from './pickVSPaymentDesignUpdateParamsExcludeKeyofVSPaymentDesignUpdateParamsId';
export * from './pickVSPaymentDesignUpdateParamsExcludeKeyofVSPaymentDesignUpdateParamsIdBorderStyleType';
export * from './pickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAt';
export * from './pickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAtRegisterID';
export * from './pickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAtTransactionType';
export * from './pickWTEmailSubscriberUpdateParamsExcludeKeyofWTEmailSubscriberUpdateParamsId';
export * from './pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmail';
export * from './pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartDay';
export * from './pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartHour';
export * from './pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartMeridiem';
export * from './pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartMinute';
export * from './pickWTMerchantCreditMemberIDOrCreditAmountOrMobileNumber';
export * from './pickWTMerchantURLUpdateExcludeKeyofWTMerchantURLUpdateUrlID';
export * from './pickWTNewsArticleUpdateParamsExcludeKeyofWTNewsArticleUpdateParamsId';
export * from './pickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListID';
export * from './pickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListIDBroadcastStatus';
export * from './pickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListIDPaymentObjectPrefix';
export * from './pickWTSmsSubscriberUpdateParamsExcludeKeyofWTSmsSubscriberUpdateParamsId';
export * from './pickWTStaticVoucherCampaignCreateParamsExcludeKeyofWTStaticVoucherCampaignCreateParamsStartDateTimeOrExpirationDateTime';
export * from './pickWTStaticVoucherCreateParamsExcludeKeyofWTStaticVoucherCreateParamsCampaignID';
export * from './plan';
export * from './portalPage';
export * from './presignedPost';
export * from './presignedPostFields';
export * from './product';
export * from './productKey';
export * from './productTaxBehavior';
export * from './productUpdateEntry';
export * from './productUpdateIngestAck';
export * from './productUpdateIngestBody';
export * from './productUpdateType';
export * from './profileStatuses';
export * from './promoCode';
export * from './qRCodeDesign';
export * from './reachPerformanceStats';
export * from './request';
export * from './response';
export * from './role';
export * from './roleAuditLog';
export * from './roomRate';
export * from './roomRateRoomSizeUnit';
export * from './sSImportedListRecipientCreateParams';
export * from './sSOptInSource';
export * from './sSOutboundStatuses';
export * from './saveMerchantCreditPaymentDesignRequest';
export * from './saveTicketSettingsRequest';
export * from './seatCount';
export * from './service';
export * from './setDefaultPaymentMethodRequest';
export * from './simpleSMSBroadcast';
export * from './smsSubscriber';
export * from './sortDirection';
export * from './staticVoucher';
export * from './staticVoucherCampaign';
export * from './staticVoucherCampaignBroadcast';
export * from './staticVoucherCampaignBroadcastBroadcastStatus';
export * from './staticVoucherCampaignBroadcastPaymentObjectPrefix';
export * from './staticVoucherCampaignUpdate';
export * from './staticVoucherCampaignValueType';
export * from './staticVoucherId';
export * from './status';
export * from './subscriptionFeature';
export * from './subscriptionPlan';
export * from './subscriptionPlanAnnual';
export * from './subscriptionProduct';
export * from './subscriptionProductValueBasis';
export * from './tcpa';
export * from './thread';
export * from './ticket';
export * from './ticketSortKeys';
export * from './trafficClass';
export * from './trustBundleStatuses';
export * from './updateChromeThemePreferenceRequest';
export * from './updateChromeThemePreferenceRequestChromeTheme';
export * from './updateEmailNotificationPreferenceRequest';
export * from './updatePageTipsPreferenceRequest';
export * from './updateStaticVoucherCampaignWithVoucher';
export * from './vSCampaignGeneratedMessage';
export * from './vSCampaignGeneratedMessagePagination';
export * from './vSDynamicVoucherStatus';
export * from './vectorStore';
export * from './video';
export * from './videoProvider';
export * from './virtualBusinessCard';
export * from './wTA2PApplicationUpdateParams';
export * from './wTAdvertisementCredit';
export * from './wTAdvertisementCreditCreateParams';
export * from './wTAdvertisementCreditScan';
export * from './wTAdvertisementCreditUpdateParams';
export * from './wTAgeRestriction';
export * from './wTAmenityAccess';
export * from './wTAmenityCreateParams';
export * from './wTAmenityUpdateParams';
export * from './wTAndroidKeystoreResponse';
export * from './wTApplePassStyle';
export * from './wTAuthenticationCheckSessionTokenStatusResponse';
export * from './wTAuthenticationForgotPassword';
export * from './wTAuthenticationLoginRequest';
export * from './wTAuthenticationLoginResponse';
export * from './wTAuthenticationLoginSecondFactorRequest';
export * from './wTAuthenticationRegister';
export * from './wTAuthenticationRequestResetPassword';
export * from './wTAuthenticationResendVerification';
export * from './wTAuthenticationResetPassword';
export * from './wTAuthenticationSSOLoginForDiscourse';
export * from './wTAuthenticationVerifyEmail';
export * from './wTAutoResponder';
export * from './wTAutoResponderCreateParams';
export * from './wTAutoResponderHit';
export * from './wTAutoResponderHitOutcome';
export * from './wTAutoResponderUpdateParams';
export * from './wTBillingChangePlan';
export * from './wTBillingChangePlanBillingCadence';
export * from './wTBillingKeepPlanResponse';
export * from './wTBillingSavePaymentMethod';
export * from './wTBillingSetIndustry';
export * from './wTBillingVerifyPaymentMethodResponse';
export * from './wTBillingVerifyPaymentMethodResponseBillingCadence';
export * from './wTBrandingFooterLink';
export * from './wTCartLineInput';
export * from './wTCartLineOption';
export * from './wTCartLineProblem';
export * from './wTCartLineQuote';
export * from './wTCartPriceRequest';
export * from './wTCartQuote';
export * from './wTCertificateDealCreateRequest';
export * from './wTCertificateDealCreateRequestEntitlementType';
export * from './wTCertificateEntitlementSnapshot';
export * from './wTCertificatePurchaseRequest';
export * from './wTConnectAccountStatus';
export * from './wTConnectMoney';
export * from './wTConnectOnboardingLinkRequest';
export * from './wTConnectOnboardingLinkResponse';
export * from './wTConnectOnboardingStatus';
export * from './wTConnectPaymentsSummary';
export * from './wTConnectPaymentsSummaryBalance';
export * from './wTConnectRequirements';
export * from './wTCountResult';
export * from './wTCurrentMerchantTermsVersion';
export * from './wTCustomDomain';
export * from './wTCustomDomainAdoption';
export * from './wTCustomDomainError';
export * from './wTCustomDomainRequest';
export * from './wTCustomDomainState';
export * from './wTCustomDomainTXT';
export * from './wTCustomerSearchByMemberID';
export * from './wTCustomerSearchByPhoneNumber';
export * from './wTDiningCreateParams';
export * from './wTDiningUpdateParams';
export * from './wTDisclosureBasis';
export * from './wTDressCode';
export * from './wTDynamicVoucher';
export * from './wTDynamicVoucherCreateParams';
export * from './wTDynamicVoucherRedemption';
export * from './wTDynamicVoucherRedemptionTransactionType';
export * from './wTDynamicVoucherSummary';
export * from './wTDynamicVoucherSummaryStatus';
export * from './wTDynamicVoucherUpdateParams';
export * from './wTEarlyOptIn';
export * from './wTEarlyOptInCount';
export * from './wTEarlyOptInImportRequest';
export * from './wTEarlyOptInImportResult';
export * from './wTEarlyOptInPage';
export * from './wTEarlyOptInSkipCount';
export * from './wTEarlyOptInTier';
export * from './wTEmailSubscriberCreateParams';
export * from './wTEmailSubscriberCreateParamsWalletUI';
export * from './wTEmailSubscriberUpdateParams';
export * from './wTEmployee';
export * from './wTEmployeeAPIKey';
export * from './wTEmployeeAPIKeyCreateParams';
export * from './wTEmployeeAPIKeyUpdateParams';
export * from './wTEmployeeAlertServiceCreate';
export * from './wTEmployeeAlertStatus';
export * from './wTEmployeeCreate';
export * from './wTEmployeeCreateDocument';
export * from './wTEmployeeCreateMediaFile';
export * from './wTEmployeeFileCreate';
export * from './wTEmployeeImportRecords';
export * from './wTEmployeeNotification';
export * from './wTEmployeeNotificationType';
export * from './wTEmployeePeerRoles';
export * from './wTEmployeeS3FilePresign';
export * from './wTEmployeeS3FilePresignContext';
export * from './wTEmployeeScheduleSMSCampaignBroadcast';
export * from './wTEmployeeScheduleSimpleSMS';
export * from './wTEmployeeScheduleSimpleSMSListType';
export * from './wTEmployeeScheduleSimpleSMSToRecipient';
export * from './wTEmployeeSendHelpDeskResponse';
export * from './wTEmployeeUpdate';
export * from './wTEmployeeUpdateRecords';
export * from './wTFetchWalletPaymentObjectsWithToken';
export * from './wTFinancingSoftPullRequest';
export * from './wTFinancingSoftPullResponse';
export * from './wTFulfillmentMode';
export * from './wTGamingCreateParams';
export * from './wTGamingUpdateParams';
export * from './wTGiftCardPurchaseRequest';
export * from './wTGiftClaimRequest';
export * from './wTGooglePassStyle';
export * from './wTGuestAmountBreakdown';
export * from './wTGuestAvailableCredit';
export * from './wTGuestAvailableCreditRequest';
export * from './wTGuestCreatePaymentIntentRequest';
export * from './wTGuestCreatePaymentIntentResponse';
export * from './wTGuestDonationRequest';
export * from './wTGuestDonationRequestType';
export * from './wTGuestOrderReceipt';
export * from './wTGuestReleaseCheckout';
export * from './wTGuestReleaseCheckoutRequest';
export * from './wTHours';
export * from './wTHoursSpecialDate';
export * from './wTHoursWindow';
export * from './wTImageGridCreateParams';
export * from './wTImageGridUpdateParams';
export * from './wTImportConsentBasis';
export * from './wTImportedList';
export * from './wTImportedListRecipientFromMembershipTierImport';
export * from './wTImportedListRecipientFromMembershipTierImportTierID';
export * from './wTImportedListRecipientImport';
export * from './wTInfoGenesisLookupRequestErrors';
export * from './wTInfoGenesisRecordFilterParameters';
export * from './wTInfoGenesisRoutingIDs';
export * from './wTInfoGenesisUniquePostingIDs';
export * from './wTItemActionType';
export * from './wTItemBadge';
export * from './wTItemPhoto';
export * from './wTLeadFiConsumerProfile';
export * from './wTLeadFiConsumerProfileAddress';
export * from './wTLeadFiConsumerProfileAssets';
export * from './wTLeadFiConsumerProfileIncome';
export * from './wTLeadFiCreditOffer';
export * from './wTLeadFiInquiryResult';
export * from './wTLocalInstance';
export * from './wTLoungeCreateParams';
export * from './wTLoungeUpdateParams';
export * from './wTMediaFile';
export * from './wTMediaFileStatus';
export * from './wTMediaProcessedReport';
export * from './wTMediaProcessedReportStatus';
export * from './wTMediaUploadRequest';
export * from './wTMediaUploadTicket';
export * from './wTMember';
export * from './wTMemberCreationParams';
export * from './wTMemberUpdateAppliedReport';
export * from './wTMemberUpdateAppliedReportStatus';
export * from './wTMemberUpdateJob';
export * from './wTMemberUpdateJobRequest';
export * from './wTMemberUpdateJobStatus';
export * from './wTMemberUpdateParams';
export * from './wTMemberUpdatePreviewReport';
export * from './wTMemberUpdateRevertRefusal';
export * from './wTMemberUpdateRevertRefusalReason';
export * from './wTMemberUpdateRevertResult';
export * from './wTMembershipTier';
export * from './wTMembershipTierCreationParams';
export * from './wTMembershipTierId';
export * from './wTMembershipTierUpdateParams';
export * from './wTMembershipTierWithMemberCount';
export * from './wTMenu';
export * from './wTMenuCategory';
export * from './wTMenuCreateParams';
export * from './wTMenuDietaryTag';
export * from './wTMenuItem';
export * from './wTMenuItemCreateParams';
export * from './wTMenuItemUpdateParams';
export * from './wTMenuOption';
export * from './wTMenuOptionGroup';
export * from './wTMenuOptionGroupCreateParams';
export * from './wTMenuOptionGroupUpdateParams';
export * from './wTMenuScheduleWindow';
export * from './wTMenuTaxCategory';
export * from './wTMenuUpdateParams';
export * from './wTMenuVenue';
export * from './wTMenuVenueType';
export * from './wTMerchantCredit';
export * from './wTMerchantCreditCreationParams';
export * from './wTMerchantURLCreate';
export * from './wTMerchantURLPathRequest';
export * from './wTMerchantURLUpdate';
export * from './wTMerchantUpdate';
export * from './wTMerchantUpdatePOSIntegration';
export * from './wTMerchantUpdatePointsOfContact';
export * from './wTMessageInstance';
export * from './wTMessageType';
export * from './wTNewsArticleCreateParams';
export * from './wTNewsArticleUpdateParams';
export * from './wTOpenNow';
export * from './wTOptInList';
export * from './wTOptInListCreationParams';
export * from './wTOrder';
export * from './wTOrderLineItem';
export * from './wTOrderLineOption';
export * from './wTOrderingSettings';
export * from './wTOrderingSettingsUpdateParams';
export * from './wTOtpChannel';
export * from './wTPassBrandKit';
export * from './wTPassStyleResponse';
export * from './wTPassStyleResponseApple';
export * from './wTPassStyleResponseGoogle';
export * from './wTPassStyleResponseProviders';
export * from './wTPassStyleResponseProvidersApple';
export * from './wTPaymentDesign';
export * from './wTPaymentDesignCreateParams';
export * from './wTPaymentDesignUpdateParams';
export * from './wTPerformanceCreateParams';
export * from './wTPerformanceUpdateParams';
export * from './wTPlanTier';
export * from './wTPointsAdjustParams';
export * from './wTPointsAdjustResult';
export * from './wTPointsAwardParams';
export * from './wTPointsAwardResult';
export * from './wTPointsAwardUndoResult';
export * from './wTPointsAwardUndoResultTierReverted';
export * from './wTPointsLedgerEntry';
export * from './wTPointsLedgerEntryType';
export * from './wTPointsLedgerPage';
export * from './wTPointsSettings';
export * from './wTPointsSettingsSaveParams';
export * from './wTPointsSkipReason';
export * from './wTPointsTierReverted';
export * from './wTPosMachine';
export * from './wTPosMachineCreateParams';
export * from './wTPosMachineUpdateParams';
export * from './wTPrivacyRequestChannel';
export * from './wTPrizeGamePlacement';
export * from './wTPrizeGamePlayLimitPeriod';
export * from './wTPrizeGamePlayRequest';
export * from './wTPrizeGamePlayResult';
export * from './wTPrizeGamePlayResultOutcome';
export * from './wTPrizeGamePlayResultPrize';
export * from './wTPrizeGameState';
export * from './wTPrizeGameStateEntry';
export * from './wTPrizeGameTrigger';
export * from './wTPrizeGameType';
export * from './wTPrizeItemRules';
export * from './wTPrizePromotion';
export * from './wTPrizePromotionCreateParams';
export * from './wTPrizePromotionItem';
export * from './wTPrizePromotionItemCreateParams';
export * from './wTPrizePromotionLargePoolStates';
export * from './wTPrizePromotionPrizeTier';
export * from './wTPrizePromotionUpdateParams';
export * from './wTProductCreateParams';
export * from './wTProductUpdateParams';
export * from './wTPromoCodeCreateParams';
export * from './wTPromoCodeUpdateParams';
export * from './wTPublicBranding';
export * from './wTPublicItemBranding';
export * from './wTPublicVanityPage';
export * from './wTPublicVanityPageMerchant';
export * from './wTQRCodeDesign';
export * from './wTQRCodeDesignCreateParams';
export * from './wTQRCodeDesignUpdateParams';
export * from './wTQuickLink';
export * from './wTQuickLinkCreateParams';
export * from './wTQuickLinkLinkBookSectionID';
export * from './wTQuickLinkSectionCreateParams';
export * from './wTQuickLinkSectionUpdateParams';
export * from './wTQuickLinkUpdateParams';
export * from './wTQuietHoursStatus';
export * from './wTRelatedItemAdminRef';
export * from './wTRelatedItemRef';
export * from './wTRelatedItemSearchResult';
export * from './wTRelatedItemSearchResults';
export * from './wTRelatedItemSourceType';
export * from './wTRelatedItemStatus';
export * from './wTRelatedItemType';
export * from './wTRelatedItemUsage';
export * from './wTRelatedItems';
export * from './wTRelatedItemsUpdate';
export * from './wTRole';
export * from './wTRoomAmenity';
export * from './wTRoomRateCreateParams';
export * from './wTRoomRateUpdateParams';
export * from './wTRoomSizeUnit';
export * from './wTSMSAcquirePhoneNumber';
export * from './wTSMSImportOptInListSubscribers';
export * from './wTSMSImportedListCreate';
export * from './wTSMSOptInListSourceCreate';
export * from './wTSMSUpdatePhoneNumberConfig';
export * from './wTSegmentAdvisory';
export * from './wTSegmentAdvisoryRecommend';
export * from './wTSegmentEstimate';
export * from './wTSegmentEstimateEncoding';
export * from './wTSegmentEstimateRequest';
export * from './wTSendFreeze';
export * from './wTSendFreezeStatus';
export * from './wTServiceCreateParams';
export * from './wTServiceUpdateParams';
export * from './wTSettingsSetPassword';
export * from './wTShareActivityReport';
export * from './wTShareActivityRow';
export * from './wTSmsCreditGrant';
export * from './wTSmsCreditGrantCreate';
export * from './wTSmsCreditOverdraftUpdate';
export * from './wTSmsCreditSummary';
export * from './wTSmsSubscriberCreateParams';
export * from './wTSmsSubscriberCreateParamsWalletUI';
export * from './wTSmsSubscriberUpdateParams';
export * from './wTStaticVoucher';
export * from './wTStaticVoucherCampaign';
export * from './wTStaticVoucherCampaignPreviewMessagesByPage';
export * from './wTStaticVoucherCreateParams';
export * from './wTStaticVoucherUpdateParams';
export * from './wTSystemApprovePhoneNumber';
export * from './wTSystemRoleCreate';
export * from './wTTCPAFilter';
export * from './wTTCPAOpt';
export * from './wTTCPAOptListID';
export * from './wTTCPAOptSourceID';
export * from './wTTCPAPrivacyRequest';
export * from './wTTCPAPrivacyRequestForMerchant';
export * from './wTTCPAPrivacyRequestForMerchantMerchantID';
export * from './wTTCPAPrivacyRequestResult';
export * from './wTTicket';
export * from './wTTicketCreateParams';
export * from './wTTicketImportStarted';
export * from './wTTicketReachStats';
export * from './wTTicketUpdateParams';
export * from './wTTierThresholdApplyResult';
export * from './wTTierThresholdDirection';
export * from './wTTierThresholdParams';
export * from './wTTierThresholdPreview';
export * from './wTTierThresholdUndoParams';
export * from './wTTierThresholdUndoResult';
export * from './wTTierThresholdVersion';
export * from './wTTierThresholdVersionKind';
export * from './wTTrafficClass';
export * from './wTTwilioRequestAuthyCode';
export * from './wTTwilioVerifyAuthyCode';
export * from './wTTwilioVerifyAuthyCodeResponse';
export * from './wTTwoFactorCode';
export * from './wTTwoFactorDisable';
export * from './wTTwoFactorRecoveryCodes';
export * from './wTTwoFactorSetup';
export * from './wTTwoFactorSetupRequest';
export * from './wTTwoFactorStatus';
export * from './wTVenueAgeLimit';
export * from './wTVideoCreateParams';
export * from './wTVideoOrientation';
export * from './wTVideoPlaybackSource';
export * from './wTVideoPlaybackSourceType';
export * from './wTVideoStatus';
export * from './wTVideoUpdateParams';
export * from './wTVideoUploadProvision';
export * from './wTVideoUploadProvisionParams';
export * from './wTVideoUploadProvisionProvider';
export * from './wTVirtualBusinessCardCreateParams';
export * from './wTVirtualBusinessCardUpdateParams';
export * from './wTWalletConfigurationSaveWalletRecord';
export * from './wTWalletConfigurationSaveWalletRecordApplePassStyle';
export * from './wTWalletConfigurationSaveWalletRecordDonationLabel';
export * from './wTWalletConfigurationSaveWalletRecordGooglePassStyle';
export * from './wTWalletConfigurationSaveWalletRecordPassBrandKit';
export * from './wTWalletConfigurationSaveWalletRecordSmsOptInSourceID';
export * from './wTWalletCornerStyle';
export * from './wTWalletHeaderStyle';
export * from './wTWalletItemRedemption';
export * from './wTWalletMenuSectionColors';
export * from './wTWalletMenuStyle';
export * from './wTWalletObjectPrefixCounts';
export * from './wTWalletOrdering';
export * from './wTWalletPageView';
export * from './wTWalletPageViewCount';
export * from './wTWalletPageViewGeoPoint';
export * from './wTWalletPassProvider';
export * from './wTWalletSectionAccess';
export * from './wTWalletSectionTopItem';
export * from './wTWalletSectionViews';
export * from './wTWebsiteWidget';
export * from './wTWebsiteWidgetEmbedders';
export * from './wTWebsiteWidgetOriginsUpdate';
export * from './wTWhatsAppInboundWebhook';
export * from './wTWhatsAppStatusCallback';
export * from './walletConfiguration';
export * from './walletPageView';
export * from './webpage';
export * from './whatsNewArticle';
export * from './whatsNewStage';

import * as fs from 'fs';

export interface RequestDetailedFile {
    value: Buffer;
    options?: {
        filename?: string;
        contentType?: string;
    }
}

export type RequestFile = string | Buffer | fs.ReadStream | RequestDetailedFile;


import { A2PApplicationSubmission } from './a2PApplicationSubmission';
import { A2PBillingConsent } from './a2PBillingConsent';
import { A2PGovernmentSubmission } from './a2PGovernmentSubmission';
import { A2PNonProfitSubmission } from './a2PNonProfitSubmission';
import { A2PPublicSubmission } from './a2PPublicSubmission';
import { A2PSoleProprietorSubmission } from './a2PSoleProprietorSubmission';
import { A2PStandardSubmission } from './a2PStandardSubmission';
import { AdvertisementCredit } from './advertisementCredit';
import { AdvertisementCreditBroadcast } from './advertisementCreditBroadcast';
import { AdvertisementCreditScan } from './advertisementCreditScan';
import { Amenity } from './amenity';
import { AmenityAccess } from './amenityAccess';
import { AmenityActionType } from './amenityActionType';
import { AmenityBadge } from './amenityBadge';
import { AmenityHours } from './amenityHours';
import { AmenityId } from './amenityId';
import { AmenityOpenNow } from './amenityOpenNow';
import { Announcement } from './announcement';
import { ApplicableTerminals } from './applicableTerminals';
import { Assistant } from './assistant';
import { AuthError } from './authError';
import { AvailablePhoneNumbersRequest } from './availablePhoneNumbersRequest';
import { BrowserDetails } from './browserDetails';
import { BusinessClassification } from './businessClassification';
import { BusinessClassificationGovernment } from './businessClassificationGovernment';
import { BusinessClassificationNonProfit } from './businessClassificationNonProfit';
import { BusinessClassificationPrivate } from './businessClassificationPrivate';
import { BusinessClassificationPublic } from './businessClassificationPublic';
import { BusinessIndustry } from './businessIndustry';
import { BusinessIndustryGOVERNMENT } from './businessIndustryGOVERNMENT';
import { BusinessIndustryNOTFORPROFIT } from './businessIndustryNOTFORPROFIT';
import { BusinessRegionsOfOperation } from './businessRegionsOfOperation';
import { BusinessRegistrationIdentifier } from './businessRegistrationIdentifier';
import { BusinessStockExchanges } from './businessStockExchanges';
import { BusinessType } from './businessType';
import { BusinessTypeNonProfit } from './businessTypeNonProfit';
import { BusinessTypeSoleProprietorship } from './businessTypeSoleProprietorship';
import { CSPViolationSummaryRow } from './cSPViolationSummaryRow';
import { ChatCompletionAudio } from './chatCompletionAudio';
import { ChatCompletionMessage } from './chatCompletionMessage';
import { ChatCompletionMessageAudio } from './chatCompletionMessageAudio';
import { ChatCompletionMessageFunctionCall } from './chatCompletionMessageFunctionCall';
import { ChatCompletionMessageToolCall } from './chatCompletionMessageToolCall';
import { ChatCompletionMessageToolCallFunction } from './chatCompletionMessageToolCallFunction';
import { ClaimTicketRequest } from './claimTicketRequest';
import { ContentStatus } from './contentStatus';
import { CreateFile200Response } from './createFile200Response';
import { CreateRunOnThreadRequest } from './createRunOnThreadRequest';
import { CreateStaticVoucherCampaign } from './createStaticVoucherCampaign';
import { CreateStaticVoucherCampaignWithVoucherWithCSV } from './createStaticVoucherCampaignWithVoucherWithCSV';
import { Dining } from './dining';
import { DiningDressCode } from './diningDressCode';
import { Document } from './document';
import { DuplicateRowFound } from './duplicateRowFound';
import { DynamicVoucher } from './dynamicVoucher';
import { DynamicVoucherBroadcast } from './dynamicVoucherBroadcast';
import { DynamicVoucherBroadcastListType } from './dynamicVoucherBroadcastListType';
import { DynamicVoucherTemporalDecreaseFrequencyType } from './dynamicVoucherTemporalDecreaseFrequencyType';
import { EmailSubscriber } from './emailSubscriber';
import { Employee } from './employee';
import { EmployeeAPIKey } from './employeeAPIKey';
import { EmployeeActivityLog } from './employeeActivityLog';
import { EmployeeAlert } from './employeeAlert';
import { EmployeeChromeTheme } from './employeeChromeTheme';
import { EmployeeScheduleStartDay } from './employeeScheduleStartDay';
import { EmployeeScheduleStartHour } from './employeeScheduleStartHour';
import { EmployeeScheduleStartMeridiem } from './employeeScheduleStartMeridiem';
import { EmployeeScheduleStartMinute } from './employeeScheduleStartMinute';
import { EntityTooLarge } from './entityTooLarge';
import { ExportDataFile } from './exportDataFile';
import { FalsumError } from './falsumError';
import { FalsumField } from './falsumField';
import { Feature } from './feature';
import { FetchAdvertisementCreditScansFromListRequest } from './fetchAdvertisementCreditScansFromListRequest';
import { FetchAllCountries200ResponseInner } from './fetchAllCountries200ResponseInner';
import { FetchAllLedgerTransactions200Response } from './fetchAllLedgerTransactions200Response';
import { FetchAllStaticVouchersAssociatedWithCustomerWithVoucherID200ResponseInner } from './fetchAllStaticVouchersAssociatedWithCustomerWithVoucherID200ResponseInner';
import { FetchAllStaticVouchersAssociatedWithCustomerWithVoucherID200ResponseInnerValueType } from './fetchAllStaticVouchersAssociatedWithCustomerWithVoucherID200ResponseInnerValueType';
import { FetchCustomerTicketsWithTokenRequest } from './fetchCustomerTicketsWithTokenRequest';
import { FetchImportedListRecipientsByPage200Response } from './fetchImportedListRecipientsByPage200Response';
import { FetchInboundSMSByPage200Response } from './fetchInboundSMSByPage200Response';
import { FetchIndustry200Response } from './fetchIndustry200Response';
import { FetchIndustry200ResponseAnyOf } from './fetchIndustry200ResponseAnyOf';
import { FetchIndustry200ResponseAnyOf1 } from './fetchIndustry200ResponseAnyOf1';
import { FetchMembersCount200Response } from './fetchMembersCount200Response';
import { FetchMerchantURLRequestsPaged200Response } from './fetchMerchantURLRequestsPaged200Response';
import { FetchOptInListSubscribersByPage200Response } from './fetchOptInListSubscribersByPage200Response';
import { FetchOutboundSMSByPage200Response } from './fetchOutboundSMSByPage200Response';
import { FetchPerformanceTicketsPage200Response } from './fetchPerformanceTicketsPage200Response';
import { FetchStaticVouchersPage200Response } from './fetchStaticVouchersPage200Response';
import { ForbiddenRequest } from './forbiddenRequest';
import { ForeignKeyDoesNotExist } from './foreignKeyDoesNotExist';
import { Gaming } from './gaming';
import { GamingAgeLimit } from './gamingAgeLimit';
import { HelpDeskRequest } from './helpDeskRequest';
import { ImageGrid } from './imageGrid';
import { ImportTicketsFromFile409Response } from './importTicketsFromFile409Response';
import { ImportTicketsRequest } from './importTicketsRequest';
import { ImportedList } from './importedList';
import { ImportedListRecipient } from './importedListRecipient';
import { InboundSMS } from './inboundSMS';
import { InternalServerError500 } from './internalServerError500';
import { JobPosition } from './jobPosition';
import { LedgerEntry } from './ledgerEntry';
import { LedgerEntryParentObjectID } from './ledgerEntryParentObjectID';
import { LedgerEntryTransactionType } from './ledgerEntryTransactionType';
import { LinkBook } from './linkBook';
import { LinkBookSection } from './linkBookSection';
import { LoginStatus200Response } from './loginStatus200Response';
import { Lounge } from './lounge';
import { MSAnalyticsMemberCountPartitionedByDate } from './mSAnalyticsMemberCountPartitionedByDate';
import { MSAnalyticsMemberPointsRedeemedPartitionedByDate } from './mSAnalyticsMemberPointsRedeemedPartitionedByDate';
import { MSAnalyticsMemberPointsRefundedPartitionedByDate } from './mSAnalyticsMemberPointsRefundedPartitionedByDate';
import { MSAnalyticsMembershipTierAmountRedeemedPartitionedByDate } from './mSAnalyticsMembershipTierAmountRedeemedPartitionedByDate';
import { MSAnalyticsMembershipTierAmountRefundedPartitionedByDate } from './mSAnalyticsMembershipTierAmountRefundedPartitionedByDate';
import { MSMemberHistory } from './mSMemberHistory';
import { MSMemberHistoryPagination } from './mSMemberHistoryPagination';
import { MSMemberRedemption } from './mSMemberRedemption';
import { MSMemberRedemptionPagination } from './mSMemberRedemptionPagination';
import { MSMemberRedemptionRegisterID } from './mSMemberRedemptionRegisterID';
import { MSMemberRedemptionTransactionType } from './mSMemberRedemptionTransactionType';
import { MSMembershipTierHistory } from './mSMembershipTierHistory';
import { MSMembershipTierHistoryPagination } from './mSMembershipTierHistoryPagination';
import { MSMembershipTierRedemption } from './mSMembershipTierRedemption';
import { MSMembershipTierRedemptionPagination } from './mSMembershipTierRedemptionPagination';
import { MSMerchantCreditHistory } from './mSMerchantCreditHistory';
import { MSMerchantCreditHistoryPagination } from './mSMerchantCreditHistoryPagination';
import { MSMerchantCreditRedemption } from './mSMerchantCreditRedemption';
import { MSMerchantCreditRedemptionPagination } from './mSMerchantCreditRedemptionPagination';
import { MediaFile } from './mediaFile';
import { Member } from './member';
import { MemberSearch } from './memberSearch';
import { MemberSearchSearchKey } from './memberSearchSearchKey';
import { MemberSearchSortKey } from './memberSearchSortKey';
import { Merchant } from './merchant';
import { MerchantCreditSearch } from './merchantCreditSearch';
import { MerchantNotInitialized } from './merchantNotInitialized';
import { MerchantTermsDocumentType } from './merchantTermsDocumentType';
import { MerchantURL } from './merchantURL';
import { Message } from './message';
import { ModuleError } from './moduleError';
import { NewsArticle } from './newsArticle';
import { NotFound } from './notFound';
import { OAIAssistantUpdateParams } from './oAIAssistantUpdateParams';
import { OAIAssistantUpdateParamsCreateParams } from './oAIAssistantUpdateParamsCreateParams';
import { OptInList } from './optInList';
import { OptInListSource } from './optInListSource';
import { OptInListSubscriber } from './optInListSubscriber';
import { OptInListSubscriberOptInSourceID } from './optInListSubscriberOptInSourceID';
import { Order } from './order';
import { OrderStatus } from './orderStatus';
import { OutboundSMS } from './outboundSMS';
import { OutboundSMSPaymentObjectBroadcastID } from './outboundSMSPaymentObjectBroadcastID';
import { OutboundSMSStatus } from './outboundSMSStatus';
import { PaginatedWTMembers } from './paginatedWTMembers';
import { PaginatedWTMerchantCredits } from './paginatedWTMerchantCredits';
import { PaginationRequestWithIDAndWithoutSortOptions } from './paginationRequestWithIDAndWithoutSortOptions';
import { PaginationRequestWithSortOptions } from './paginationRequestWithSortOptions';
import { PaginationRequestWithSortOptionsSortOrder } from './paginationRequestWithSortOptionsSortOrder';
import { PaymentDesign } from './paymentDesign';
import { Performance } from './performance';
import { PhoneNumber } from './phoneNumber';
import { PhoneNumberCapabilities } from './phoneNumberCapabilities';
import { PickA2PApplicationSubmissionExcludeKeyofA2PApplicationSubmissionStockExchangeOrStockTickerOrBrandContactEmailOrVerificationMobile } from './pickA2PApplicationSubmissionExcludeKeyofA2PApplicationSubmissionStockExchangeOrStockTickerOrBrandContactEmailOrVerificationMobile';
import { PickA2PBaseIntakeExcludeKeyofA2PBaseIntakeBusinessClassificationOrBusinessIndustryOrTaxIDTypeOrTaxIDOrWebsiteURLOrSocialMediaURLOrRegionsOfOperationOrMessagingVolumeHighOrJobTitleOrJobPosition } from './pickA2PBaseIntakeExcludeKeyofA2PBaseIntakeBusinessClassificationOrBusinessIndustryOrTaxIDTypeOrTaxIDOrWebsiteURLOrSocialMediaURLOrRegionsOfOperationOrMessagingVolumeHighOrJobTitleOrJobPosition';
import { PickCreateStaticVoucherCampaignWithVoucherExcludeKeyofcreateStaticVoucherCampaignWithVoucherIsActive } from './pickCreateStaticVoucherCampaignWithVoucherExcludeKeyofcreateStaticVoucherCampaignWithVoucherIsActive';
import { PickCreateStaticVoucherCampaignWithVoucherExcludeKeyofcreateStaticVoucherCampaignWithVoucherSourceID } from './pickCreateStaticVoucherCampaignWithVoucherExcludeKeyofcreateStaticVoucherCampaignWithVoucherSourceID';
import { PickMSEmployeeAPIKeyCreateParamsExcludeKeyofMSEmployeeAPIKeyCreateParamsEmployeeID } from './pickMSEmployeeAPIKeyCreateParamsExcludeKeyofMSEmployeeAPIKeyCreateParamsEmployeeID';
import { PickMSEmployeeAPIKeyUpdateParamsExcludeKeyofMSEmployeeAPIKeyUpdateParamsId } from './pickMSEmployeeAPIKeyUpdateParamsExcludeKeyofMSEmployeeAPIKeyUpdateParamsId';
import { PickMSMemberCreationParamsExcludeKeyofMSMemberCreationParamsMemberIdentifier } from './pickMSMemberCreationParamsExcludeKeyofMSMemberCreationParamsMemberIdentifier';
import { PickMSMemberExcludeKeyofMSMemberMemberIdentifier } from './pickMSMemberExcludeKeyofMSMemberMemberIdentifier';
import { PickMSMerchantCreditCreationParamsExcludeKeyofMSMerchantCreditCreationParamsMemberIdentifier } from './pickMSMerchantCreditCreationParamsExcludeKeyofMSMerchantCreditCreationParamsMemberIdentifier';
import { PickMSMerchantCreditExcludeKeyofMSMerchantCreditMemberIdentifier } from './pickMSMerchantCreditExcludeKeyofMSMerchantCreditMemberIdentifier';
import { PickPaginationRequestWithSortOptionsExcludeKeyofPaginationRequestWithSortOptionsSortKey } from './pickPaginationRequestWithSortOptionsExcludeKeyofPaginationRequestWithSortOptionsSortKey';
import { PickPaginationRequestWithSortOptionsExcludeKeyofPaginationRequestWithSortOptionsSortKeySortOrder } from './pickPaginationRequestWithSortOptionsExcludeKeyofPaginationRequestWithSortOptionsSortKeySortOrder';
import { PickPaginationRequestWithoutSortOptionsExcludeKeyofPaginationRequestWithoutSortOptionsIsArchiveIncluded } from './pickPaginationRequestWithoutSortOptionsExcludeKeyofPaginationRequestWithoutSortOptionsIsArchiveIncluded';
import { PickSSImportedListRecipientFromMembershipTierImportExcludeKeyofSSImportedListRecipientFromMembershipTierImportEmployeeIDOrTierID } from './pickSSImportedListRecipientFromMembershipTierImportExcludeKeyofSSImportedListRecipientFromMembershipTierImportEmployeeIDOrTierID';
import { PickSSImportedListUpdateParamsExcludeKeyofSSImportedListUpdateParamsId } from './pickSSImportedListUpdateParamsExcludeKeyofSSImportedListUpdateParamsId';
import { PickSSMobileNumberUpdateParamsExcludeKeyofSSMobileNumberUpdateParamsId } from './pickSSMobileNumberUpdateParamsExcludeKeyofSSMobileNumberUpdateParamsId';
import { PickSSOptInListCreateParamsExcludeKeyofSSOptInListCreateParamsEmployeeIDOrOptInConfirmedMediaURLsOrOptOutConfirmedMediaURLs } from './pickSSOptInListCreateParamsExcludeKeyofSSOptInListCreateParamsEmployeeIDOrOptInConfirmedMediaURLsOrOptOutConfirmedMediaURLs';
import { PickSSOptInListMemberUpdateParamsExcludeKeyofSSOptInListMemberUpdateParamsMerchantCreatedAtOrMaxSMSCount } from './pickSSOptInListMemberUpdateParamsExcludeKeyofSSOptInListMemberUpdateParamsMerchantCreatedAtOrMaxSMSCount';
import { PickSSOptInListMemberUpdateParamsExcludeKeyofSSOptInListMemberUpdateParamsMerchantCreatedAtOrMaxSMSCountOptInSourceID } from './pickSSOptInListMemberUpdateParamsExcludeKeyofSSOptInListMemberUpdateParamsMerchantCreatedAtOrMaxSMSCountOptInSourceID';
import { PickSSOptInListUpdateParamsExcludeKeyofSSOptInListUpdateParamsId } from './pickSSOptInListUpdateParamsExcludeKeyofSSOptInListUpdateParamsId';
import { PickSSOptInSourceUpdateParamsExcludeKeyofSSOptInSourceUpdateParamsId } from './pickSSOptInSourceUpdateParamsExcludeKeyofSSOptInSourceUpdateParamsId';
import { PickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhone } from './pickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhone';
import { PickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhonePaymentObjectBroadcastID } from './pickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhonePaymentObjectBroadcastID';
import { PickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhoneStatus } from './pickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhoneStatus';
import { PickVSAdvertisementCreditCreateParamsExcludeKeyofVSAdvertisementCreditCreateParamsEmployeeID } from './pickVSAdvertisementCreditCreateParamsExcludeKeyofVSAdvertisementCreditCreateParamsEmployeeID';
import { PickVSAdvertisementCreditScanExcludeKeyofVSAdvertisementCreditScanRedeemedAtOrRefundedAt } from './pickVSAdvertisementCreditScanExcludeKeyofVSAdvertisementCreditScanRedeemedAtOrRefundedAt';
import { PickVSAdvertisementCreditUpdateParamsExcludeKeyofVSAdvertisementCreditUpdateParamsId } from './pickVSAdvertisementCreditUpdateParamsExcludeKeyofVSAdvertisementCreditUpdateParamsId';
import { PickVSCampaignUpdateParamsExcludeKeyofVSCampaignUpdateParamsStartDateOrExpirationDate } from './pickVSCampaignUpdateParamsExcludeKeyofVSCampaignUpdateParamsStartDateOrExpirationDate';
import { PickVSCampaignUpdateParamsExcludeKeyofVSCampaignUpdateParamsStartDateOrExpirationDateValueType } from './pickVSCampaignUpdateParamsExcludeKeyofVSCampaignUpdateParamsStartDateOrExpirationDateValueType';
import { PickVSDynamicVoucherExcludeKeyofVSDynamicVoucherTemporalDecreaseFrequencyType } from './pickVSDynamicVoucherExcludeKeyofVSDynamicVoucherTemporalDecreaseFrequencyType';
import { PickVSPaymentDesignCreateParamsExcludeKeyofVSPaymentDesignCreateParamsEmployeeIDOrAbbreviationOrAcronym } from './pickVSPaymentDesignCreateParamsExcludeKeyofVSPaymentDesignCreateParamsEmployeeIDOrAbbreviationOrAcronym';
import { PickVSPaymentDesignUpdateParamsExcludeKeyofVSPaymentDesignUpdateParamsId } from './pickVSPaymentDesignUpdateParamsExcludeKeyofVSPaymentDesignUpdateParamsId';
import { PickVSPaymentDesignUpdateParamsExcludeKeyofVSPaymentDesignUpdateParamsIdBorderStyleType } from './pickVSPaymentDesignUpdateParamsExcludeKeyofVSPaymentDesignUpdateParamsIdBorderStyleType';
import { PickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAt } from './pickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAt';
import { PickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAtRegisterID } from './pickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAtRegisterID';
import { PickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAtTransactionType } from './pickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAtTransactionType';
import { PickWTEmailSubscriberUpdateParamsExcludeKeyofWTEmailSubscriberUpdateParamsId } from './pickWTEmailSubscriberUpdateParamsExcludeKeyofWTEmailSubscriberUpdateParamsId';
import { PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmail } from './pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmail';
import { PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartDay } from './pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartDay';
import { PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartHour } from './pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartHour';
import { PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartMeridiem } from './pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartMeridiem';
import { PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartMinute } from './pickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartMinute';
import { PickWTMerchantCreditMemberIDOrCreditAmountOrMobileNumber } from './pickWTMerchantCreditMemberIDOrCreditAmountOrMobileNumber';
import { PickWTMerchantURLUpdateExcludeKeyofWTMerchantURLUpdateUrlID } from './pickWTMerchantURLUpdateExcludeKeyofWTMerchantURLUpdateUrlID';
import { PickWTNewsArticleUpdateParamsExcludeKeyofWTNewsArticleUpdateParamsId } from './pickWTNewsArticleUpdateParamsExcludeKeyofWTNewsArticleUpdateParamsId';
import { PickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListID } from './pickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListID';
import { PickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListIDBroadcastStatus } from './pickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListIDBroadcastStatus';
import { PickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListIDPaymentObjectPrefix } from './pickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListIDPaymentObjectPrefix';
import { PickWTSmsSubscriberUpdateParamsExcludeKeyofWTSmsSubscriberUpdateParamsId } from './pickWTSmsSubscriberUpdateParamsExcludeKeyofWTSmsSubscriberUpdateParamsId';
import { PickWTStaticVoucherCampaignCreateParamsExcludeKeyofWTStaticVoucherCampaignCreateParamsStartDateTimeOrExpirationDateTime } from './pickWTStaticVoucherCampaignCreateParamsExcludeKeyofWTStaticVoucherCampaignCreateParamsStartDateTimeOrExpirationDateTime';
import { PickWTStaticVoucherCreateParamsExcludeKeyofWTStaticVoucherCreateParamsCampaignID } from './pickWTStaticVoucherCreateParamsExcludeKeyofWTStaticVoucherCreateParamsCampaignID';
import { Plan } from './plan';
import { PortalPage } from './portalPage';
import { PresignedPost } from './presignedPost';
import { PresignedPostFields } from './presignedPostFields';
import { Product } from './product';
import { ProductKey } from './productKey';
import { ProductTaxBehavior } from './productTaxBehavior';
import { ProductUpdateEntry } from './productUpdateEntry';
import { ProductUpdateIngestAck } from './productUpdateIngestAck';
import { ProductUpdateIngestBody } from './productUpdateIngestBody';
import { ProductUpdateType } from './productUpdateType';
import { ProfileStatuses } from './profileStatuses';
import { PromoCode } from './promoCode';
import { QRCodeDesign } from './qRCodeDesign';
import { ReachPerformanceStats } from './reachPerformanceStats';
import { Request } from './request';
import { Response } from './response';
import { Role } from './role';
import { RoleAuditLog } from './roleAuditLog';
import { RoomRate } from './roomRate';
import { RoomRateRoomSizeUnit } from './roomRateRoomSizeUnit';
import { SSImportedListRecipientCreateParams } from './sSImportedListRecipientCreateParams';
import { SSOptInSource } from './sSOptInSource';
import { SSOutboundStatuses } from './sSOutboundStatuses';
import { SaveMerchantCreditPaymentDesignRequest } from './saveMerchantCreditPaymentDesignRequest';
import { SaveTicketSettingsRequest } from './saveTicketSettingsRequest';
import { SeatCount } from './seatCount';
import { Service } from './service';
import { SetDefaultPaymentMethodRequest } from './setDefaultPaymentMethodRequest';
import { SimpleSMSBroadcast } from './simpleSMSBroadcast';
import { SmsSubscriber } from './smsSubscriber';
import { SortDirection } from './sortDirection';
import { StaticVoucher } from './staticVoucher';
import { StaticVoucherCampaign } from './staticVoucherCampaign';
import { StaticVoucherCampaignBroadcast } from './staticVoucherCampaignBroadcast';
import { StaticVoucherCampaignBroadcastBroadcastStatus } from './staticVoucherCampaignBroadcastBroadcastStatus';
import { StaticVoucherCampaignBroadcastPaymentObjectPrefix } from './staticVoucherCampaignBroadcastPaymentObjectPrefix';
import { StaticVoucherCampaignUpdate } from './staticVoucherCampaignUpdate';
import { StaticVoucherCampaignValueType } from './staticVoucherCampaignValueType';
import { StaticVoucherId } from './staticVoucherId';
import { Status } from './status';
import { SubscriptionFeature } from './subscriptionFeature';
import { SubscriptionPlan } from './subscriptionPlan';
import { SubscriptionPlanAnnual } from './subscriptionPlanAnnual';
import { SubscriptionProduct } from './subscriptionProduct';
import { SubscriptionProductValueBasis } from './subscriptionProductValueBasis';
import { Tcpa } from './tcpa';
import { Thread } from './thread';
import { Ticket } from './ticket';
import { TicketSortKeys } from './ticketSortKeys';
import { TrafficClass } from './trafficClass';
import { TrustBundleStatuses } from './trustBundleStatuses';
import { UpdateChromeThemePreferenceRequest } from './updateChromeThemePreferenceRequest';
import { UpdateChromeThemePreferenceRequestChromeTheme } from './updateChromeThemePreferenceRequestChromeTheme';
import { UpdateEmailNotificationPreferenceRequest } from './updateEmailNotificationPreferenceRequest';
import { UpdatePageTipsPreferenceRequest } from './updatePageTipsPreferenceRequest';
import { UpdateStaticVoucherCampaignWithVoucher } from './updateStaticVoucherCampaignWithVoucher';
import { VSCampaignGeneratedMessage } from './vSCampaignGeneratedMessage';
import { VSCampaignGeneratedMessagePagination } from './vSCampaignGeneratedMessagePagination';
import { VSDynamicVoucherStatus } from './vSDynamicVoucherStatus';
import { VectorStore } from './vectorStore';
import { Video } from './video';
import { VideoProvider } from './videoProvider';
import { VirtualBusinessCard } from './virtualBusinessCard';
import { WTA2PApplicationUpdateParams } from './wTA2PApplicationUpdateParams';
import { WTAdvertisementCredit } from './wTAdvertisementCredit';
import { WTAdvertisementCreditCreateParams } from './wTAdvertisementCreditCreateParams';
import { WTAdvertisementCreditScan } from './wTAdvertisementCreditScan';
import { WTAdvertisementCreditUpdateParams } from './wTAdvertisementCreditUpdateParams';
import { WTAgeRestriction } from './wTAgeRestriction';
import { WTAmenityAccess } from './wTAmenityAccess';
import { WTAmenityCreateParams } from './wTAmenityCreateParams';
import { WTAmenityUpdateParams } from './wTAmenityUpdateParams';
import { WTAndroidKeystoreResponse } from './wTAndroidKeystoreResponse';
import { WTApplePassStyle } from './wTApplePassStyle';
import { WTAuthenticationCheckSessionTokenStatusResponse } from './wTAuthenticationCheckSessionTokenStatusResponse';
import { WTAuthenticationForgotPassword } from './wTAuthenticationForgotPassword';
import { WTAuthenticationLoginRequest } from './wTAuthenticationLoginRequest';
import { WTAuthenticationLoginResponse } from './wTAuthenticationLoginResponse';
import { WTAuthenticationLoginSecondFactorRequest } from './wTAuthenticationLoginSecondFactorRequest';
import { WTAuthenticationRegister } from './wTAuthenticationRegister';
import { WTAuthenticationRequestResetPassword } from './wTAuthenticationRequestResetPassword';
import { WTAuthenticationResendVerification } from './wTAuthenticationResendVerification';
import { WTAuthenticationResetPassword } from './wTAuthenticationResetPassword';
import { WTAuthenticationSSOLoginForDiscourse } from './wTAuthenticationSSOLoginForDiscourse';
import { WTAuthenticationVerifyEmail } from './wTAuthenticationVerifyEmail';
import { WTAutoResponder } from './wTAutoResponder';
import { WTAutoResponderCreateParams } from './wTAutoResponderCreateParams';
import { WTAutoResponderHit } from './wTAutoResponderHit';
import { WTAutoResponderHitOutcome } from './wTAutoResponderHitOutcome';
import { WTAutoResponderUpdateParams } from './wTAutoResponderUpdateParams';
import { WTBillingChangePlan } from './wTBillingChangePlan';
import { WTBillingChangePlanBillingCadence } from './wTBillingChangePlanBillingCadence';
import { WTBillingKeepPlanResponse } from './wTBillingKeepPlanResponse';
import { WTBillingSavePaymentMethod } from './wTBillingSavePaymentMethod';
import { WTBillingSetIndustry } from './wTBillingSetIndustry';
import { WTBillingVerifyPaymentMethodResponse } from './wTBillingVerifyPaymentMethodResponse';
import { WTBillingVerifyPaymentMethodResponseBillingCadence } from './wTBillingVerifyPaymentMethodResponseBillingCadence';
import { WTBrandingFooterLink } from './wTBrandingFooterLink';
import { WTCartLineInput } from './wTCartLineInput';
import { WTCartLineOption } from './wTCartLineOption';
import { WTCartLineProblem } from './wTCartLineProblem';
import { WTCartLineQuote } from './wTCartLineQuote';
import { WTCartPriceRequest } from './wTCartPriceRequest';
import { WTCartQuote } from './wTCartQuote';
import { WTCertificateDealCreateRequest } from './wTCertificateDealCreateRequest';
import { WTCertificateDealCreateRequestEntitlementType } from './wTCertificateDealCreateRequestEntitlementType';
import { WTCertificateEntitlementSnapshot } from './wTCertificateEntitlementSnapshot';
import { WTCertificatePurchaseRequest } from './wTCertificatePurchaseRequest';
import { WTConnectAccountStatus } from './wTConnectAccountStatus';
import { WTConnectMoney } from './wTConnectMoney';
import { WTConnectOnboardingLinkRequest } from './wTConnectOnboardingLinkRequest';
import { WTConnectOnboardingLinkResponse } from './wTConnectOnboardingLinkResponse';
import { WTConnectOnboardingStatus } from './wTConnectOnboardingStatus';
import { WTConnectPaymentsSummary } from './wTConnectPaymentsSummary';
import { WTConnectPaymentsSummaryBalance } from './wTConnectPaymentsSummaryBalance';
import { WTConnectRequirements } from './wTConnectRequirements';
import { WTCountResult } from './wTCountResult';
import { WTCurrentMerchantTermsVersion } from './wTCurrentMerchantTermsVersion';
import { WTCustomDomain } from './wTCustomDomain';
import { WTCustomDomainAdoption } from './wTCustomDomainAdoption';
import { WTCustomDomainError } from './wTCustomDomainError';
import { WTCustomDomainRequest } from './wTCustomDomainRequest';
import { WTCustomDomainState } from './wTCustomDomainState';
import { WTCustomDomainTXT } from './wTCustomDomainTXT';
import { WTCustomerSearchByMemberID } from './wTCustomerSearchByMemberID';
import { WTCustomerSearchByPhoneNumber } from './wTCustomerSearchByPhoneNumber';
import { WTDiningCreateParams } from './wTDiningCreateParams';
import { WTDiningUpdateParams } from './wTDiningUpdateParams';
import { WTDisclosureBasis } from './wTDisclosureBasis';
import { WTDressCode } from './wTDressCode';
import { WTDynamicVoucher } from './wTDynamicVoucher';
import { WTDynamicVoucherCreateParams } from './wTDynamicVoucherCreateParams';
import { WTDynamicVoucherRedemption } from './wTDynamicVoucherRedemption';
import { WTDynamicVoucherRedemptionTransactionType } from './wTDynamicVoucherRedemptionTransactionType';
import { WTDynamicVoucherSummary } from './wTDynamicVoucherSummary';
import { WTDynamicVoucherSummaryStatus } from './wTDynamicVoucherSummaryStatus';
import { WTDynamicVoucherUpdateParams } from './wTDynamicVoucherUpdateParams';
import { WTEarlyOptIn } from './wTEarlyOptIn';
import { WTEarlyOptInCount } from './wTEarlyOptInCount';
import { WTEarlyOptInImportRequest } from './wTEarlyOptInImportRequest';
import { WTEarlyOptInImportResult } from './wTEarlyOptInImportResult';
import { WTEarlyOptInPage } from './wTEarlyOptInPage';
import { WTEarlyOptInSkipCount } from './wTEarlyOptInSkipCount';
import { WTEarlyOptInTier } from './wTEarlyOptInTier';
import { WTEmailSubscriberCreateParams } from './wTEmailSubscriberCreateParams';
import { WTEmailSubscriberCreateParamsWalletUI } from './wTEmailSubscriberCreateParamsWalletUI';
import { WTEmailSubscriberUpdateParams } from './wTEmailSubscriberUpdateParams';
import { WTEmployee } from './wTEmployee';
import { WTEmployeeAPIKey } from './wTEmployeeAPIKey';
import { WTEmployeeAPIKeyCreateParams } from './wTEmployeeAPIKeyCreateParams';
import { WTEmployeeAPIKeyUpdateParams } from './wTEmployeeAPIKeyUpdateParams';
import { WTEmployeeAlertServiceCreate } from './wTEmployeeAlertServiceCreate';
import { WTEmployeeAlertStatus } from './wTEmployeeAlertStatus';
import { WTEmployeeCreate } from './wTEmployeeCreate';
import { WTEmployeeCreateDocument } from './wTEmployeeCreateDocument';
import { WTEmployeeCreateMediaFile } from './wTEmployeeCreateMediaFile';
import { WTEmployeeFileCreate } from './wTEmployeeFileCreate';
import { WTEmployeeImportRecords } from './wTEmployeeImportRecords';
import { WTEmployeeNotification } from './wTEmployeeNotification';
import { WTEmployeeNotificationType } from './wTEmployeeNotificationType';
import { WTEmployeePeerRoles } from './wTEmployeePeerRoles';
import { WTEmployeeS3FilePresign } from './wTEmployeeS3FilePresign';
import { WTEmployeeS3FilePresignContext } from './wTEmployeeS3FilePresignContext';
import { WTEmployeeScheduleSMSCampaignBroadcast } from './wTEmployeeScheduleSMSCampaignBroadcast';
import { WTEmployeeScheduleSimpleSMS } from './wTEmployeeScheduleSimpleSMS';
import { WTEmployeeScheduleSimpleSMSListType } from './wTEmployeeScheduleSimpleSMSListType';
import { WTEmployeeScheduleSimpleSMSToRecipient } from './wTEmployeeScheduleSimpleSMSToRecipient';
import { WTEmployeeSendHelpDeskResponse } from './wTEmployeeSendHelpDeskResponse';
import { WTEmployeeUpdate } from './wTEmployeeUpdate';
import { WTEmployeeUpdateRecords } from './wTEmployeeUpdateRecords';
import { WTFetchWalletPaymentObjectsWithToken } from './wTFetchWalletPaymentObjectsWithToken';
import { WTFinancingSoftPullRequest } from './wTFinancingSoftPullRequest';
import { WTFinancingSoftPullResponse } from './wTFinancingSoftPullResponse';
import { WTFulfillmentMode } from './wTFulfillmentMode';
import { WTGamingCreateParams } from './wTGamingCreateParams';
import { WTGamingUpdateParams } from './wTGamingUpdateParams';
import { WTGiftCardPurchaseRequest } from './wTGiftCardPurchaseRequest';
import { WTGiftClaimRequest } from './wTGiftClaimRequest';
import { WTGooglePassStyle } from './wTGooglePassStyle';
import { WTGuestAmountBreakdown } from './wTGuestAmountBreakdown';
import { WTGuestAvailableCredit } from './wTGuestAvailableCredit';
import { WTGuestAvailableCreditRequest } from './wTGuestAvailableCreditRequest';
import { WTGuestCreatePaymentIntentRequest } from './wTGuestCreatePaymentIntentRequest';
import { WTGuestCreatePaymentIntentResponse } from './wTGuestCreatePaymentIntentResponse';
import { WTGuestDonationRequest } from './wTGuestDonationRequest';
import { WTGuestDonationRequestType } from './wTGuestDonationRequestType';
import { WTGuestOrderReceipt } from './wTGuestOrderReceipt';
import { WTGuestReleaseCheckout } from './wTGuestReleaseCheckout';
import { WTGuestReleaseCheckoutRequest } from './wTGuestReleaseCheckoutRequest';
import { WTHours } from './wTHours';
import { WTHoursSpecialDate } from './wTHoursSpecialDate';
import { WTHoursWindow } from './wTHoursWindow';
import { WTImageGridCreateParams } from './wTImageGridCreateParams';
import { WTImageGridUpdateParams } from './wTImageGridUpdateParams';
import { WTImportConsentBasis } from './wTImportConsentBasis';
import { WTImportedList } from './wTImportedList';
import { WTImportedListRecipientFromMembershipTierImport } from './wTImportedListRecipientFromMembershipTierImport';
import { WTImportedListRecipientFromMembershipTierImportTierID } from './wTImportedListRecipientFromMembershipTierImportTierID';
import { WTImportedListRecipientImport } from './wTImportedListRecipientImport';
import { WTInfoGenesisLookupRequestErrors } from './wTInfoGenesisLookupRequestErrors';
import { WTInfoGenesisRecordFilterParameters } from './wTInfoGenesisRecordFilterParameters';
import { WTInfoGenesisRoutingIDs } from './wTInfoGenesisRoutingIDs';
import { WTInfoGenesisUniquePostingIDs } from './wTInfoGenesisUniquePostingIDs';
import { WTItemActionType } from './wTItemActionType';
import { WTItemBadge } from './wTItemBadge';
import { WTItemPhoto } from './wTItemPhoto';
import { WTLeadFiConsumerProfile } from './wTLeadFiConsumerProfile';
import { WTLeadFiConsumerProfileAddress } from './wTLeadFiConsumerProfileAddress';
import { WTLeadFiConsumerProfileAssets } from './wTLeadFiConsumerProfileAssets';
import { WTLeadFiConsumerProfileIncome } from './wTLeadFiConsumerProfileIncome';
import { WTLeadFiCreditOffer } from './wTLeadFiCreditOffer';
import { WTLeadFiInquiryResult } from './wTLeadFiInquiryResult';
import { WTLocalInstance } from './wTLocalInstance';
import { WTLoungeCreateParams } from './wTLoungeCreateParams';
import { WTLoungeUpdateParams } from './wTLoungeUpdateParams';
import { WTMediaFile } from './wTMediaFile';
import { WTMediaFileStatus } from './wTMediaFileStatus';
import { WTMediaProcessedReport } from './wTMediaProcessedReport';
import { WTMediaProcessedReportStatus } from './wTMediaProcessedReportStatus';
import { WTMediaUploadRequest } from './wTMediaUploadRequest';
import { WTMediaUploadTicket } from './wTMediaUploadTicket';
import { WTMember } from './wTMember';
import { WTMemberCreationParams } from './wTMemberCreationParams';
import { WTMemberUpdateAppliedReport } from './wTMemberUpdateAppliedReport';
import { WTMemberUpdateAppliedReportStatus } from './wTMemberUpdateAppliedReportStatus';
import { WTMemberUpdateJob } from './wTMemberUpdateJob';
import { WTMemberUpdateJobRequest } from './wTMemberUpdateJobRequest';
import { WTMemberUpdateJobStatus } from './wTMemberUpdateJobStatus';
import { WTMemberUpdateParams } from './wTMemberUpdateParams';
import { WTMemberUpdatePreviewReport } from './wTMemberUpdatePreviewReport';
import { WTMemberUpdateRevertRefusal } from './wTMemberUpdateRevertRefusal';
import { WTMemberUpdateRevertRefusalReason } from './wTMemberUpdateRevertRefusalReason';
import { WTMemberUpdateRevertResult } from './wTMemberUpdateRevertResult';
import { WTMembershipTier } from './wTMembershipTier';
import { WTMembershipTierCreationParams } from './wTMembershipTierCreationParams';
import { WTMembershipTierId } from './wTMembershipTierId';
import { WTMembershipTierUpdateParams } from './wTMembershipTierUpdateParams';
import { WTMembershipTierWithMemberCount } from './wTMembershipTierWithMemberCount';
import { WTMenu } from './wTMenu';
import { WTMenuCategory } from './wTMenuCategory';
import { WTMenuCreateParams } from './wTMenuCreateParams';
import { WTMenuDietaryTag } from './wTMenuDietaryTag';
import { WTMenuItem } from './wTMenuItem';
import { WTMenuItemCreateParams } from './wTMenuItemCreateParams';
import { WTMenuItemUpdateParams } from './wTMenuItemUpdateParams';
import { WTMenuOption } from './wTMenuOption';
import { WTMenuOptionGroup } from './wTMenuOptionGroup';
import { WTMenuOptionGroupCreateParams } from './wTMenuOptionGroupCreateParams';
import { WTMenuOptionGroupUpdateParams } from './wTMenuOptionGroupUpdateParams';
import { WTMenuScheduleWindow } from './wTMenuScheduleWindow';
import { WTMenuTaxCategory } from './wTMenuTaxCategory';
import { WTMenuUpdateParams } from './wTMenuUpdateParams';
import { WTMenuVenue } from './wTMenuVenue';
import { WTMenuVenueType } from './wTMenuVenueType';
import { WTMerchantCredit } from './wTMerchantCredit';
import { WTMerchantCreditCreationParams } from './wTMerchantCreditCreationParams';
import { WTMerchantURLCreate } from './wTMerchantURLCreate';
import { WTMerchantURLPathRequest } from './wTMerchantURLPathRequest';
import { WTMerchantURLUpdate } from './wTMerchantURLUpdate';
import { WTMerchantUpdate } from './wTMerchantUpdate';
import { WTMerchantUpdatePOSIntegration } from './wTMerchantUpdatePOSIntegration';
import { WTMerchantUpdatePointsOfContact } from './wTMerchantUpdatePointsOfContact';
import { WTMessageInstance } from './wTMessageInstance';
import { WTMessageType } from './wTMessageType';
import { WTNewsArticleCreateParams } from './wTNewsArticleCreateParams';
import { WTNewsArticleUpdateParams } from './wTNewsArticleUpdateParams';
import { WTOpenNow } from './wTOpenNow';
import { WTOptInList } from './wTOptInList';
import { WTOptInListCreationParams } from './wTOptInListCreationParams';
import { WTOrder } from './wTOrder';
import { WTOrderLineItem } from './wTOrderLineItem';
import { WTOrderLineOption } from './wTOrderLineOption';
import { WTOrderingSettings } from './wTOrderingSettings';
import { WTOrderingSettingsUpdateParams } from './wTOrderingSettingsUpdateParams';
import { WTOtpChannel } from './wTOtpChannel';
import { WTPassBrandKit } from './wTPassBrandKit';
import { WTPassStyleResponse } from './wTPassStyleResponse';
import { WTPassStyleResponseApple } from './wTPassStyleResponseApple';
import { WTPassStyleResponseGoogle } from './wTPassStyleResponseGoogle';
import { WTPassStyleResponseProviders } from './wTPassStyleResponseProviders';
import { WTPassStyleResponseProvidersApple } from './wTPassStyleResponseProvidersApple';
import { WTPaymentDesign } from './wTPaymentDesign';
import { WTPaymentDesignCreateParams } from './wTPaymentDesignCreateParams';
import { WTPaymentDesignUpdateParams } from './wTPaymentDesignUpdateParams';
import { WTPerformanceCreateParams } from './wTPerformanceCreateParams';
import { WTPerformanceUpdateParams } from './wTPerformanceUpdateParams';
import { WTPlanTier } from './wTPlanTier';
import { WTPointsAdjustParams } from './wTPointsAdjustParams';
import { WTPointsAdjustResult } from './wTPointsAdjustResult';
import { WTPointsAwardParams } from './wTPointsAwardParams';
import { WTPointsAwardResult } from './wTPointsAwardResult';
import { WTPointsAwardUndoResult } from './wTPointsAwardUndoResult';
import { WTPointsAwardUndoResultTierReverted } from './wTPointsAwardUndoResultTierReverted';
import { WTPointsLedgerEntry } from './wTPointsLedgerEntry';
import { WTPointsLedgerEntryType } from './wTPointsLedgerEntryType';
import { WTPointsLedgerPage } from './wTPointsLedgerPage';
import { WTPointsSettings } from './wTPointsSettings';
import { WTPointsSettingsSaveParams } from './wTPointsSettingsSaveParams';
import { WTPointsSkipReason } from './wTPointsSkipReason';
import { WTPointsTierReverted } from './wTPointsTierReverted';
import { WTPosMachine } from './wTPosMachine';
import { WTPosMachineCreateParams } from './wTPosMachineCreateParams';
import { WTPosMachineUpdateParams } from './wTPosMachineUpdateParams';
import { WTPrivacyRequestChannel } from './wTPrivacyRequestChannel';
import { WTPrizeGamePlacement } from './wTPrizeGamePlacement';
import { WTPrizeGamePlayLimitPeriod } from './wTPrizeGamePlayLimitPeriod';
import { WTPrizeGamePlayRequest } from './wTPrizeGamePlayRequest';
import { WTPrizeGamePlayResult } from './wTPrizeGamePlayResult';
import { WTPrizeGamePlayResultOutcome } from './wTPrizeGamePlayResultOutcome';
import { WTPrizeGamePlayResultPrize } from './wTPrizeGamePlayResultPrize';
import { WTPrizeGameState } from './wTPrizeGameState';
import { WTPrizeGameStateEntry } from './wTPrizeGameStateEntry';
import { WTPrizeGameTrigger } from './wTPrizeGameTrigger';
import { WTPrizeGameType } from './wTPrizeGameType';
import { WTPrizeItemRules } from './wTPrizeItemRules';
import { WTPrizePromotion } from './wTPrizePromotion';
import { WTPrizePromotionCreateParams } from './wTPrizePromotionCreateParams';
import { WTPrizePromotionItem } from './wTPrizePromotionItem';
import { WTPrizePromotionItemCreateParams } from './wTPrizePromotionItemCreateParams';
import { WTPrizePromotionLargePoolStates } from './wTPrizePromotionLargePoolStates';
import { WTPrizePromotionPrizeTier } from './wTPrizePromotionPrizeTier';
import { WTPrizePromotionUpdateParams } from './wTPrizePromotionUpdateParams';
import { WTProductCreateParams } from './wTProductCreateParams';
import { WTProductUpdateParams } from './wTProductUpdateParams';
import { WTPromoCodeCreateParams } from './wTPromoCodeCreateParams';
import { WTPromoCodeUpdateParams } from './wTPromoCodeUpdateParams';
import { WTPublicBranding } from './wTPublicBranding';
import { WTPublicItemBranding } from './wTPublicItemBranding';
import { WTPublicVanityPage } from './wTPublicVanityPage';
import { WTPublicVanityPageMerchant } from './wTPublicVanityPageMerchant';
import { WTQRCodeDesign } from './wTQRCodeDesign';
import { WTQRCodeDesignCreateParams } from './wTQRCodeDesignCreateParams';
import { WTQRCodeDesignUpdateParams } from './wTQRCodeDesignUpdateParams';
import { WTQuickLink } from './wTQuickLink';
import { WTQuickLinkCreateParams } from './wTQuickLinkCreateParams';
import { WTQuickLinkLinkBookSectionID } from './wTQuickLinkLinkBookSectionID';
import { WTQuickLinkSectionCreateParams } from './wTQuickLinkSectionCreateParams';
import { WTQuickLinkSectionUpdateParams } from './wTQuickLinkSectionUpdateParams';
import { WTQuickLinkUpdateParams } from './wTQuickLinkUpdateParams';
import { WTQuietHoursStatus } from './wTQuietHoursStatus';
import { WTRelatedItemAdminRef } from './wTRelatedItemAdminRef';
import { WTRelatedItemRef } from './wTRelatedItemRef';
import { WTRelatedItemSearchResult } from './wTRelatedItemSearchResult';
import { WTRelatedItemSearchResults } from './wTRelatedItemSearchResults';
import { WTRelatedItemSourceType } from './wTRelatedItemSourceType';
import { WTRelatedItemStatus } from './wTRelatedItemStatus';
import { WTRelatedItemType } from './wTRelatedItemType';
import { WTRelatedItemUsage } from './wTRelatedItemUsage';
import { WTRelatedItems } from './wTRelatedItems';
import { WTRelatedItemsUpdate } from './wTRelatedItemsUpdate';
import { WTRole } from './wTRole';
import { WTRoomAmenity } from './wTRoomAmenity';
import { WTRoomRateCreateParams } from './wTRoomRateCreateParams';
import { WTRoomRateUpdateParams } from './wTRoomRateUpdateParams';
import { WTRoomSizeUnit } from './wTRoomSizeUnit';
import { WTSMSAcquirePhoneNumber } from './wTSMSAcquirePhoneNumber';
import { WTSMSImportOptInListSubscribers } from './wTSMSImportOptInListSubscribers';
import { WTSMSImportedListCreate } from './wTSMSImportedListCreate';
import { WTSMSOptInListSourceCreate } from './wTSMSOptInListSourceCreate';
import { WTSMSUpdatePhoneNumberConfig } from './wTSMSUpdatePhoneNumberConfig';
import { WTSegmentAdvisory } from './wTSegmentAdvisory';
import { WTSegmentAdvisoryRecommend } from './wTSegmentAdvisoryRecommend';
import { WTSegmentEstimate } from './wTSegmentEstimate';
import { WTSegmentEstimateEncoding } from './wTSegmentEstimateEncoding';
import { WTSegmentEstimateRequest } from './wTSegmentEstimateRequest';
import { WTSendFreeze } from './wTSendFreeze';
import { WTSendFreezeStatus } from './wTSendFreezeStatus';
import { WTServiceCreateParams } from './wTServiceCreateParams';
import { WTServiceUpdateParams } from './wTServiceUpdateParams';
import { WTSettingsSetPassword } from './wTSettingsSetPassword';
import { WTShareActivityReport } from './wTShareActivityReport';
import { WTShareActivityRow } from './wTShareActivityRow';
import { WTSmsCreditGrant } from './wTSmsCreditGrant';
import { WTSmsCreditGrantCreate } from './wTSmsCreditGrantCreate';
import { WTSmsCreditOverdraftUpdate } from './wTSmsCreditOverdraftUpdate';
import { WTSmsCreditSummary } from './wTSmsCreditSummary';
import { WTSmsSubscriberCreateParams } from './wTSmsSubscriberCreateParams';
import { WTSmsSubscriberCreateParamsWalletUI } from './wTSmsSubscriberCreateParamsWalletUI';
import { WTSmsSubscriberUpdateParams } from './wTSmsSubscriberUpdateParams';
import { WTStaticVoucher } from './wTStaticVoucher';
import { WTStaticVoucherCampaign } from './wTStaticVoucherCampaign';
import { WTStaticVoucherCampaignPreviewMessagesByPage } from './wTStaticVoucherCampaignPreviewMessagesByPage';
import { WTStaticVoucherCreateParams } from './wTStaticVoucherCreateParams';
import { WTStaticVoucherUpdateParams } from './wTStaticVoucherUpdateParams';
import { WTSystemApprovePhoneNumber } from './wTSystemApprovePhoneNumber';
import { WTSystemRoleCreate } from './wTSystemRoleCreate';
import { WTTCPAFilter } from './wTTCPAFilter';
import { WTTCPAOpt } from './wTTCPAOpt';
import { WTTCPAOptListID } from './wTTCPAOptListID';
import { WTTCPAOptSourceID } from './wTTCPAOptSourceID';
import { WTTCPAPrivacyRequest } from './wTTCPAPrivacyRequest';
import { WTTCPAPrivacyRequestForMerchant } from './wTTCPAPrivacyRequestForMerchant';
import { WTTCPAPrivacyRequestForMerchantMerchantID } from './wTTCPAPrivacyRequestForMerchantMerchantID';
import { WTTCPAPrivacyRequestResult } from './wTTCPAPrivacyRequestResult';
import { WTTicket } from './wTTicket';
import { WTTicketCreateParams } from './wTTicketCreateParams';
import { WTTicketImportStarted } from './wTTicketImportStarted';
import { WTTicketReachStats } from './wTTicketReachStats';
import { WTTicketUpdateParams } from './wTTicketUpdateParams';
import { WTTierThresholdApplyResult } from './wTTierThresholdApplyResult';
import { WTTierThresholdDirection } from './wTTierThresholdDirection';
import { WTTierThresholdParams } from './wTTierThresholdParams';
import { WTTierThresholdPreview } from './wTTierThresholdPreview';
import { WTTierThresholdUndoParams } from './wTTierThresholdUndoParams';
import { WTTierThresholdUndoResult } from './wTTierThresholdUndoResult';
import { WTTierThresholdVersion } from './wTTierThresholdVersion';
import { WTTierThresholdVersionKind } from './wTTierThresholdVersionKind';
import { WTTrafficClass } from './wTTrafficClass';
import { WTTwilioRequestAuthyCode } from './wTTwilioRequestAuthyCode';
import { WTTwilioVerifyAuthyCode } from './wTTwilioVerifyAuthyCode';
import { WTTwilioVerifyAuthyCodeResponse } from './wTTwilioVerifyAuthyCodeResponse';
import { WTTwoFactorCode } from './wTTwoFactorCode';
import { WTTwoFactorDisable } from './wTTwoFactorDisable';
import { WTTwoFactorRecoveryCodes } from './wTTwoFactorRecoveryCodes';
import { WTTwoFactorSetup } from './wTTwoFactorSetup';
import { WTTwoFactorSetupRequest } from './wTTwoFactorSetupRequest';
import { WTTwoFactorStatus } from './wTTwoFactorStatus';
import { WTVenueAgeLimit } from './wTVenueAgeLimit';
import { WTVideoCreateParams } from './wTVideoCreateParams';
import { WTVideoOrientation } from './wTVideoOrientation';
import { WTVideoPlaybackSource } from './wTVideoPlaybackSource';
import { WTVideoPlaybackSourceType } from './wTVideoPlaybackSourceType';
import { WTVideoStatus } from './wTVideoStatus';
import { WTVideoUpdateParams } from './wTVideoUpdateParams';
import { WTVideoUploadProvision } from './wTVideoUploadProvision';
import { WTVideoUploadProvisionParams } from './wTVideoUploadProvisionParams';
import { WTVideoUploadProvisionProvider } from './wTVideoUploadProvisionProvider';
import { WTVirtualBusinessCardCreateParams } from './wTVirtualBusinessCardCreateParams';
import { WTVirtualBusinessCardUpdateParams } from './wTVirtualBusinessCardUpdateParams';
import { WTWalletConfigurationSaveWalletRecord } from './wTWalletConfigurationSaveWalletRecord';
import { WTWalletConfigurationSaveWalletRecordApplePassStyle } from './wTWalletConfigurationSaveWalletRecordApplePassStyle';
import { WTWalletConfigurationSaveWalletRecordDonationLabel } from './wTWalletConfigurationSaveWalletRecordDonationLabel';
import { WTWalletConfigurationSaveWalletRecordGooglePassStyle } from './wTWalletConfigurationSaveWalletRecordGooglePassStyle';
import { WTWalletConfigurationSaveWalletRecordPassBrandKit } from './wTWalletConfigurationSaveWalletRecordPassBrandKit';
import { WTWalletConfigurationSaveWalletRecordSmsOptInSourceID } from './wTWalletConfigurationSaveWalletRecordSmsOptInSourceID';
import { WTWalletCornerStyle } from './wTWalletCornerStyle';
import { WTWalletHeaderStyle } from './wTWalletHeaderStyle';
import { WTWalletItemRedemption } from './wTWalletItemRedemption';
import { WTWalletMenuSectionColors } from './wTWalletMenuSectionColors';
import { WTWalletMenuStyle } from './wTWalletMenuStyle';
import { WTWalletObjectPrefixCounts } from './wTWalletObjectPrefixCounts';
import { WTWalletOrdering } from './wTWalletOrdering';
import { WTWalletPageView } from './wTWalletPageView';
import { WTWalletPageViewCount } from './wTWalletPageViewCount';
import { WTWalletPageViewGeoPoint } from './wTWalletPageViewGeoPoint';
import { WTWalletPassProvider } from './wTWalletPassProvider';
import { WTWalletSectionAccess } from './wTWalletSectionAccess';
import { WTWalletSectionTopItem } from './wTWalletSectionTopItem';
import { WTWalletSectionViews } from './wTWalletSectionViews';
import { WTWebsiteWidget } from './wTWebsiteWidget';
import { WTWebsiteWidgetEmbedders } from './wTWebsiteWidgetEmbedders';
import { WTWebsiteWidgetOriginsUpdate } from './wTWebsiteWidgetOriginsUpdate';
import { WTWhatsAppInboundWebhook } from './wTWhatsAppInboundWebhook';
import { WTWhatsAppStatusCallback } from './wTWhatsAppStatusCallback';
import { WalletConfiguration } from './walletConfiguration';
import { WalletPageView } from './walletPageView';
import { Webpage } from './webpage';
import { WhatsNewArticle } from './whatsNewArticle';
import { WhatsNewStage } from './whatsNewStage';

/* tslint:disable:no-unused-variable */
let primitives = [
                    "string",
                    "boolean",
                    "double",
                    "integer",
                    "long",
                    "float",
                    "number",
                    "any"
                 ];

let enumsMap: {[index: string]: any} = {
        "BusinessClassification": BusinessClassification,
        "BusinessClassificationGovernment": BusinessClassificationGovernment,
        "BusinessClassificationNonProfit": BusinessClassificationNonProfit,
        "BusinessClassificationPrivate": BusinessClassificationPrivate,
        "BusinessClassificationPublic": BusinessClassificationPublic,
        "BusinessIndustry": BusinessIndustry,
        "BusinessIndustryGOVERNMENT": BusinessIndustryGOVERNMENT,
        "BusinessIndustryNOTFORPROFIT": BusinessIndustryNOTFORPROFIT,
        "BusinessRegionsOfOperation": BusinessRegionsOfOperation,
        "BusinessRegistrationIdentifier": BusinessRegistrationIdentifier,
        "BusinessStockExchanges": BusinessStockExchanges,
        "BusinessType": BusinessType,
        "BusinessTypeNonProfit": BusinessTypeNonProfit,
        "BusinessTypeSoleProprietorship": BusinessTypeSoleProprietorship,
        "ChatCompletionMessage.RoleEnum": ChatCompletionMessage.RoleEnum,
        "ChatCompletionMessageToolCall.TypeEnum": ChatCompletionMessageToolCall.TypeEnum,
        "JobPosition": JobPosition,
        "LoginStatus200Response.StatusEnum": LoginStatus200Response.StatusEnum,
        "PaginationRequestWithSortOptions.SortKeyEnum": PaginationRequestWithSortOptions.SortKeyEnum,
        "PortalPage": PortalPage,
        "ProfileStatuses": ProfileStatuses,
        "SortDirection": SortDirection,
        "TicketSortKeys": TicketSortKeys,
        "TrustBundleStatuses": TrustBundleStatuses,
        "WTAuthenticationCheckSessionTokenStatusResponse.StatusEnum": WTAuthenticationCheckSessionTokenStatusResponse.StatusEnum,
        "WTGuestCreatePaymentIntentResponse.ChargeModelEnum": WTGuestCreatePaymentIntentResponse.ChargeModelEnum,
        "WTPointsSkipReason": WTPointsSkipReason,
}

let typeMap: {[index: string]: any} = {
    "A2PApplicationSubmission": A2PApplicationSubmission,
    "A2PBillingConsent": A2PBillingConsent,
    "A2PGovernmentSubmission": A2PGovernmentSubmission,
    "A2PNonProfitSubmission": A2PNonProfitSubmission,
    "A2PPublicSubmission": A2PPublicSubmission,
    "A2PSoleProprietorSubmission": A2PSoleProprietorSubmission,
    "A2PStandardSubmission": A2PStandardSubmission,
    "AdvertisementCredit": AdvertisementCredit,
    "AdvertisementCreditBroadcast": AdvertisementCreditBroadcast,
    "AdvertisementCreditScan": AdvertisementCreditScan,
    "Amenity": Amenity,
    "AmenityAccess": AmenityAccess,
    "AmenityActionType": AmenityActionType,
    "AmenityBadge": AmenityBadge,
    "AmenityHours": AmenityHours,
    "AmenityId": AmenityId,
    "AmenityOpenNow": AmenityOpenNow,
    "Announcement": Announcement,
    "ApplicableTerminals": ApplicableTerminals,
    "Assistant": Assistant,
    "AuthError": AuthError,
    "AvailablePhoneNumbersRequest": AvailablePhoneNumbersRequest,
    "BrowserDetails": BrowserDetails,
    "CSPViolationSummaryRow": CSPViolationSummaryRow,
    "ChatCompletionAudio": ChatCompletionAudio,
    "ChatCompletionMessage": ChatCompletionMessage,
    "ChatCompletionMessageAudio": ChatCompletionMessageAudio,
    "ChatCompletionMessageFunctionCall": ChatCompletionMessageFunctionCall,
    "ChatCompletionMessageToolCall": ChatCompletionMessageToolCall,
    "ChatCompletionMessageToolCallFunction": ChatCompletionMessageToolCallFunction,
    "ClaimTicketRequest": ClaimTicketRequest,
    "ContentStatus": ContentStatus,
    "CreateFile200Response": CreateFile200Response,
    "CreateRunOnThreadRequest": CreateRunOnThreadRequest,
    "CreateStaticVoucherCampaign": CreateStaticVoucherCampaign,
    "CreateStaticVoucherCampaignWithVoucherWithCSV": CreateStaticVoucherCampaignWithVoucherWithCSV,
    "Dining": Dining,
    "DiningDressCode": DiningDressCode,
    "Document": Document,
    "DuplicateRowFound": DuplicateRowFound,
    "DynamicVoucher": DynamicVoucher,
    "DynamicVoucherBroadcast": DynamicVoucherBroadcast,
    "DynamicVoucherBroadcastListType": DynamicVoucherBroadcastListType,
    "DynamicVoucherTemporalDecreaseFrequencyType": DynamicVoucherTemporalDecreaseFrequencyType,
    "EmailSubscriber": EmailSubscriber,
    "Employee": Employee,
    "EmployeeAPIKey": EmployeeAPIKey,
    "EmployeeActivityLog": EmployeeActivityLog,
    "EmployeeAlert": EmployeeAlert,
    "EmployeeChromeTheme": EmployeeChromeTheme,
    "EmployeeScheduleStartDay": EmployeeScheduleStartDay,
    "EmployeeScheduleStartHour": EmployeeScheduleStartHour,
    "EmployeeScheduleStartMeridiem": EmployeeScheduleStartMeridiem,
    "EmployeeScheduleStartMinute": EmployeeScheduleStartMinute,
    "EntityTooLarge": EntityTooLarge,
    "ExportDataFile": ExportDataFile,
    "FalsumError": FalsumError,
    "FalsumField": FalsumField,
    "Feature": Feature,
    "FetchAdvertisementCreditScansFromListRequest": FetchAdvertisementCreditScansFromListRequest,
    "FetchAllCountries200ResponseInner": FetchAllCountries200ResponseInner,
    "FetchAllLedgerTransactions200Response": FetchAllLedgerTransactions200Response,
    "FetchAllStaticVouchersAssociatedWithCustomerWithVoucherID200ResponseInner": FetchAllStaticVouchersAssociatedWithCustomerWithVoucherID200ResponseInner,
    "FetchAllStaticVouchersAssociatedWithCustomerWithVoucherID200ResponseInnerValueType": FetchAllStaticVouchersAssociatedWithCustomerWithVoucherID200ResponseInnerValueType,
    "FetchCustomerTicketsWithTokenRequest": FetchCustomerTicketsWithTokenRequest,
    "FetchImportedListRecipientsByPage200Response": FetchImportedListRecipientsByPage200Response,
    "FetchInboundSMSByPage200Response": FetchInboundSMSByPage200Response,
    "FetchIndustry200Response": FetchIndustry200Response,
    "FetchIndustry200ResponseAnyOf": FetchIndustry200ResponseAnyOf,
    "FetchIndustry200ResponseAnyOf1": FetchIndustry200ResponseAnyOf1,
    "FetchMembersCount200Response": FetchMembersCount200Response,
    "FetchMerchantURLRequestsPaged200Response": FetchMerchantURLRequestsPaged200Response,
    "FetchOptInListSubscribersByPage200Response": FetchOptInListSubscribersByPage200Response,
    "FetchOutboundSMSByPage200Response": FetchOutboundSMSByPage200Response,
    "FetchPerformanceTicketsPage200Response": FetchPerformanceTicketsPage200Response,
    "FetchStaticVouchersPage200Response": FetchStaticVouchersPage200Response,
    "ForbiddenRequest": ForbiddenRequest,
    "ForeignKeyDoesNotExist": ForeignKeyDoesNotExist,
    "Gaming": Gaming,
    "GamingAgeLimit": GamingAgeLimit,
    "HelpDeskRequest": HelpDeskRequest,
    "ImageGrid": ImageGrid,
    "ImportTicketsFromFile409Response": ImportTicketsFromFile409Response,
    "ImportTicketsRequest": ImportTicketsRequest,
    "ImportedList": ImportedList,
    "ImportedListRecipient": ImportedListRecipient,
    "InboundSMS": InboundSMS,
    "InternalServerError500": InternalServerError500,
    "LedgerEntry": LedgerEntry,
    "LedgerEntryParentObjectID": LedgerEntryParentObjectID,
    "LedgerEntryTransactionType": LedgerEntryTransactionType,
    "LinkBook": LinkBook,
    "LinkBookSection": LinkBookSection,
    "LoginStatus200Response": LoginStatus200Response,
    "Lounge": Lounge,
    "MSAnalyticsMemberCountPartitionedByDate": MSAnalyticsMemberCountPartitionedByDate,
    "MSAnalyticsMemberPointsRedeemedPartitionedByDate": MSAnalyticsMemberPointsRedeemedPartitionedByDate,
    "MSAnalyticsMemberPointsRefundedPartitionedByDate": MSAnalyticsMemberPointsRefundedPartitionedByDate,
    "MSAnalyticsMembershipTierAmountRedeemedPartitionedByDate": MSAnalyticsMembershipTierAmountRedeemedPartitionedByDate,
    "MSAnalyticsMembershipTierAmountRefundedPartitionedByDate": MSAnalyticsMembershipTierAmountRefundedPartitionedByDate,
    "MSMemberHistory": MSMemberHistory,
    "MSMemberHistoryPagination": MSMemberHistoryPagination,
    "MSMemberRedemption": MSMemberRedemption,
    "MSMemberRedemptionPagination": MSMemberRedemptionPagination,
    "MSMemberRedemptionRegisterID": MSMemberRedemptionRegisterID,
    "MSMemberRedemptionTransactionType": MSMemberRedemptionTransactionType,
    "MSMembershipTierHistory": MSMembershipTierHistory,
    "MSMembershipTierHistoryPagination": MSMembershipTierHistoryPagination,
    "MSMembershipTierRedemption": MSMembershipTierRedemption,
    "MSMembershipTierRedemptionPagination": MSMembershipTierRedemptionPagination,
    "MSMerchantCreditHistory": MSMerchantCreditHistory,
    "MSMerchantCreditHistoryPagination": MSMerchantCreditHistoryPagination,
    "MSMerchantCreditRedemption": MSMerchantCreditRedemption,
    "MSMerchantCreditRedemptionPagination": MSMerchantCreditRedemptionPagination,
    "MediaFile": MediaFile,
    "Member": Member,
    "MemberSearch": MemberSearch,
    "MemberSearchSearchKey": MemberSearchSearchKey,
    "MemberSearchSortKey": MemberSearchSortKey,
    "Merchant": Merchant,
    "MerchantCreditSearch": MerchantCreditSearch,
    "MerchantNotInitialized": MerchantNotInitialized,
    "MerchantTermsDocumentType": MerchantTermsDocumentType,
    "MerchantURL": MerchantURL,
    "Message": Message,
    "ModuleError": ModuleError,
    "NewsArticle": NewsArticle,
    "NotFound": NotFound,
    "OAIAssistantUpdateParams": OAIAssistantUpdateParams,
    "OAIAssistantUpdateParamsCreateParams": OAIAssistantUpdateParamsCreateParams,
    "OptInList": OptInList,
    "OptInListSource": OptInListSource,
    "OptInListSubscriber": OptInListSubscriber,
    "OptInListSubscriberOptInSourceID": OptInListSubscriberOptInSourceID,
    "Order": Order,
    "OrderStatus": OrderStatus,
    "OutboundSMS": OutboundSMS,
    "OutboundSMSPaymentObjectBroadcastID": OutboundSMSPaymentObjectBroadcastID,
    "OutboundSMSStatus": OutboundSMSStatus,
    "PaginatedWTMembers": PaginatedWTMembers,
    "PaginatedWTMerchantCredits": PaginatedWTMerchantCredits,
    "PaginationRequestWithIDAndWithoutSortOptions": PaginationRequestWithIDAndWithoutSortOptions,
    "PaginationRequestWithSortOptions": PaginationRequestWithSortOptions,
    "PaginationRequestWithSortOptionsSortOrder": PaginationRequestWithSortOptionsSortOrder,
    "PaymentDesign": PaymentDesign,
    "Performance": Performance,
    "PhoneNumber": PhoneNumber,
    "PhoneNumberCapabilities": PhoneNumberCapabilities,
    "PickA2PApplicationSubmissionExcludeKeyofA2PApplicationSubmissionStockExchangeOrStockTickerOrBrandContactEmailOrVerificationMobile": PickA2PApplicationSubmissionExcludeKeyofA2PApplicationSubmissionStockExchangeOrStockTickerOrBrandContactEmailOrVerificationMobile,
    "PickA2PBaseIntakeExcludeKeyofA2PBaseIntakeBusinessClassificationOrBusinessIndustryOrTaxIDTypeOrTaxIDOrWebsiteURLOrSocialMediaURLOrRegionsOfOperationOrMessagingVolumeHighOrJobTitleOrJobPosition": PickA2PBaseIntakeExcludeKeyofA2PBaseIntakeBusinessClassificationOrBusinessIndustryOrTaxIDTypeOrTaxIDOrWebsiteURLOrSocialMediaURLOrRegionsOfOperationOrMessagingVolumeHighOrJobTitleOrJobPosition,
    "PickCreateStaticVoucherCampaignWithVoucherExcludeKeyofcreateStaticVoucherCampaignWithVoucherIsActive": PickCreateStaticVoucherCampaignWithVoucherExcludeKeyofcreateStaticVoucherCampaignWithVoucherIsActive,
    "PickCreateStaticVoucherCampaignWithVoucherExcludeKeyofcreateStaticVoucherCampaignWithVoucherSourceID": PickCreateStaticVoucherCampaignWithVoucherExcludeKeyofcreateStaticVoucherCampaignWithVoucherSourceID,
    "PickMSEmployeeAPIKeyCreateParamsExcludeKeyofMSEmployeeAPIKeyCreateParamsEmployeeID": PickMSEmployeeAPIKeyCreateParamsExcludeKeyofMSEmployeeAPIKeyCreateParamsEmployeeID,
    "PickMSEmployeeAPIKeyUpdateParamsExcludeKeyofMSEmployeeAPIKeyUpdateParamsId": PickMSEmployeeAPIKeyUpdateParamsExcludeKeyofMSEmployeeAPIKeyUpdateParamsId,
    "PickMSMemberCreationParamsExcludeKeyofMSMemberCreationParamsMemberIdentifier": PickMSMemberCreationParamsExcludeKeyofMSMemberCreationParamsMemberIdentifier,
    "PickMSMemberExcludeKeyofMSMemberMemberIdentifier": PickMSMemberExcludeKeyofMSMemberMemberIdentifier,
    "PickMSMerchantCreditCreationParamsExcludeKeyofMSMerchantCreditCreationParamsMemberIdentifier": PickMSMerchantCreditCreationParamsExcludeKeyofMSMerchantCreditCreationParamsMemberIdentifier,
    "PickMSMerchantCreditExcludeKeyofMSMerchantCreditMemberIdentifier": PickMSMerchantCreditExcludeKeyofMSMerchantCreditMemberIdentifier,
    "PickPaginationRequestWithSortOptionsExcludeKeyofPaginationRequestWithSortOptionsSortKey": PickPaginationRequestWithSortOptionsExcludeKeyofPaginationRequestWithSortOptionsSortKey,
    "PickPaginationRequestWithSortOptionsExcludeKeyofPaginationRequestWithSortOptionsSortKeySortOrder": PickPaginationRequestWithSortOptionsExcludeKeyofPaginationRequestWithSortOptionsSortKeySortOrder,
    "PickPaginationRequestWithoutSortOptionsExcludeKeyofPaginationRequestWithoutSortOptionsIsArchiveIncluded": PickPaginationRequestWithoutSortOptionsExcludeKeyofPaginationRequestWithoutSortOptionsIsArchiveIncluded,
    "PickSSImportedListRecipientFromMembershipTierImportExcludeKeyofSSImportedListRecipientFromMembershipTierImportEmployeeIDOrTierID": PickSSImportedListRecipientFromMembershipTierImportExcludeKeyofSSImportedListRecipientFromMembershipTierImportEmployeeIDOrTierID,
    "PickSSImportedListUpdateParamsExcludeKeyofSSImportedListUpdateParamsId": PickSSImportedListUpdateParamsExcludeKeyofSSImportedListUpdateParamsId,
    "PickSSMobileNumberUpdateParamsExcludeKeyofSSMobileNumberUpdateParamsId": PickSSMobileNumberUpdateParamsExcludeKeyofSSMobileNumberUpdateParamsId,
    "PickSSOptInListCreateParamsExcludeKeyofSSOptInListCreateParamsEmployeeIDOrOptInConfirmedMediaURLsOrOptOutConfirmedMediaURLs": PickSSOptInListCreateParamsExcludeKeyofSSOptInListCreateParamsEmployeeIDOrOptInConfirmedMediaURLsOrOptOutConfirmedMediaURLs,
    "PickSSOptInListMemberUpdateParamsExcludeKeyofSSOptInListMemberUpdateParamsMerchantCreatedAtOrMaxSMSCount": PickSSOptInListMemberUpdateParamsExcludeKeyofSSOptInListMemberUpdateParamsMerchantCreatedAtOrMaxSMSCount,
    "PickSSOptInListMemberUpdateParamsExcludeKeyofSSOptInListMemberUpdateParamsMerchantCreatedAtOrMaxSMSCountOptInSourceID": PickSSOptInListMemberUpdateParamsExcludeKeyofSSOptInListMemberUpdateParamsMerchantCreatedAtOrMaxSMSCountOptInSourceID,
    "PickSSOptInListUpdateParamsExcludeKeyofSSOptInListUpdateParamsId": PickSSOptInListUpdateParamsExcludeKeyofSSOptInListUpdateParamsId,
    "PickSSOptInSourceUpdateParamsExcludeKeyofSSOptInSourceUpdateParamsId": PickSSOptInSourceUpdateParamsExcludeKeyofSSOptInSourceUpdateParamsId,
    "PickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhone": PickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhone,
    "PickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhonePaymentObjectBroadcastID": PickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhonePaymentObjectBroadcastID,
    "PickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhoneStatus": PickSSOutboundMessageLogExcludeKeyofSSOutboundMessageLogToCellPhoneStatus,
    "PickVSAdvertisementCreditCreateParamsExcludeKeyofVSAdvertisementCreditCreateParamsEmployeeID": PickVSAdvertisementCreditCreateParamsExcludeKeyofVSAdvertisementCreditCreateParamsEmployeeID,
    "PickVSAdvertisementCreditScanExcludeKeyofVSAdvertisementCreditScanRedeemedAtOrRefundedAt": PickVSAdvertisementCreditScanExcludeKeyofVSAdvertisementCreditScanRedeemedAtOrRefundedAt,
    "PickVSAdvertisementCreditUpdateParamsExcludeKeyofVSAdvertisementCreditUpdateParamsId": PickVSAdvertisementCreditUpdateParamsExcludeKeyofVSAdvertisementCreditUpdateParamsId,
    "PickVSCampaignUpdateParamsExcludeKeyofVSCampaignUpdateParamsStartDateOrExpirationDate": PickVSCampaignUpdateParamsExcludeKeyofVSCampaignUpdateParamsStartDateOrExpirationDate,
    "PickVSCampaignUpdateParamsExcludeKeyofVSCampaignUpdateParamsStartDateOrExpirationDateValueType": PickVSCampaignUpdateParamsExcludeKeyofVSCampaignUpdateParamsStartDateOrExpirationDateValueType,
    "PickVSDynamicVoucherExcludeKeyofVSDynamicVoucherTemporalDecreaseFrequencyType": PickVSDynamicVoucherExcludeKeyofVSDynamicVoucherTemporalDecreaseFrequencyType,
    "PickVSPaymentDesignCreateParamsExcludeKeyofVSPaymentDesignCreateParamsEmployeeIDOrAbbreviationOrAcronym": PickVSPaymentDesignCreateParamsExcludeKeyofVSPaymentDesignCreateParamsEmployeeIDOrAbbreviationOrAcronym,
    "PickVSPaymentDesignUpdateParamsExcludeKeyofVSPaymentDesignUpdateParamsId": PickVSPaymentDesignUpdateParamsExcludeKeyofVSPaymentDesignUpdateParamsId,
    "PickVSPaymentDesignUpdateParamsExcludeKeyofVSPaymentDesignUpdateParamsIdBorderStyleType": PickVSPaymentDesignUpdateParamsExcludeKeyofVSPaymentDesignUpdateParamsIdBorderStyleType,
    "PickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAt": PickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAt,
    "PickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAtRegisterID": PickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAtRegisterID,
    "PickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAtTransactionType": PickVSStaticVoucherExcludeKeyofVSStaticVoucherRedeemedAtOrRefundedAtOrLastViewedAtTransactionType,
    "PickWTEmailSubscriberUpdateParamsExcludeKeyofWTEmailSubscriberUpdateParamsId": PickWTEmailSubscriberUpdateParamsExcludeKeyofWTEmailSubscriberUpdateParamsId,
    "PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmail": PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmail,
    "PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartDay": PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartDay,
    "PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartHour": PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartHour,
    "PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartMeridiem": PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartMeridiem,
    "PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartMinute": PickWTEmployeeCreateExcludeKeyofWTEmployeeCreateEmailScheduleStartMinute,
    "PickWTMerchantCreditMemberIDOrCreditAmountOrMobileNumber": PickWTMerchantCreditMemberIDOrCreditAmountOrMobileNumber,
    "PickWTMerchantURLUpdateExcludeKeyofWTMerchantURLUpdateUrlID": PickWTMerchantURLUpdateExcludeKeyofWTMerchantURLUpdateUrlID,
    "PickWTNewsArticleUpdateParamsExcludeKeyofWTNewsArticleUpdateParamsId": PickWTNewsArticleUpdateParamsExcludeKeyofWTNewsArticleUpdateParamsId,
    "PickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListID": PickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListID,
    "PickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListIDBroadcastStatus": PickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListIDBroadcastStatus,
    "PickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListIDPaymentObjectPrefix": PickWTPaymentObjectBroadcastExcludeKeyofWTPaymentObjectBroadcastListTypeOrListIDPaymentObjectPrefix,
    "PickWTSmsSubscriberUpdateParamsExcludeKeyofWTSmsSubscriberUpdateParamsId": PickWTSmsSubscriberUpdateParamsExcludeKeyofWTSmsSubscriberUpdateParamsId,
    "PickWTStaticVoucherCampaignCreateParamsExcludeKeyofWTStaticVoucherCampaignCreateParamsStartDateTimeOrExpirationDateTime": PickWTStaticVoucherCampaignCreateParamsExcludeKeyofWTStaticVoucherCampaignCreateParamsStartDateTimeOrExpirationDateTime,
    "PickWTStaticVoucherCreateParamsExcludeKeyofWTStaticVoucherCreateParamsCampaignID": PickWTStaticVoucherCreateParamsExcludeKeyofWTStaticVoucherCreateParamsCampaignID,
    "Plan": Plan,
    "PresignedPost": PresignedPost,
    "PresignedPostFields": PresignedPostFields,
    "Product": Product,
    "ProductKey": ProductKey,
    "ProductTaxBehavior": ProductTaxBehavior,
    "ProductUpdateEntry": ProductUpdateEntry,
    "ProductUpdateIngestAck": ProductUpdateIngestAck,
    "ProductUpdateIngestBody": ProductUpdateIngestBody,
    "ProductUpdateType": ProductUpdateType,
    "PromoCode": PromoCode,
    "QRCodeDesign": QRCodeDesign,
    "ReachPerformanceStats": ReachPerformanceStats,
    "Request": Request,
    "Response": Response,
    "Role": Role,
    "RoleAuditLog": RoleAuditLog,
    "RoomRate": RoomRate,
    "RoomRateRoomSizeUnit": RoomRateRoomSizeUnit,
    "SSImportedListRecipientCreateParams": SSImportedListRecipientCreateParams,
    "SSOptInSource": SSOptInSource,
    "SSOutboundStatuses": SSOutboundStatuses,
    "SaveMerchantCreditPaymentDesignRequest": SaveMerchantCreditPaymentDesignRequest,
    "SaveTicketSettingsRequest": SaveTicketSettingsRequest,
    "SeatCount": SeatCount,
    "Service": Service,
    "SetDefaultPaymentMethodRequest": SetDefaultPaymentMethodRequest,
    "SimpleSMSBroadcast": SimpleSMSBroadcast,
    "SmsSubscriber": SmsSubscriber,
    "StaticVoucher": StaticVoucher,
    "StaticVoucherCampaign": StaticVoucherCampaign,
    "StaticVoucherCampaignBroadcast": StaticVoucherCampaignBroadcast,
    "StaticVoucherCampaignBroadcastBroadcastStatus": StaticVoucherCampaignBroadcastBroadcastStatus,
    "StaticVoucherCampaignBroadcastPaymentObjectPrefix": StaticVoucherCampaignBroadcastPaymentObjectPrefix,
    "StaticVoucherCampaignUpdate": StaticVoucherCampaignUpdate,
    "StaticVoucherCampaignValueType": StaticVoucherCampaignValueType,
    "StaticVoucherId": StaticVoucherId,
    "Status": Status,
    "SubscriptionFeature": SubscriptionFeature,
    "SubscriptionPlan": SubscriptionPlan,
    "SubscriptionPlanAnnual": SubscriptionPlanAnnual,
    "SubscriptionProduct": SubscriptionProduct,
    "SubscriptionProductValueBasis": SubscriptionProductValueBasis,
    "Tcpa": Tcpa,
    "Thread": Thread,
    "Ticket": Ticket,
    "TrafficClass": TrafficClass,
    "UpdateChromeThemePreferenceRequest": UpdateChromeThemePreferenceRequest,
    "UpdateChromeThemePreferenceRequestChromeTheme": UpdateChromeThemePreferenceRequestChromeTheme,
    "UpdateEmailNotificationPreferenceRequest": UpdateEmailNotificationPreferenceRequest,
    "UpdatePageTipsPreferenceRequest": UpdatePageTipsPreferenceRequest,
    "UpdateStaticVoucherCampaignWithVoucher": UpdateStaticVoucherCampaignWithVoucher,
    "VSCampaignGeneratedMessage": VSCampaignGeneratedMessage,
    "VSCampaignGeneratedMessagePagination": VSCampaignGeneratedMessagePagination,
    "VSDynamicVoucherStatus": VSDynamicVoucherStatus,
    "VectorStore": VectorStore,
    "Video": Video,
    "VideoProvider": VideoProvider,
    "VirtualBusinessCard": VirtualBusinessCard,
    "WTA2PApplicationUpdateParams": WTA2PApplicationUpdateParams,
    "WTAdvertisementCredit": WTAdvertisementCredit,
    "WTAdvertisementCreditCreateParams": WTAdvertisementCreditCreateParams,
    "WTAdvertisementCreditScan": WTAdvertisementCreditScan,
    "WTAdvertisementCreditUpdateParams": WTAdvertisementCreditUpdateParams,
    "WTAgeRestriction": WTAgeRestriction,
    "WTAmenityAccess": WTAmenityAccess,
    "WTAmenityCreateParams": WTAmenityCreateParams,
    "WTAmenityUpdateParams": WTAmenityUpdateParams,
    "WTAndroidKeystoreResponse": WTAndroidKeystoreResponse,
    "WTApplePassStyle": WTApplePassStyle,
    "WTAuthenticationCheckSessionTokenStatusResponse": WTAuthenticationCheckSessionTokenStatusResponse,
    "WTAuthenticationForgotPassword": WTAuthenticationForgotPassword,
    "WTAuthenticationLoginRequest": WTAuthenticationLoginRequest,
    "WTAuthenticationLoginResponse": WTAuthenticationLoginResponse,
    "WTAuthenticationLoginSecondFactorRequest": WTAuthenticationLoginSecondFactorRequest,
    "WTAuthenticationRegister": WTAuthenticationRegister,
    "WTAuthenticationRequestResetPassword": WTAuthenticationRequestResetPassword,
    "WTAuthenticationResendVerification": WTAuthenticationResendVerification,
    "WTAuthenticationResetPassword": WTAuthenticationResetPassword,
    "WTAuthenticationSSOLoginForDiscourse": WTAuthenticationSSOLoginForDiscourse,
    "WTAuthenticationVerifyEmail": WTAuthenticationVerifyEmail,
    "WTAutoResponder": WTAutoResponder,
    "WTAutoResponderCreateParams": WTAutoResponderCreateParams,
    "WTAutoResponderHit": WTAutoResponderHit,
    "WTAutoResponderHitOutcome": WTAutoResponderHitOutcome,
    "WTAutoResponderUpdateParams": WTAutoResponderUpdateParams,
    "WTBillingChangePlan": WTBillingChangePlan,
    "WTBillingChangePlanBillingCadence": WTBillingChangePlanBillingCadence,
    "WTBillingKeepPlanResponse": WTBillingKeepPlanResponse,
    "WTBillingSavePaymentMethod": WTBillingSavePaymentMethod,
    "WTBillingSetIndustry": WTBillingSetIndustry,
    "WTBillingVerifyPaymentMethodResponse": WTBillingVerifyPaymentMethodResponse,
    "WTBillingVerifyPaymentMethodResponseBillingCadence": WTBillingVerifyPaymentMethodResponseBillingCadence,
    "WTBrandingFooterLink": WTBrandingFooterLink,
    "WTCartLineInput": WTCartLineInput,
    "WTCartLineOption": WTCartLineOption,
    "WTCartLineProblem": WTCartLineProblem,
    "WTCartLineQuote": WTCartLineQuote,
    "WTCartPriceRequest": WTCartPriceRequest,
    "WTCartQuote": WTCartQuote,
    "WTCertificateDealCreateRequest": WTCertificateDealCreateRequest,
    "WTCertificateDealCreateRequestEntitlementType": WTCertificateDealCreateRequestEntitlementType,
    "WTCertificateEntitlementSnapshot": WTCertificateEntitlementSnapshot,
    "WTCertificatePurchaseRequest": WTCertificatePurchaseRequest,
    "WTConnectAccountStatus": WTConnectAccountStatus,
    "WTConnectMoney": WTConnectMoney,
    "WTConnectOnboardingLinkRequest": WTConnectOnboardingLinkRequest,
    "WTConnectOnboardingLinkResponse": WTConnectOnboardingLinkResponse,
    "WTConnectOnboardingStatus": WTConnectOnboardingStatus,
    "WTConnectPaymentsSummary": WTConnectPaymentsSummary,
    "WTConnectPaymentsSummaryBalance": WTConnectPaymentsSummaryBalance,
    "WTConnectRequirements": WTConnectRequirements,
    "WTCountResult": WTCountResult,
    "WTCurrentMerchantTermsVersion": WTCurrentMerchantTermsVersion,
    "WTCustomDomain": WTCustomDomain,
    "WTCustomDomainAdoption": WTCustomDomainAdoption,
    "WTCustomDomainError": WTCustomDomainError,
    "WTCustomDomainRequest": WTCustomDomainRequest,
    "WTCustomDomainState": WTCustomDomainState,
    "WTCustomDomainTXT": WTCustomDomainTXT,
    "WTCustomerSearchByMemberID": WTCustomerSearchByMemberID,
    "WTCustomerSearchByPhoneNumber": WTCustomerSearchByPhoneNumber,
    "WTDiningCreateParams": WTDiningCreateParams,
    "WTDiningUpdateParams": WTDiningUpdateParams,
    "WTDisclosureBasis": WTDisclosureBasis,
    "WTDressCode": WTDressCode,
    "WTDynamicVoucher": WTDynamicVoucher,
    "WTDynamicVoucherCreateParams": WTDynamicVoucherCreateParams,
    "WTDynamicVoucherRedemption": WTDynamicVoucherRedemption,
    "WTDynamicVoucherRedemptionTransactionType": WTDynamicVoucherRedemptionTransactionType,
    "WTDynamicVoucherSummary": WTDynamicVoucherSummary,
    "WTDynamicVoucherSummaryStatus": WTDynamicVoucherSummaryStatus,
    "WTDynamicVoucherUpdateParams": WTDynamicVoucherUpdateParams,
    "WTEarlyOptIn": WTEarlyOptIn,
    "WTEarlyOptInCount": WTEarlyOptInCount,
    "WTEarlyOptInImportRequest": WTEarlyOptInImportRequest,
    "WTEarlyOptInImportResult": WTEarlyOptInImportResult,
    "WTEarlyOptInPage": WTEarlyOptInPage,
    "WTEarlyOptInSkipCount": WTEarlyOptInSkipCount,
    "WTEarlyOptInTier": WTEarlyOptInTier,
    "WTEmailSubscriberCreateParams": WTEmailSubscriberCreateParams,
    "WTEmailSubscriberCreateParamsWalletUI": WTEmailSubscriberCreateParamsWalletUI,
    "WTEmailSubscriberUpdateParams": WTEmailSubscriberUpdateParams,
    "WTEmployee": WTEmployee,
    "WTEmployeeAPIKey": WTEmployeeAPIKey,
    "WTEmployeeAPIKeyCreateParams": WTEmployeeAPIKeyCreateParams,
    "WTEmployeeAPIKeyUpdateParams": WTEmployeeAPIKeyUpdateParams,
    "WTEmployeeAlertServiceCreate": WTEmployeeAlertServiceCreate,
    "WTEmployeeAlertStatus": WTEmployeeAlertStatus,
    "WTEmployeeCreate": WTEmployeeCreate,
    "WTEmployeeCreateDocument": WTEmployeeCreateDocument,
    "WTEmployeeCreateMediaFile": WTEmployeeCreateMediaFile,
    "WTEmployeeFileCreate": WTEmployeeFileCreate,
    "WTEmployeeImportRecords": WTEmployeeImportRecords,
    "WTEmployeeNotification": WTEmployeeNotification,
    "WTEmployeeNotificationType": WTEmployeeNotificationType,
    "WTEmployeePeerRoles": WTEmployeePeerRoles,
    "WTEmployeeS3FilePresign": WTEmployeeS3FilePresign,
    "WTEmployeeS3FilePresignContext": WTEmployeeS3FilePresignContext,
    "WTEmployeeScheduleSMSCampaignBroadcast": WTEmployeeScheduleSMSCampaignBroadcast,
    "WTEmployeeScheduleSimpleSMS": WTEmployeeScheduleSimpleSMS,
    "WTEmployeeScheduleSimpleSMSListType": WTEmployeeScheduleSimpleSMSListType,
    "WTEmployeeScheduleSimpleSMSToRecipient": WTEmployeeScheduleSimpleSMSToRecipient,
    "WTEmployeeSendHelpDeskResponse": WTEmployeeSendHelpDeskResponse,
    "WTEmployeeUpdate": WTEmployeeUpdate,
    "WTEmployeeUpdateRecords": WTEmployeeUpdateRecords,
    "WTFetchWalletPaymentObjectsWithToken": WTFetchWalletPaymentObjectsWithToken,
    "WTFinancingSoftPullRequest": WTFinancingSoftPullRequest,
    "WTFinancingSoftPullResponse": WTFinancingSoftPullResponse,
    "WTFulfillmentMode": WTFulfillmentMode,
    "WTGamingCreateParams": WTGamingCreateParams,
    "WTGamingUpdateParams": WTGamingUpdateParams,
    "WTGiftCardPurchaseRequest": WTGiftCardPurchaseRequest,
    "WTGiftClaimRequest": WTGiftClaimRequest,
    "WTGooglePassStyle": WTGooglePassStyle,
    "WTGuestAmountBreakdown": WTGuestAmountBreakdown,
    "WTGuestAvailableCredit": WTGuestAvailableCredit,
    "WTGuestAvailableCreditRequest": WTGuestAvailableCreditRequest,
    "WTGuestCreatePaymentIntentRequest": WTGuestCreatePaymentIntentRequest,
    "WTGuestCreatePaymentIntentResponse": WTGuestCreatePaymentIntentResponse,
    "WTGuestDonationRequest": WTGuestDonationRequest,
    "WTGuestDonationRequestType": WTGuestDonationRequestType,
    "WTGuestOrderReceipt": WTGuestOrderReceipt,
    "WTGuestReleaseCheckout": WTGuestReleaseCheckout,
    "WTGuestReleaseCheckoutRequest": WTGuestReleaseCheckoutRequest,
    "WTHours": WTHours,
    "WTHoursSpecialDate": WTHoursSpecialDate,
    "WTHoursWindow": WTHoursWindow,
    "WTImageGridCreateParams": WTImageGridCreateParams,
    "WTImageGridUpdateParams": WTImageGridUpdateParams,
    "WTImportConsentBasis": WTImportConsentBasis,
    "WTImportedList": WTImportedList,
    "WTImportedListRecipientFromMembershipTierImport": WTImportedListRecipientFromMembershipTierImport,
    "WTImportedListRecipientFromMembershipTierImportTierID": WTImportedListRecipientFromMembershipTierImportTierID,
    "WTImportedListRecipientImport": WTImportedListRecipientImport,
    "WTInfoGenesisLookupRequestErrors": WTInfoGenesisLookupRequestErrors,
    "WTInfoGenesisRecordFilterParameters": WTInfoGenesisRecordFilterParameters,
    "WTInfoGenesisRoutingIDs": WTInfoGenesisRoutingIDs,
    "WTInfoGenesisUniquePostingIDs": WTInfoGenesisUniquePostingIDs,
    "WTItemActionType": WTItemActionType,
    "WTItemBadge": WTItemBadge,
    "WTItemPhoto": WTItemPhoto,
    "WTLeadFiConsumerProfile": WTLeadFiConsumerProfile,
    "WTLeadFiConsumerProfileAddress": WTLeadFiConsumerProfileAddress,
    "WTLeadFiConsumerProfileAssets": WTLeadFiConsumerProfileAssets,
    "WTLeadFiConsumerProfileIncome": WTLeadFiConsumerProfileIncome,
    "WTLeadFiCreditOffer": WTLeadFiCreditOffer,
    "WTLeadFiInquiryResult": WTLeadFiInquiryResult,
    "WTLocalInstance": WTLocalInstance,
    "WTLoungeCreateParams": WTLoungeCreateParams,
    "WTLoungeUpdateParams": WTLoungeUpdateParams,
    "WTMediaFile": WTMediaFile,
    "WTMediaFileStatus": WTMediaFileStatus,
    "WTMediaProcessedReport": WTMediaProcessedReport,
    "WTMediaProcessedReportStatus": WTMediaProcessedReportStatus,
    "WTMediaUploadRequest": WTMediaUploadRequest,
    "WTMediaUploadTicket": WTMediaUploadTicket,
    "WTMember": WTMember,
    "WTMemberCreationParams": WTMemberCreationParams,
    "WTMemberUpdateAppliedReport": WTMemberUpdateAppliedReport,
    "WTMemberUpdateAppliedReportStatus": WTMemberUpdateAppliedReportStatus,
    "WTMemberUpdateJob": WTMemberUpdateJob,
    "WTMemberUpdateJobRequest": WTMemberUpdateJobRequest,
    "WTMemberUpdateJobStatus": WTMemberUpdateJobStatus,
    "WTMemberUpdateParams": WTMemberUpdateParams,
    "WTMemberUpdatePreviewReport": WTMemberUpdatePreviewReport,
    "WTMemberUpdateRevertRefusal": WTMemberUpdateRevertRefusal,
    "WTMemberUpdateRevertRefusalReason": WTMemberUpdateRevertRefusalReason,
    "WTMemberUpdateRevertResult": WTMemberUpdateRevertResult,
    "WTMembershipTier": WTMembershipTier,
    "WTMembershipTierCreationParams": WTMembershipTierCreationParams,
    "WTMembershipTierId": WTMembershipTierId,
    "WTMembershipTierUpdateParams": WTMembershipTierUpdateParams,
    "WTMembershipTierWithMemberCount": WTMembershipTierWithMemberCount,
    "WTMenu": WTMenu,
    "WTMenuCategory": WTMenuCategory,
    "WTMenuCreateParams": WTMenuCreateParams,
    "WTMenuDietaryTag": WTMenuDietaryTag,
    "WTMenuItem": WTMenuItem,
    "WTMenuItemCreateParams": WTMenuItemCreateParams,
    "WTMenuItemUpdateParams": WTMenuItemUpdateParams,
    "WTMenuOption": WTMenuOption,
    "WTMenuOptionGroup": WTMenuOptionGroup,
    "WTMenuOptionGroupCreateParams": WTMenuOptionGroupCreateParams,
    "WTMenuOptionGroupUpdateParams": WTMenuOptionGroupUpdateParams,
    "WTMenuScheduleWindow": WTMenuScheduleWindow,
    "WTMenuTaxCategory": WTMenuTaxCategory,
    "WTMenuUpdateParams": WTMenuUpdateParams,
    "WTMenuVenue": WTMenuVenue,
    "WTMenuVenueType": WTMenuVenueType,
    "WTMerchantCredit": WTMerchantCredit,
    "WTMerchantCreditCreationParams": WTMerchantCreditCreationParams,
    "WTMerchantURLCreate": WTMerchantURLCreate,
    "WTMerchantURLPathRequest": WTMerchantURLPathRequest,
    "WTMerchantURLUpdate": WTMerchantURLUpdate,
    "WTMerchantUpdate": WTMerchantUpdate,
    "WTMerchantUpdatePOSIntegration": WTMerchantUpdatePOSIntegration,
    "WTMerchantUpdatePointsOfContact": WTMerchantUpdatePointsOfContact,
    "WTMessageInstance": WTMessageInstance,
    "WTMessageType": WTMessageType,
    "WTNewsArticleCreateParams": WTNewsArticleCreateParams,
    "WTNewsArticleUpdateParams": WTNewsArticleUpdateParams,
    "WTOpenNow": WTOpenNow,
    "WTOptInList": WTOptInList,
    "WTOptInListCreationParams": WTOptInListCreationParams,
    "WTOrder": WTOrder,
    "WTOrderLineItem": WTOrderLineItem,
    "WTOrderLineOption": WTOrderLineOption,
    "WTOrderingSettings": WTOrderingSettings,
    "WTOrderingSettingsUpdateParams": WTOrderingSettingsUpdateParams,
    "WTOtpChannel": WTOtpChannel,
    "WTPassBrandKit": WTPassBrandKit,
    "WTPassStyleResponse": WTPassStyleResponse,
    "WTPassStyleResponseApple": WTPassStyleResponseApple,
    "WTPassStyleResponseGoogle": WTPassStyleResponseGoogle,
    "WTPassStyleResponseProviders": WTPassStyleResponseProviders,
    "WTPassStyleResponseProvidersApple": WTPassStyleResponseProvidersApple,
    "WTPaymentDesign": WTPaymentDesign,
    "WTPaymentDesignCreateParams": WTPaymentDesignCreateParams,
    "WTPaymentDesignUpdateParams": WTPaymentDesignUpdateParams,
    "WTPerformanceCreateParams": WTPerformanceCreateParams,
    "WTPerformanceUpdateParams": WTPerformanceUpdateParams,
    "WTPlanTier": WTPlanTier,
    "WTPointsAdjustParams": WTPointsAdjustParams,
    "WTPointsAdjustResult": WTPointsAdjustResult,
    "WTPointsAwardParams": WTPointsAwardParams,
    "WTPointsAwardResult": WTPointsAwardResult,
    "WTPointsAwardUndoResult": WTPointsAwardUndoResult,
    "WTPointsAwardUndoResultTierReverted": WTPointsAwardUndoResultTierReverted,
    "WTPointsLedgerEntry": WTPointsLedgerEntry,
    "WTPointsLedgerEntryType": WTPointsLedgerEntryType,
    "WTPointsLedgerPage": WTPointsLedgerPage,
    "WTPointsSettings": WTPointsSettings,
    "WTPointsSettingsSaveParams": WTPointsSettingsSaveParams,
    "WTPointsTierReverted": WTPointsTierReverted,
    "WTPosMachine": WTPosMachine,
    "WTPosMachineCreateParams": WTPosMachineCreateParams,
    "WTPosMachineUpdateParams": WTPosMachineUpdateParams,
    "WTPrivacyRequestChannel": WTPrivacyRequestChannel,
    "WTPrizeGamePlacement": WTPrizeGamePlacement,
    "WTPrizeGamePlayLimitPeriod": WTPrizeGamePlayLimitPeriod,
    "WTPrizeGamePlayRequest": WTPrizeGamePlayRequest,
    "WTPrizeGamePlayResult": WTPrizeGamePlayResult,
    "WTPrizeGamePlayResultOutcome": WTPrizeGamePlayResultOutcome,
    "WTPrizeGamePlayResultPrize": WTPrizeGamePlayResultPrize,
    "WTPrizeGameState": WTPrizeGameState,
    "WTPrizeGameStateEntry": WTPrizeGameStateEntry,
    "WTPrizeGameTrigger": WTPrizeGameTrigger,
    "WTPrizeGameType": WTPrizeGameType,
    "WTPrizeItemRules": WTPrizeItemRules,
    "WTPrizePromotion": WTPrizePromotion,
    "WTPrizePromotionCreateParams": WTPrizePromotionCreateParams,
    "WTPrizePromotionItem": WTPrizePromotionItem,
    "WTPrizePromotionItemCreateParams": WTPrizePromotionItemCreateParams,
    "WTPrizePromotionLargePoolStates": WTPrizePromotionLargePoolStates,
    "WTPrizePromotionPrizeTier": WTPrizePromotionPrizeTier,
    "WTPrizePromotionUpdateParams": WTPrizePromotionUpdateParams,
    "WTProductCreateParams": WTProductCreateParams,
    "WTProductUpdateParams": WTProductUpdateParams,
    "WTPromoCodeCreateParams": WTPromoCodeCreateParams,
    "WTPromoCodeUpdateParams": WTPromoCodeUpdateParams,
    "WTPublicBranding": WTPublicBranding,
    "WTPublicItemBranding": WTPublicItemBranding,
    "WTPublicVanityPage": WTPublicVanityPage,
    "WTPublicVanityPageMerchant": WTPublicVanityPageMerchant,
    "WTQRCodeDesign": WTQRCodeDesign,
    "WTQRCodeDesignCreateParams": WTQRCodeDesignCreateParams,
    "WTQRCodeDesignUpdateParams": WTQRCodeDesignUpdateParams,
    "WTQuickLink": WTQuickLink,
    "WTQuickLinkCreateParams": WTQuickLinkCreateParams,
    "WTQuickLinkLinkBookSectionID": WTQuickLinkLinkBookSectionID,
    "WTQuickLinkSectionCreateParams": WTQuickLinkSectionCreateParams,
    "WTQuickLinkSectionUpdateParams": WTQuickLinkSectionUpdateParams,
    "WTQuickLinkUpdateParams": WTQuickLinkUpdateParams,
    "WTQuietHoursStatus": WTQuietHoursStatus,
    "WTRelatedItemAdminRef": WTRelatedItemAdminRef,
    "WTRelatedItemRef": WTRelatedItemRef,
    "WTRelatedItemSearchResult": WTRelatedItemSearchResult,
    "WTRelatedItemSearchResults": WTRelatedItemSearchResults,
    "WTRelatedItemSourceType": WTRelatedItemSourceType,
    "WTRelatedItemStatus": WTRelatedItemStatus,
    "WTRelatedItemType": WTRelatedItemType,
    "WTRelatedItemUsage": WTRelatedItemUsage,
    "WTRelatedItems": WTRelatedItems,
    "WTRelatedItemsUpdate": WTRelatedItemsUpdate,
    "WTRole": WTRole,
    "WTRoomAmenity": WTRoomAmenity,
    "WTRoomRateCreateParams": WTRoomRateCreateParams,
    "WTRoomRateUpdateParams": WTRoomRateUpdateParams,
    "WTRoomSizeUnit": WTRoomSizeUnit,
    "WTSMSAcquirePhoneNumber": WTSMSAcquirePhoneNumber,
    "WTSMSImportOptInListSubscribers": WTSMSImportOptInListSubscribers,
    "WTSMSImportedListCreate": WTSMSImportedListCreate,
    "WTSMSOptInListSourceCreate": WTSMSOptInListSourceCreate,
    "WTSMSUpdatePhoneNumberConfig": WTSMSUpdatePhoneNumberConfig,
    "WTSegmentAdvisory": WTSegmentAdvisory,
    "WTSegmentAdvisoryRecommend": WTSegmentAdvisoryRecommend,
    "WTSegmentEstimate": WTSegmentEstimate,
    "WTSegmentEstimateEncoding": WTSegmentEstimateEncoding,
    "WTSegmentEstimateRequest": WTSegmentEstimateRequest,
    "WTSendFreeze": WTSendFreeze,
    "WTSendFreezeStatus": WTSendFreezeStatus,
    "WTServiceCreateParams": WTServiceCreateParams,
    "WTServiceUpdateParams": WTServiceUpdateParams,
    "WTSettingsSetPassword": WTSettingsSetPassword,
    "WTShareActivityReport": WTShareActivityReport,
    "WTShareActivityRow": WTShareActivityRow,
    "WTSmsCreditGrant": WTSmsCreditGrant,
    "WTSmsCreditGrantCreate": WTSmsCreditGrantCreate,
    "WTSmsCreditOverdraftUpdate": WTSmsCreditOverdraftUpdate,
    "WTSmsCreditSummary": WTSmsCreditSummary,
    "WTSmsSubscriberCreateParams": WTSmsSubscriberCreateParams,
    "WTSmsSubscriberCreateParamsWalletUI": WTSmsSubscriberCreateParamsWalletUI,
    "WTSmsSubscriberUpdateParams": WTSmsSubscriberUpdateParams,
    "WTStaticVoucher": WTStaticVoucher,
    "WTStaticVoucherCampaign": WTStaticVoucherCampaign,
    "WTStaticVoucherCampaignPreviewMessagesByPage": WTStaticVoucherCampaignPreviewMessagesByPage,
    "WTStaticVoucherCreateParams": WTStaticVoucherCreateParams,
    "WTStaticVoucherUpdateParams": WTStaticVoucherUpdateParams,
    "WTSystemApprovePhoneNumber": WTSystemApprovePhoneNumber,
    "WTSystemRoleCreate": WTSystemRoleCreate,
    "WTTCPAFilter": WTTCPAFilter,
    "WTTCPAOpt": WTTCPAOpt,
    "WTTCPAOptListID": WTTCPAOptListID,
    "WTTCPAOptSourceID": WTTCPAOptSourceID,
    "WTTCPAPrivacyRequest": WTTCPAPrivacyRequest,
    "WTTCPAPrivacyRequestForMerchant": WTTCPAPrivacyRequestForMerchant,
    "WTTCPAPrivacyRequestForMerchantMerchantID": WTTCPAPrivacyRequestForMerchantMerchantID,
    "WTTCPAPrivacyRequestResult": WTTCPAPrivacyRequestResult,
    "WTTicket": WTTicket,
    "WTTicketCreateParams": WTTicketCreateParams,
    "WTTicketImportStarted": WTTicketImportStarted,
    "WTTicketReachStats": WTTicketReachStats,
    "WTTicketUpdateParams": WTTicketUpdateParams,
    "WTTierThresholdApplyResult": WTTierThresholdApplyResult,
    "WTTierThresholdDirection": WTTierThresholdDirection,
    "WTTierThresholdParams": WTTierThresholdParams,
    "WTTierThresholdPreview": WTTierThresholdPreview,
    "WTTierThresholdUndoParams": WTTierThresholdUndoParams,
    "WTTierThresholdUndoResult": WTTierThresholdUndoResult,
    "WTTierThresholdVersion": WTTierThresholdVersion,
    "WTTierThresholdVersionKind": WTTierThresholdVersionKind,
    "WTTrafficClass": WTTrafficClass,
    "WTTwilioRequestAuthyCode": WTTwilioRequestAuthyCode,
    "WTTwilioVerifyAuthyCode": WTTwilioVerifyAuthyCode,
    "WTTwilioVerifyAuthyCodeResponse": WTTwilioVerifyAuthyCodeResponse,
    "WTTwoFactorCode": WTTwoFactorCode,
    "WTTwoFactorDisable": WTTwoFactorDisable,
    "WTTwoFactorRecoveryCodes": WTTwoFactorRecoveryCodes,
    "WTTwoFactorSetup": WTTwoFactorSetup,
    "WTTwoFactorSetupRequest": WTTwoFactorSetupRequest,
    "WTTwoFactorStatus": WTTwoFactorStatus,
    "WTVenueAgeLimit": WTVenueAgeLimit,
    "WTVideoCreateParams": WTVideoCreateParams,
    "WTVideoOrientation": WTVideoOrientation,
    "WTVideoPlaybackSource": WTVideoPlaybackSource,
    "WTVideoPlaybackSourceType": WTVideoPlaybackSourceType,
    "WTVideoStatus": WTVideoStatus,
    "WTVideoUpdateParams": WTVideoUpdateParams,
    "WTVideoUploadProvision": WTVideoUploadProvision,
    "WTVideoUploadProvisionParams": WTVideoUploadProvisionParams,
    "WTVideoUploadProvisionProvider": WTVideoUploadProvisionProvider,
    "WTVirtualBusinessCardCreateParams": WTVirtualBusinessCardCreateParams,
    "WTVirtualBusinessCardUpdateParams": WTVirtualBusinessCardUpdateParams,
    "WTWalletConfigurationSaveWalletRecord": WTWalletConfigurationSaveWalletRecord,
    "WTWalletConfigurationSaveWalletRecordApplePassStyle": WTWalletConfigurationSaveWalletRecordApplePassStyle,
    "WTWalletConfigurationSaveWalletRecordDonationLabel": WTWalletConfigurationSaveWalletRecordDonationLabel,
    "WTWalletConfigurationSaveWalletRecordGooglePassStyle": WTWalletConfigurationSaveWalletRecordGooglePassStyle,
    "WTWalletConfigurationSaveWalletRecordPassBrandKit": WTWalletConfigurationSaveWalletRecordPassBrandKit,
    "WTWalletConfigurationSaveWalletRecordSmsOptInSourceID": WTWalletConfigurationSaveWalletRecordSmsOptInSourceID,
    "WTWalletCornerStyle": WTWalletCornerStyle,
    "WTWalletHeaderStyle": WTWalletHeaderStyle,
    "WTWalletItemRedemption": WTWalletItemRedemption,
    "WTWalletMenuSectionColors": WTWalletMenuSectionColors,
    "WTWalletMenuStyle": WTWalletMenuStyle,
    "WTWalletObjectPrefixCounts": WTWalletObjectPrefixCounts,
    "WTWalletOrdering": WTWalletOrdering,
    "WTWalletPageView": WTWalletPageView,
    "WTWalletPageViewCount": WTWalletPageViewCount,
    "WTWalletPageViewGeoPoint": WTWalletPageViewGeoPoint,
    "WTWalletPassProvider": WTWalletPassProvider,
    "WTWalletSectionAccess": WTWalletSectionAccess,
    "WTWalletSectionTopItem": WTWalletSectionTopItem,
    "WTWalletSectionViews": WTWalletSectionViews,
    "WTWebsiteWidget": WTWebsiteWidget,
    "WTWebsiteWidgetEmbedders": WTWebsiteWidgetEmbedders,
    "WTWebsiteWidgetOriginsUpdate": WTWebsiteWidgetOriginsUpdate,
    "WTWhatsAppInboundWebhook": WTWhatsAppInboundWebhook,
    "WTWhatsAppStatusCallback": WTWhatsAppStatusCallback,
    "WalletConfiguration": WalletConfiguration,
    "WalletPageView": WalletPageView,
    "Webpage": Webpage,
    "WhatsNewArticle": WhatsNewArticle,
    "WhatsNewStage": WhatsNewStage,
}

export class ObjectSerializer {
    public static findCorrectType(data: any, expectedType: string) {
        if (data == undefined) {
            return expectedType;
        } else if (primitives.indexOf(expectedType.toLowerCase()) !== -1) {
            return expectedType;
        } else if (expectedType === "Date") {
            return expectedType;
        } else {
            if (enumsMap[expectedType]) {
                return expectedType;
            }

            if (!typeMap[expectedType]) {
                return expectedType; // w/e we don't know the type
            }

            // Check the discriminator
            let discriminatorProperty = typeMap[expectedType].discriminator;
            if (discriminatorProperty == null) {
                return expectedType; // the type does not have a discriminator. use it.
            } else {
                if (data[discriminatorProperty]) {
                    var discriminatorType = data[discriminatorProperty];
                    if(typeMap[discriminatorType]){
                        return discriminatorType; // use the type given in the discriminator
                    } else {
                        return expectedType; // discriminator did not map to a type
                    }
                } else {
                    return expectedType; // discriminator was not present (or an empty string)
                }
            }
        }
    }

    public static serialize(data: any, type: string) {
        if (data == undefined) {
            return data;
        } else if (primitives.indexOf(type.toLowerCase()) !== -1) {
            return data;
        } else if (type.lastIndexOf("Array<", 0) === 0) { // string.startsWith pre es6
            let subType: string = type.replace("Array<", ""); // Array<Type> => Type>
            subType = subType.substring(0, subType.length - 1); // Type> => Type
            let transformedData: any[] = [];
            for (let index = 0; index < data.length; index++) {
                let datum = data[index];
                transformedData.push(ObjectSerializer.serialize(datum, subType));
            }
            return transformedData;
        } else if (type === "Date") {
            return data.toISOString();
        } else {
            if (enumsMap[type]) {
                return data;
            }
            if (!typeMap[type]) { // in case we dont know the type
                return data;
            }

            // Get the actual type of this object
            type = this.findCorrectType(data, type);

            // get the map for the correct type.
            let attributeTypes = typeMap[type].getAttributeTypeMap();
            let instance: {[index: string]: any} = {};
            for (let index = 0; index < attributeTypes.length; index++) {
                let attributeType = attributeTypes[index];
                instance[attributeType.baseName] = ObjectSerializer.serialize(data[attributeType.name], attributeType.type);
            }
            return instance;
        }
    }

    public static deserialize(data: any, type: string) {
        // polymorphism may change the actual type.
        type = ObjectSerializer.findCorrectType(data, type);
        if (data == undefined) {
            return data;
        } else if (primitives.indexOf(type.toLowerCase()) !== -1) {
            return data;
        } else if (type.lastIndexOf("Array<", 0) === 0) { // string.startsWith pre es6
            let subType: string = type.replace("Array<", ""); // Array<Type> => Type>
            subType = subType.substring(0, subType.length - 1); // Type> => Type
            let transformedData: any[] = [];
            for (let index = 0; index < data.length; index++) {
                let datum = data[index];
                transformedData.push(ObjectSerializer.deserialize(datum, subType));
            }
            return transformedData;
        } else if (type === "Date") {
            return new Date(data);
        } else {
            if (enumsMap[type]) {// is Enum
                return data;
            }

            if (!typeMap[type]) { // dont know the type
                return data;
            }
            let instance = new typeMap[type]();
            let attributeTypes = typeMap[type].getAttributeTypeMap();
            for (let index = 0; index < attributeTypes.length; index++) {
                let attributeType = attributeTypes[index];
                instance[attributeType.name] = ObjectSerializer.deserialize(data[attributeType.baseName], attributeType.type);
            }
            return instance;
        }
    }
}

export interface Authentication {
    /**
    * Apply authentication settings to header and query params.
    */
    applyToRequest(requestOptions: localVarRequest.Options): Promise<void> | void;
}

export class HttpBasicAuth implements Authentication {
    public username: string = '';
    public password: string = '';

    applyToRequest(requestOptions: localVarRequest.Options): void {
        requestOptions.auth = {
            username: this.username, password: this.password
        }
    }
}

export class HttpBearerAuth implements Authentication {
    public accessToken: string | (() => string) = '';

    applyToRequest(requestOptions: localVarRequest.Options): void {
        if (requestOptions && requestOptions.headers) {
            const accessToken = typeof this.accessToken === 'function'
                            ? this.accessToken()
                            : this.accessToken;
            requestOptions.headers["Authorization"] = "Bearer " + accessToken;
        }
    }
}

export class ApiKeyAuth implements Authentication {
    public apiKey: string = '';

    constructor(private location: string, private paramName: string) {
    }

    applyToRequest(requestOptions: localVarRequest.Options): void {
        if (this.location == "query") {
            (<any>requestOptions.qs)[this.paramName] = this.apiKey;
        } else if (this.location == "header" && requestOptions && requestOptions.headers) {
            requestOptions.headers[this.paramName] = this.apiKey;
        } else if (this.location == 'cookie' && requestOptions && requestOptions.headers) {
            if (requestOptions.headers['Cookie']) {
                requestOptions.headers['Cookie'] += '; ' + this.paramName + '=' + encodeURIComponent(this.apiKey);
            }
            else {
                requestOptions.headers['Cookie'] = this.paramName + '=' + encodeURIComponent(this.apiKey);
            }
        }
    }
}

export class OAuth implements Authentication {
    public accessToken: string = '';

    applyToRequest(requestOptions: localVarRequest.Options): void {
        if (requestOptions && requestOptions.headers) {
            requestOptions.headers["Authorization"] = "Bearer " + this.accessToken;
        }
    }
}

export class VoidAuth implements Authentication {
    public username: string = '';
    public password: string = '';

    applyToRequest(_: localVarRequest.Options): void {
        // Do nothing
    }
}

export type Interceptor = (requestOptions: localVarRequest.Options) => (Promise<void> | void);
