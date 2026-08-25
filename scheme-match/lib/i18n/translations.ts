import type { InterfaceLanguage } from "@/types/onboarding";
import type { MatchStatus } from "@/types/eligibility";

export type TranslationKey =
  | "nav.back"
  | "nav.restart"
  | "nav.skipForNow"
  | "nav.buildSupportMapAction"
  | "nav.returnToSchemeMatch"
  | "nav.backToPath"
  | "profile.sectionLabel"
  | "profile.progressOf"
  | "profile.notSureYet"
  | "profile.privacyNote"
  | "profile.summaryNote"
  | "step.language.eyebrow"
  | "step.language.title"
  | "step.language.helper"
  | "step.relationship.eyebrow"
  | "step.relationship.title"
  | "step.relationship.helper"
  | "step.educationStage.eyebrow"
  | "step.educationStage.title"
  | "step.educationStage.helper"
  | "step.state.eyebrow"
  | "step.state.title"
  | "step.state.helper"
  | "step.institutionType.eyebrow"
  | "step.institutionType.title"
  | "step.institutionType.helper"
  | "step.incomeRange.eyebrow"
  | "step.incomeRange.title"
  | "step.incomeRange.helper"
  | "step.academicPerformance.eyebrow"
  | "step.academicPerformance.title"
  | "step.academicPerformance.helper"
  | "step.category.eyebrow"
  | "step.category.title"
  | "step.category.helper"
  | "step.educationGoal.eyebrow"
  | "step.educationGoal.title"
  | "step.educationGoal.helper"
  | "step.summary.eyebrow"
  | "step.summary.title"
  | "step.summary.helper"
  | "summaryRow.language"
  | "summaryRow.relationship"
  | "summaryRow.stage"
  | "summaryRow.state"
  | "summaryRow.institution"
  | "summaryRow.income"
  | "summaryRow.performance"
  | "summaryRow.category"
  | "summaryRow.goal"
  | "summaryGroup.about"
  | "summaryGroup.locationEducation"
  | "summaryGroup.financial"
  | "summaryGroup.goal"
  | "matching.eyebrow"
  | "matching.title"
  | "matching.step1"
  | "matching.step2"
  | "matching.step3"
  | "matching.step4"
  | "matching.node.profile"
  | "matching.node.eligibility"
  | "matching.node.opportunities"
  | "matching.node.preparation"
  | "matching.node.supportMap"
  | "supportMap.title"
  | "supportMap.lead"
  | "supportMap.yourProfileLabel"
  | "supportMap.opportunitiesCount"
  | "supportMap.emptyGroup"
  | "supportMap.emptyGroupBody"
  | "supportMap.lowCoverageTitle"
  | "supportMap.lowCoverageBody"
  | "supportMap.reviewProfileAction"
  | "supportMap.footerNote"
  | "group.strong_match.label"
  | "group.strong_match.note"
  | "group.needs_verification.label"
  | "group.needs_verification.note"
  | "group.prepare_for_later.label"
  | "group.prepare_for_later.note"
  | "group.not_currently_a_match.label"
  | "group.not_currently_a_match.note"
  | "status.strong_match"
  | "status.needs_verification"
  | "status.not_currently_a_match"
  | "status.insufficient_information"
  | "opportunity.whyThisMatches"
  | "opportunity.needsAttention"
  | "detail.notFoundEyebrow"
  | "detail.notFoundTitle"
  | "detail.opportunityDetailLabel"
  | "detail.whatThisOffersTitle"
  | "detail.whatThisOffersEyebrow"
  | "detail.leadText"
  | "detail.whyYouMatch"
  | "detail.deterministicRulesEyebrow"
  | "detail.noRulesConfirmed"
  | "detail.whatNeedsAttention"
  | "detail.checkBeforePreparingEyebrow"
  | "detail.noBlockers"
  | "detail.missingPrefix"
  | "detail.yourNextStep"
  | "detail.actionEyebrow"
  | "detail.nextStepGuidance"
  | "detail.requirementsTitle"
  | "detail.mockChecklistEyebrow"
  | "detail.required"
  | "detail.optional"
  | "detail.checklistItemSuffix"
  | "detail.applicationPathTitle"
  | "detail.mockFunctionalityEyebrow"
  | "detail.applicationStep.prepare"
  | "detail.applicationStep.review"
  | "detail.applicationStep.mockSubmit"
  | "detail.applicationStep.simulatedStatus"
  | "detail.preparationWorkspace"
  | "detail.simulatedFlow"
  | "detail.footerPrivacyNote";

const en: Record<TranslationKey, string> = {
  "nav.back": "Back",
  "nav.restart": "Restart",
  "nav.skipForNow": "Skip for now",
  "nav.buildSupportMapAction": "Build my support map →",
  "nav.returnToSchemeMatch": "Return to SchemeMatch",
  "nav.backToPath": "Back to path",
  "profile.sectionLabel": "Your profile",
  "profile.progressOf": "{current} of {total}",
  "profile.notSureYet": "Not sure yet",
  "profile.privacyNote":
    "We will never ask for Aadhaar, PAN, OTP, bank details, passwords, or real documents in this prototype.",
  "profile.summaryNote": "These are the answers you provided. No real identity data is used.",
  "step.language.eyebrow": "Language",
  "step.language.title": "Which language would you like to use?",
  "step.language.helper":
    "SchemeMatch is available in English and Hindi right now. More Indian languages are planned.",
  "step.relationship.eyebrow": "Who are you helping?",
  "step.relationship.title": "Who is this support map for?",
  "step.relationship.helper":
    "This helps us speak to the right person without collecting any extra identity details.",
  "step.educationStage.eyebrow": "Current stage",
  "step.educationStage.title": "What stage best describes them right now?",
  "step.educationStage.helper": "Choose the closest fit.",
  "step.state.eyebrow": "Location",
  "step.state.title": "Where is the student currently studying?",
  "step.state.helper":
    "This helps narrow state-specific support paths without collecting address or district details.",
  "step.institutionType.eyebrow": "Institution",
  "step.institutionType.title": "What type of institution do they attend?",
  "step.institutionType.helper": "Some opportunities depend on institution type or verification.",
  "step.incomeRange.eyebrow": "Income range",
  "step.incomeRange.title": "What is the approximate annual family income range?",
  "step.incomeRange.helper": "Choose a range. Do not enter bank, tax, PAN, or payment details.",
  "step.academicPerformance.eyebrow": "Academic signal",
  "step.academicPerformance.title": "How would you describe recent academic performance?",
  "step.academicPerformance.helper":
    "This is used only for the deterministic matching rules and readiness notes.",
  "step.category.eyebrow": "Relevant context",
  "step.category.title": "Is there a category that may be relevant?",
  "step.category.helper": "Skip anything that does not apply. No identity document is requested.",
  "step.educationGoal.eyebrow": "Next step",
  "step.educationGoal.title": "What path are they hoping to move toward?",
  "step.educationGoal.helper":
    "This helps SchemeMatch prepare the support map around the student's direction.",
  "step.summary.eyebrow": "Ready",
  "step.summary.title": "Build your support map?",
  "step.summary.helper": "We'll use this profile to prepare the matching transition.",
  "summaryRow.language": "Language",
  "summaryRow.relationship": "Who this is for",
  "summaryRow.stage": "Stage",
  "summaryRow.state": "State",
  "summaryRow.institution": "Institution",
  "summaryRow.income": "Income range",
  "summaryRow.performance": "Performance",
  "summaryRow.category": "Category",
  "summaryRow.goal": "Next step",
  "summaryGroup.about": "About you",
  "summaryGroup.locationEducation": "Location & education",
  "summaryGroup.financial": "Financial & academic",
  "summaryGroup.goal": "Direction",
  "matching.eyebrow": "Building your path",
  "matching.title": "Turning your profile into a support map",
  "matching.step1": "Understanding your situation",
  "matching.step2": "Checking available support paths",
  "matching.step3": "Finding what you may need to prepare",
  "matching.step4": "Your path is ready",
  "matching.node.profile": "Profile",
  "matching.node.eligibility": "Eligibility",
  "matching.node.opportunities": "Opportunities",
  "matching.node.preparation": "Preparation",
  "matching.node.supportMap": "Support Map",
  "supportMap.title": "Your path to education support",
  "supportMap.lead": "We found opportunities worth exploring based on the information you provided.",
  "supportMap.yourProfileLabel": "Your profile",
  "supportMap.opportunitiesCount": "{count} opportunities",
  "supportMap.emptyGroup":
    "We couldn't find a strong match from the support currently covered by this prototype.",
  "supportMap.emptyGroupBody":
    "This is a limited curated dataset, not a full picture of what's available. Try adjusting your profile or explore the other sections below.",
  "supportMap.lowCoverageTitle":
    "We don't have enough verified opportunities for this profile in the current prototype yet.",
  "supportMap.lowCoverageBody":
    "This prototype uses a limited curated dataset. It does not mean you are ineligible for government support.",
  "supportMap.reviewProfileAction": "Review your profile",
  "supportMap.footerNote":
    "Prototype • Synthetic scheme data • Not affiliated with or approved by any government body. Results are deterministic guidance, not an official eligibility decision.",
  "group.strong_match.label": "Strong match",
  "group.strong_match.note": "Worth exploring first based on the information provided.",
  "group.needs_verification.label": "Needs verification",
  "group.needs_verification.note": "Promising, but one or more details need checking.",
  "group.prepare_for_later.label": "Prepare for later",
  "group.prepare_for_later.note": "Useful to keep on the path while gathering information.",
  "group.not_currently_a_match.label": "Not currently a match",
  "group.not_currently_a_match.note": "Shown when the reason helps explain the path.",
  "status.strong_match": "Likely match",
  "status.needs_verification": "Needs verification",
  "status.not_currently_a_match": "Not currently a match",
  "status.insufficient_information": "Insufficient information",
  "opportunity.whyThisMatches": "Why this is on your path",
  "opportunity.needsAttention": "Needs attention",
  "detail.notFoundEyebrow": "Not found",
  "detail.notFoundTitle": "We could not find that opportunity.",
  "detail.opportunityDetailLabel": "Opportunity detail",
  "detail.whatThisOffersTitle": "What This Support Offers",
  "detail.whatThisOffersEyebrow": "Overview",
  "detail.leadText":
    "Based on the information provided, you appear to meet the listed criteria where the deterministic rules pass. This is not an official eligibility decision.",
  "detail.whyYouMatch": "Why You Match",
  "detail.deterministicRulesEyebrow": "Deterministic rules",
  "detail.noRulesConfirmed": "No matching criteria have been confirmed from the current profile.",
  "detail.whatNeedsAttention": "What Needs Attention",
  "detail.checkBeforePreparingEyebrow": "Check before preparing",
  "detail.noBlockers": "No blockers are visible in the current deterministic result.",
  "detail.missingPrefix": "Missing:",
  "detail.yourNextStep": "Your Next Step",
  "detail.actionEyebrow": "Action",
  "detail.nextStepGuidance":
    "Use this as preparation guidance only. Mock submission and status tracking are simulated prototype features.",
  "detail.requirementsTitle": "Requirements",
  "detail.mockChecklistEyebrow": "Checklist",
  "detail.required": "Required",
  "detail.optional": "Optional",
  "detail.checklistItemSuffix": "Checklist item",
  "detail.applicationPathTitle": "Application path",
  "detail.mockFunctionalityEyebrow": "Mock functionality",
  "detail.applicationStep.prepare": "Prepare",
  "detail.applicationStep.review": "Review",
  "detail.applicationStep.mockSubmit": "Mock submit",
  "detail.applicationStep.simulatedStatus": "Simulated status",
  "detail.preparationWorkspace": "Preparation workspace",
  "detail.simulatedFlow": "Simulated prototype flow",
  "detail.footerPrivacyNote":
    "DEMO DATA ONLY. No real government system is contacted, no real documents are uploaded, and no official submission is made."
};

const hi: Record<TranslationKey, string> = {
  "nav.back": "वापस",
  "nav.restart": "फिर से शुरू करें",
  "nav.skipForNow": "अभी छोड़ें",
  "nav.buildSupportMapAction": "मेरा सपोर्ट मैप बनाएं →",
  "nav.returnToSchemeMatch": "SchemeMatch पर लौटें",
  "nav.backToPath": "पथ पर वापस जाएं",
  "profile.sectionLabel": "आपकी प्रोफ़ाइल",
  "profile.progressOf": "{total} में से {current}",
  "profile.notSureYet": "अभी तय नहीं",
  "profile.privacyNote":
    "इस प्रोटोटाइप में हम कभी भी आधार, पैन, OTP, बैंक विवरण, पासवर्ड, या असली दस्तावेज़ नहीं मांगेंगे।",
  "profile.summaryNote": "यह आपके द्वारा दिए गए उत्तर हैं। कोई वास्तविक पहचान डेटा उपयोग नहीं किया जाता।",
  "step.language.eyebrow": "भाषा",
  "step.language.title": "आप किस भाषा का उपयोग करना चाहेंगे?",
  "step.language.helper":
    "SchemeMatch अभी अंग्रेज़ी और हिन्दी में उपलब्ध है। और भारतीय भाषाएं जल्द आएंगी।",
  "step.relationship.eyebrow": "आप किसकी मदद कर रहे हैं?",
  "step.relationship.title": "यह सपोर्ट मैप किसके लिए है?",
  "step.relationship.helper": "इससे हमें सही व्यक्ति से बात करने में मदद मिलती है, बिना अतिरिक्त पहचान विवरण लिए।",
  "step.educationStage.eyebrow": "मौजूदा स्तर",
  "step.educationStage.title": "अभी वे किस स्तर पर हैं?",
  "step.educationStage.helper": "जो सबसे करीब हो, वह चुनें।",
  "step.state.eyebrow": "स्थान",
  "step.state.title": "छात्र अभी कहां पढ़ाई कर रहा है?",
  "step.state.helper": "इससे पता या ज़िला लिए बिना राज्य-विशिष्ट सहायता खोजने में मदद मिलती है।",
  "step.institutionType.eyebrow": "संस्थान",
  "step.institutionType.title": "वे किस तरह के संस्थान में पढ़ते हैं?",
  "step.institutionType.helper": "कुछ अवसर संस्थान के प्रकार या सत्यापन पर निर्भर करते हैं।",
  "step.incomeRange.eyebrow": "आय सीमा",
  "step.incomeRange.title": "पारिवारिक वार्षिक आय लगभग कितनी है?",
  "step.incomeRange.helper": "एक सीमा चुनें। बैंक, टैक्स, पैन या भुगतान विवरण न दें।",
  "step.academicPerformance.eyebrow": "शैक्षणिक प्रदर्शन",
  "step.academicPerformance.title": "हाल का शैक्षणिक प्रदर्शन कैसा रहा है?",
  "step.academicPerformance.helper": "इसका उपयोग केवल मिलान नियमों और तैयारी संबंधी सुझावों के लिए किया जाता है।",
  "step.category.eyebrow": "प्रासंगिक जानकारी",
  "step.category.title": "क्या कोई श्रेणी लागू होती है?",
  "step.category.helper": "जो लागू न हो उसे छोड़ दें। कोई पहचान दस्तावेज़ नहीं मांगा जाता।",
  "step.educationGoal.eyebrow": "अगला कदम",
  "step.educationGoal.title": "वे किस दिशा में आगे बढ़ना चाहते हैं?",
  "step.educationGoal.helper": "इससे SchemeMatch को छात्र की दिशा के अनुसार सपोर्ट मैप तैयार करने में मदद मिलती है।",
  "step.summary.eyebrow": "तैयार",
  "step.summary.title": "अपना सपोर्ट मैप बनाएं?",
  "step.summary.helper": "मिलान की प्रक्रिया तैयार करने के लिए हम इसी प्रोफ़ाइल का उपयोग करेंगे।",
  "summaryRow.language": "भाषा",
  "summaryRow.relationship": "यह किसके लिए है",
  "summaryRow.stage": "स्तर",
  "summaryRow.state": "राज्य",
  "summaryRow.institution": "संस्थान",
  "summaryRow.income": "आय सीमा",
  "summaryRow.performance": "प्रदर्शन",
  "summaryRow.category": "श्रेणी",
  "summaryRow.goal": "अगला कदम",
  "summaryGroup.about": "आपके बारे में",
  "summaryGroup.locationEducation": "स्थान और शिक्षा",
  "summaryGroup.financial": "आय और शैक्षणिक",
  "summaryGroup.goal": "दिशा",
  "matching.eyebrow": "आपका पथ तैयार हो रहा है",
  "matching.title": "आपकी प्रोफ़ाइल को सपोर्ट मैप में बदला जा रहा है",
  "matching.step1": "आपकी स्थिति को समझा जा रहा है",
  "matching.step2": "उपलब्ध सहायता विकल्प जांचे जा रहे हैं",
  "matching.step3": "तैयारी के लिए ज़रूरी चीज़ें खोजी जा रही हैं",
  "matching.step4": "आपका पथ तैयार है",
  "matching.node.profile": "प्रोफ़ाइल",
  "matching.node.eligibility": "पात्रता",
  "matching.node.opportunities": "अवसर",
  "matching.node.preparation": "तैयारी",
  "matching.node.supportMap": "सपोर्ट मैप",
  "supportMap.title": "शिक्षा सहायता की दिशा में आपका पथ",
  "supportMap.lead": "आपकी दी गई जानकारी के आधार पर हमें कुछ उपयोगी अवसर मिले हैं।",
  "supportMap.yourProfileLabel": "आपकी प्रोफ़ाइल",
  "supportMap.opportunitiesCount": "{count} अवसर",
  "supportMap.emptyGroup":
    "इस प्रोटोटाइप में शामिल सहायता में से हमें कोई मजबूत मिलान नहीं मिला।",
  "supportMap.emptyGroupBody":
    "यह एक सीमित, चुनिंदा डेटासेट है, उपलब्ध सहायता की पूरी तस्वीर नहीं। अपनी प्रोफ़ाइल में बदलाव करके देखें या नीचे दिए गए अन्य भाग देखें।",
  "supportMap.lowCoverageTitle":
    "इस प्रोफ़ाइल के लिए अभी हमारे पास पर्याप्त सत्यापित अवसर नहीं हैं।",
  "supportMap.lowCoverageBody":
    "यह प्रोटोटाइप एक सीमित, चुनिंदा डेटासेट का उपयोग करता है। इसका मतलब यह नहीं कि आप सरकारी सहायता के लिए अपात्र हैं।",
  "supportMap.reviewProfileAction": "अपनी प्रोफ़ाइल जांचें",
  "supportMap.footerNote":
    "प्रोटोटाइप • सिंथेटिक स्कीम डेटा • यह किसी सरकारी संस्था से संबद्ध या अनुमोदित नहीं है। परिणाम निश्चयात्मक मार्गदर्शन हैं, आधिकारिक पात्रता निर्णय नहीं।",
  "group.strong_match.label": "मजबूत मिलान",
  "group.strong_match.note": "दी गई जानकारी के आधार पर सबसे पहले देखने लायक।",
  "group.needs_verification.label": "सत्यापन आवश्यक",
  "group.needs_verification.note": "संभावनाजनक, लेकिन कुछ विवरण जांचने की ज़रूरत है।",
  "group.prepare_for_later.label": "बाद के लिए तैयारी करें",
  "group.prepare_for_later.note": "जानकारी इकट्ठा करते समय पथ पर रखने योग्य।",
  "group.not_currently_a_match.label": "अभी मेल नहीं खाता",
  "group.not_currently_a_match.note": "जब कारण समझने में मदद करे, तभी दिखाया जाता है।",
  "status.strong_match": "संभावित मिलान",
  "status.needs_verification": "सत्यापन आवश्यक",
  "status.not_currently_a_match": "अभी मेल नहीं खाता",
  "status.insufficient_information": "जानकारी अपर्याप्त है",
  "opportunity.whyThisMatches": "यह आपके पथ पर क्यों है",
  "opportunity.needsAttention": "ध्यान देने योग्य",
  "detail.notFoundEyebrow": "नहीं मिला",
  "detail.notFoundTitle": "हमें वह अवसर नहीं मिला।",
  "detail.opportunityDetailLabel": "अवसर का विवरण",
  "detail.whatThisOffersTitle": "यह सहायता क्या प्रदान करती है",
  "detail.whatThisOffersEyebrow": "अवलोकन",
  "detail.leadText":
    "दी गई जानकारी के आधार पर, जहां निश्चयात्मक नियम पूरे होते हैं वहां आप सूचीबद्ध मानदंडों को पूरा करते दिख रहे हैं। यह आधिकारिक पात्रता निर्णय नहीं है।",
  "detail.whyYouMatch": "आप क्यों मेल खाते हैं",
  "detail.deterministicRulesEyebrow": "निश्चयात्मक नियम",
  "detail.noRulesConfirmed": "मौजूदा प्रोफ़ाइल से कोई मिलान मानदंड पुष्ट नहीं हुआ है।",
  "detail.whatNeedsAttention": "किस पर ध्यान देना है",
  "detail.checkBeforePreparingEyebrow": "तैयारी से पहले जांचें",
  "detail.noBlockers": "मौजूदा निश्चयात्मक परिणाम में कोई रुकावट नहीं दिख रही।",
  "detail.missingPrefix": "अनुपलब्ध:",
  "detail.yourNextStep": "आपका अगला कदम",
  "detail.actionEyebrow": "कार्रवाई",
  "detail.nextStepGuidance":
    "इसे केवल तैयारी मार्गदर्शन के रूप में उपयोग करें। मॉक सबमिशन और स्थिति ट्रैकिंग सिम्युलेटेड प्रोटोटाइप सुविधाएं हैं।",
  "detail.requirementsTitle": "आवश्यकताएं",
  "detail.mockChecklistEyebrow": "चेकलिस्ट",
  "detail.required": "अनिवार्य",
  "detail.optional": "वैकल्पिक",
  "detail.checklistItemSuffix": "चेकलिस्ट आइटम",
  "detail.applicationPathTitle": "आवेदन पथ",
  "detail.mockFunctionalityEyebrow": "मॉक सुविधा",
  "detail.applicationStep.prepare": "तैयारी",
  "detail.applicationStep.review": "समीक्षा",
  "detail.applicationStep.mockSubmit": "मॉक सबमिट",
  "detail.applicationStep.simulatedStatus": "सिम्युलेटेड स्थिति",
  "detail.preparationWorkspace": "तैयारी कार्यक्षेत्र",
  "detail.simulatedFlow": "सिम्युलेटेड प्रोटोटाइप प्रवाह",
  "detail.footerPrivacyNote":
    "केवल डेमो डेटा। कोई वास्तविक सरकारी प्रणाली संपर्क नहीं की जाती, कोई असली दस्तावेज़ अपलोड नहीं होता, और कोई आधिकारिक सबमिशन नहीं होता।"
};

const dictionaries: Record<InterfaceLanguage, Record<TranslationKey, string>> = { en, hi };

export function resolveLanguage(language?: InterfaceLanguage): InterfaceLanguage {
  return language && dictionaries[language] ? language : "en";
}

export function t(
  language: InterfaceLanguage | undefined,
  key: TranslationKey,
  vars?: Record<string, string | number>
): string {
  const dictionary = dictionaries[resolveLanguage(language)];
  let text = dictionary[key] ?? en[key] ?? key;

  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      text = text.replace(`{${name}}`, String(value));
    }
  }

  return text;
}

export function statusLabel(language: InterfaceLanguage | undefined, status: MatchStatus): string {
  return t(language, `status.${status}` as TranslationKey);
}
