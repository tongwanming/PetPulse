export type MindMapNode = {
  id: string;
  title: string;
  summary: string;
  source?: string;
  children?: MindMapNode[];
};

export type PetChatAnalyticsEvent = {
  id: string;
  module: string;
  trigger: string;
  location: string;
  params: string;
  target: "Thinking/Firebase" | "Adjust" | "Thinking/Firebase + Adjust";
};

export type PetChatRemoteParameter = {
  key: string;
  module: string;
  defaultValue: string;
  feature: string;
  triggerLocation: string;
  parseLocation: string;
};

export const petChatSourceRoot = "/Users/xiaomao822/Desktop/git/petchat/PetChat";

export const petChatStats = [
  {
    "label": "功能分支",
    "value": "11"
  },
  {
    "label": "SDK/能力集成",
    "value": "45"
  },
  {
    "label": "埋点事件",
    "value": "252"
  },
  {
    "label": "下发参数",
    "value": "45"
  }
];

export const petChatFeatureMindMap: MindMapNode = {
  "id": "features",
  "title": "PetChat 功能总览",
  "summary": "由同步脚本扫描 PetChat/Module 下的业务目录、源码文件和主要类名生成。",
  "source": "PetChat/Module",
  "children": [
    {
      "id": "guide",
      "title": "Onboarding 引导",
      "summary": "Onboarding、宠物类型选择和新用户引导链路。",
      "source": "PetChat/Module/Guide/PCGuideVC.swift",
      "children": [
        {
          "id": "guide-pcguideduolayout",
          "title": "PCGuideDuoLayout",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/Guide/PCGuideVC.swift"
        },
        {
          "id": "guide-pcguidevc",
          "title": "PCGuideVC",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/Guide/PCGuideVC.swift"
        },
        {
          "id": "guide-page",
          "title": "Page",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/Guide/PCGuideVC.swift"
        },
        {
          "id": "guide-config",
          "title": "Config",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/Guide/PCGuideVC.swift"
        },
        {
          "id": "guide-movesource",
          "title": "MoveSource",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/Guide/PCGuideVC.swift"
        },
        {
          "id": "guide-pcguidepagecell",
          "title": "PCGuidePageCell",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/Guide/PCGuideVC.swift"
        }
      ]
    },
    {
      "id": "launch",
      "title": "启动、合规与新手引导",
      "summary": "启动、网络权限、协议、归因、登录和远端配置放行流程。",
      "source": "PetChat/Module/Launch/PCAgreementVC.swift",
      "children": [
        {
          "id": "launch-pcagreementvc",
          "title": "PCAgreementVC",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/Launch/PCAgreementVC.swift"
        },
        {
          "id": "launch-layout",
          "title": "Layout",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/Launch/PCAgreementVC.swift"
        },
        {
          "id": "launch-pclaunchvc",
          "title": "PCLaunchVC",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/Launch/PCLaunchVC.swift"
        },
        {
          "id": "launch-pcuserinfo",
          "title": "PCUserInfo",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/Launch/PCLaunchVC.swift"
        },
        {
          "id": "launch-userres",
          "title": "UserRes",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/Launch/PCLaunchVC.swift"
        },
        {
          "id": "launch-userrespdatagender",
          "title": "UserRespDataGender",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/Launch/PCUserInfo.swift"
        }
      ]
    },
    {
      "id": "maintab",
      "title": "主导航五 Tab",
      "summary": "底部 Tab、入口分发和主页面展示。",
      "source": "PetChat/Module/MainTab/PCTabBarController.swift",
      "children": [
        {
          "id": "maintab-pctabbarcontroller",
          "title": "PCTabBarController",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/MainTab/PCTabBarController.swift"
        },
        {
          "id": "maintab-pcmainpageshowonce",
          "title": "PCMainPageShowOnce",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/MainTab/PCTabBarController.swift"
        },
        {
          "id": "maintab-pcduosystemtabpage",
          "title": "PCDuoSystemTabPage",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/MainTab/PCTabBarController.swift"
        },
        {
          "id": "maintab-pcv120translationguidestate",
          "title": "PCV120TranslationGuideState",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/MainTab/PCTabBarController.swift"
        },
        {
          "id": "maintab-pcv120guidedisplaystore",
          "title": "PCV120GuideDisplayStore",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/MainTab/PCTabBarController.swift"
        },
        {
          "id": "maintab-pcv120guidedestination",
          "title": "PCV120GuideDestination",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/MainTab/PCTabBarController.swift"
        }
      ]
    },
    {
      "id": "petcare",
      "title": "PetCare",
      "summary": "扫描到 14 个源码文件，包含 8 个主要类型。",
      "source": "PetChat/Module/PetCare/VC/PCPetCareArticleDetailVC.swift",
      "children": [
        {
          "id": "petcare-manager",
          "title": "Manager",
          "summary": "扫描到 0 个源码文件。",
          "source": "PetChat/Module/PetCare/Manager"
        },
        {
          "id": "petcare-service",
          "title": "Service",
          "summary": "扫描到 0 个源码文件。",
          "source": "PetChat/Module/PetCare/Service"
        },
        {
          "id": "petcare-pcpetcarecontentmanager",
          "title": "PCPetCareContentManager",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetCare/Manager/PCPetCareContentManager.swift"
        },
        {
          "id": "petcare-keys",
          "title": "Keys",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetCare/Manager/PCPetCareContentManager.swift"
        },
        {
          "id": "petcare-pcpetcarepettype",
          "title": "PCPetCarePetType",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetCare/Manager/PCPetCareContentManager.swift"
        },
        {
          "id": "petcare-pcpetcarecategory",
          "title": "PCPetCareCategory",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetCare/Manager/PCPetCareContentManager.swift"
        }
      ]
    },
    {
      "id": "pethub",
      "title": "Pet Hub 宠物中心",
      "summary": "宠物档案、历史、我的创作、协议与反馈入口。",
      "source": "PetChat/Module/PetHub/PCPetHubAddPetVC.swift",
      "children": [
        {
          "id": "pethub-minefiledeletemodel",
          "title": "MineFileDeleteModel",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetHub/Model/PCPetHubModel.swift"
        },
        {
          "id": "pethub-minefilemodel",
          "title": "MineFileModel",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetHub/Model/PCPetHubModel.swift"
        },
        {
          "id": "pethub-pcpetmodel",
          "title": "PCPetModel",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetHub/Model/PCPetHubModel.swift"
        },
        {
          "id": "pethub-pcpethubaddpetvc",
          "title": "PCPetHubAddPetVC",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetHub/PCPetHubAddPetVC.swift"
        },
        {
          "id": "pethub-pcpethubinfovc",
          "title": "PCPetHubInfoVC",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetHub/PCPetHubInfoVC.swift"
        },
        {
          "id": "pethub-infostackitemview",
          "title": "InfoStackItemView",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetHub/PCPetHubInfoVC.swift"
        }
      ]
    },
    {
      "id": "petmagic",
      "title": "Pet Magic 详情创作",
      "summary": "AI 模板详情、照片选择、制作任务和结果页。",
      "source": "PetChat/Module/PetMagic/PCPetMagicDetailVC.swift",
      "children": [
        {
          "id": "petmagic-manager",
          "title": "Manager",
          "summary": "扫描到 0 个源码文件。",
          "source": "PetChat/Module/PetMagic/Manager"
        },
        {
          "id": "petmagic-pcpetmagicdownloadcompletionpresenter",
          "title": "PCPetMagicDownloadCompletionPresenter",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetMagic/Manager/PCPetMagicDownloadCompletionPresenter.swift"
        },
        {
          "id": "petmagic-pcpetmagicdownloadmanager",
          "title": "PCPetMagicDownloadManager",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetMagic/Manager/PCPetMagicDownloadCompletionPresenter.swift"
        },
        {
          "id": "petmagic-mediatype",
          "title": "MediaType",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetMagic/Manager/PCPetMagicDownloadManager.swift"
        },
        {
          "id": "petmagic-state",
          "title": "State",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetMagic/Manager/PCPetMagicDownloadCompletionPresenter.swift"
        },
        {
          "id": "petmagic-snapshot",
          "title": "Snapshot",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetMagic/Manager/PCPetMagicDownloadCompletionPresenter.swift"
        }
      ]
    },
    {
      "id": "petmagicnew",
      "title": "Pet Magic 模板首页",
      "summary": "AI 模板首页、Banner、分类分页和模板列表。",
      "source": "PetChat/Module/PetMagicNew/vc/PCPetMagicNewListVC.swift",
      "children": [
        {
          "id": "petmagicnew-vc",
          "title": "vc",
          "summary": "扫描到 0 个源码文件。",
          "source": "PetChat/Module/PetMagicNew/vc"
        },
        {
          "id": "petmagicnew-view",
          "title": "view",
          "summary": "扫描到 0 个源码文件。",
          "source": "PetChat/Module/PetMagicNew/view"
        },
        {
          "id": "petmagicnew-vm",
          "title": "vm",
          "summary": "扫描到 0 个源码文件。",
          "source": "PetChat/Module/PetMagicNew/vm"
        },
        {
          "id": "petmagicnew-pcpetmagicnewlistvc",
          "title": "PCPetMagicNewListVC",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetMagicNew/vc/PCPetMagicNewListVC.swift"
        },
        {
          "id": "petmagicnew-operationcategory",
          "title": "OperationCategory",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetMagicNew/vc/PCPetMagicNewListVC.swift"
        },
        {
          "id": "petmagicnew-listkind",
          "title": "ListKind",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetMagicNew/vc/PCPetMagicNewListVC.swift"
        }
      ]
    },
    {
      "id": "petsounds",
      "title": "Pet Sounds 声音库",
      "summary": "训练口令、召唤声、情绪声音播放和免费次数控制。",
      "source": "PetChat/Module/PetSounds/PCPetSoundsPlayTimeGameVC.swift",
      "children": [
        {
          "id": "petsounds-manager",
          "title": "Manager",
          "summary": "扫描到 0 个源码文件。",
          "source": "PetChat/Module/PetSounds/Manager"
        },
        {
          "id": "petsounds-pcpetgameaccessstatus",
          "title": "PCPetGameAccessStatus",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetSounds/Manager/PCPetGameAccessManager.swift"
        },
        {
          "id": "petsounds-pcpetgameaccessmanager",
          "title": "PCPetGameAccessManager",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetSounds/Manager/PCPetGameAccessManager.swift"
        },
        {
          "id": "petsounds-pcpetgameanalytics",
          "title": "PCPetGameAnalytics",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetSounds/Manager/PCPetGameAccessManager.swift"
        },
        {
          "id": "petsounds-pcpetsoundsfreeplaymanager",
          "title": "PCPetSoundsFreePlayManager",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetSounds/Manager/PCPetSoundsFreePlayManager.swift"
        },
        {
          "id": "petsounds-pcplaytimecreditstore",
          "title": "PCPlayTimeCreditStore",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetSounds/Manager/PCPlayTimeCreditStore.swift"
        }
      ]
    },
    {
      "id": "pettalk",
      "title": "Pet Talk 跨物种翻译",
      "summary": "跨物种录音、音频翻译、结果页和录音引导。",
      "source": "PetChat/Module/PetTalk/PCPetTalkAnalyzingPetResultVC.swift",
      "children": [
        {
          "id": "pettalk-manager",
          "title": "Manager",
          "summary": "扫描到 0 个源码文件。",
          "source": "PetChat/Module/PetTalk/Manager"
        },
        {
          "id": "pettalk-service",
          "title": "Service",
          "summary": "扫描到 0 个源码文件。",
          "source": "PetChat/Module/PetTalk/Service"
        },
        {
          "id": "pettalk-pcpettalkanalytics",
          "title": "PCPetTalkAnalytics",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetTalk/Manager/PCPetTalkAnalytics.swift"
        },
        {
          "id": "pettalk-analysisfailure",
          "title": "AnalysisFailure",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetTalk/Manager/PCPetTalkAnalytics.swift"
        },
        {
          "id": "pettalk-pagename",
          "title": "PageName",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetTalk/Manager/PCPetTalkAnalytics.swift"
        },
        {
          "id": "pettalk-favoriteaction",
          "title": "FavoriteAction",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetTalk/Manager/PCPetTalkAnalytics.swift"
        }
      ]
    },
    {
      "id": "petthoughts",
      "title": "Pet Thoughts 宠物想法",
      "summary": "图片/视频上传、宠物想法分析、聊天化结果和历史。",
      "source": "PetChat/Module/PetThoughts/PCPetThoughtsMoodHistoryVC.swift",
      "children": [
        {
          "id": "petthoughts-manager",
          "title": "Manager",
          "summary": "扫描到 0 个源码文件。",
          "source": "PetChat/Module/PetThoughts/Manager"
        },
        {
          "id": "petthoughts-service",
          "title": "Service",
          "summary": "扫描到 0 个源码文件。",
          "source": "PetChat/Module/PetThoughts/Service"
        },
        {
          "id": "petthoughts-pcpetthoughtsconversationstore",
          "title": "PCPetThoughtsConversationStore",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetThoughts/Manager/PCPetThoughtsConversationStore.swift"
        },
        {
          "id": "petthoughts-pcpetthoughtspersistedconversation",
          "title": "PCPetThoughtsPersistedConversation",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetThoughts/Manager/PCPetThoughtsConversationStore.swift"
        },
        {
          "id": "petthoughts-pcpetthoughtspersistedmessage",
          "title": "PCPetThoughtsPersistedMessage",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetThoughts/Manager/PCPetThoughtsConversationStore.swift"
        },
        {
          "id": "petthoughts-sender",
          "title": "Sender",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/PetThoughts/Manager/PCPetThoughtsConversationStore.swift"
        }
      ]
    },
    {
      "id": "vip",
      "title": "订阅、会员与支付",
      "summary": "订阅页、购买恢复、会员权益和 paywall 分流。",
      "source": "PetChat/Module/VIP/PCVIPDiscountOfferPageVC.swift",
      "children": [
        {
          "id": "vip-pcusagebalanceview",
          "title": "PCUsageBalanceView",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/VIP/PCUsageBalanceView.swift"
        },
        {
          "id": "vip-placement",
          "title": "Placement",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/VIP/PCUsageBalanceView.swift"
        },
        {
          "id": "vip-pcusagepackconfiguration",
          "title": "PCUsagePackConfiguration",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/VIP/PCUsagePackConfiguration.swift"
        },
        {
          "id": "vip-feature",
          "title": "Feature",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/VIP/PCUsagePackConfiguration.swift"
        },
        {
          "id": "vip-usageproduct",
          "title": "UsageProduct",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/VIP/PCUsagePackConfiguration.swift"
        },
        {
          "id": "vip-codingkeys",
          "title": "CodingKeys",
          "summary": "源码扫描识别出的核心类型。",
          "source": "PetChat/Module/VIP/PCUsagePackConfiguration.swift"
        }
      ]
    }
  ]
};

export const petChatSdkMindMap: MindMapNode = {
  "id": "sdk",
  "title": "三方 SDK 与触发点",
  "summary": "由 Podfile 和源码 import/调用点扫描生成。",
  "source": "Podfile, PetChat/Common, PetChat/Module",
  "children": [
    {
      "id": "-",
      "title": "基础库",
      "summary": "扫描到 11 个 Pod：RxSwift、RxCocoa、VVCatUI、SSZipArchive、Google-Mobile-Ads-SDK、GoogleUserMessagingPlatform、GoogleMobileAdsMediationMintegral、GoogleMobileAdsMediationPangle、FBSDKCoreKit、LookinServer、LookDebugBridge。",
      "source": "Podfile",
      "children": [
        {
          "id": "rxswift",
          "title": "RxSwift ~> 6.6",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Base/PCBaseViewVC.swift"
        },
        {
          "id": "rxcocoa",
          "title": "RxCocoa ~> 6.6",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Base/PCBaseViewVC.swift"
        },
        {
          "id": "vvcatui",
          "title": "VVCatUI ~> 0.1.0",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Module/PetSounds/PCPetSoundsVC.swift"
        },
        {
          "id": "ssziparchive",
          "title": "SSZipArchive ~> 2.4.3",
          "summary": "由 Podfile 声明集成。",
          "source": "Podfile:37"
        },
        {
          "id": "google-mobile-ads-sdk",
          "title": "Google-Mobile-Ads-SDK ~> 12.14",
          "summary": "由 Podfile 声明集成。",
          "source": "Podfile:45"
        },
        {
          "id": "googleusermessagingplatform",
          "title": "GoogleUserMessagingPlatform",
          "summary": "由 Podfile 声明集成。",
          "source": "Podfile:46"
        },
        {
          "id": "googlemobileadsmediationmintegral",
          "title": "GoogleMobileAdsMediationMintegral",
          "summary": "由 Podfile 声明集成。",
          "source": "Podfile:48"
        },
        {
          "id": "googlemobileadsmediationpangle",
          "title": "GoogleMobileAdsMediationPangle",
          "summary": "由 Podfile 声明集成。",
          "source": "Podfile:49"
        },
        {
          "id": "fbsdkcorekit",
          "title": "FBSDKCoreKit",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/AppDelegate.swift"
        },
        {
          "id": "lookinserver",
          "title": "LookinServer",
          "summary": "由 Podfile 声明集成。",
          "source": "Podfile:60"
        },
        {
          "id": "lookdebugbridge",
          "title": "LookDebugBridge",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/AppDelegate.swift"
        }
      ]
    },
    {
      "id": "-",
      "title": "媒体与图片",
      "summary": "扫描到 7 个 Pod：Kingfisher、SDWebImage、SDWebImageWebPCoder、lottie-ios、FLAnimatedImage、JXPhotoBrowser、BDAlphaPlayer。",
      "source": "Podfile",
      "children": [
        {
          "id": "kingfisher",
          "title": "Kingfisher ~> 7.0",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Common/Extends/PCKingfisher+Ex.swift"
        },
        {
          "id": "sdwebimage",
          "title": "SDWebImage ~> 5.0",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Base/View/PCStoreProductCells.swift"
        },
        {
          "id": "sdwebimagewebpcoder",
          "title": "SDWebImageWebPCoder ~> 0.14.6",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/AppDelegate.swift"
        },
        {
          "id": "lottie-ios",
          "title": "lottie-ios",
          "summary": "由 Podfile 声明集成。",
          "source": "Podfile:21"
        },
        {
          "id": "flanimatedimage",
          "title": "FLAnimatedImage",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Common/Extends/PCUIImage+Ext.swift"
        },
        {
          "id": "jxphotobrowser",
          "title": "JXPhotoBrowser",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Common/Managers/PCPhotoPickManager/PCAlbumVCViewController.swift"
        },
        {
          "id": "bdalphaplayer",
          "title": "BDAlphaPlayer",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Module/PetTalk/PCPetTalkAnalyzingResultVC.swift"
        }
      ]
    },
    {
      "id": "ui-",
      "title": "UI 与交互",
      "summary": "扫描到 8 个 Pod：SnapKit、Toast-Swift、SPButton、MJRefresh、DZNEmptyDataSet、FSPagerView、JXSegmentedView、JXPagingView。",
      "source": "Podfile",
      "children": [
        {
          "id": "snapkit",
          "title": "SnapKit ~> 5.7.1",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/AppDelegate.swift"
        },
        {
          "id": "toast-swift",
          "title": "Toast-Swift",
          "summary": "由 Podfile 声明集成。",
          "source": "Podfile:18"
        },
        {
          "id": "spbutton",
          "title": "SPButton",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Module/PetHub/View/PCPetHubView.swift"
        },
        {
          "id": "mjrefresh",
          "title": "MJRefresh",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Base/PCBaseViewVC.swift"
        },
        {
          "id": "dznemptydataset",
          "title": "DZNEmptyDataSet",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Common/Managers/PCPhotoPickManager/PCAlbumVCViewController.swift"
        },
        {
          "id": "fspagerview",
          "title": "FSPagerView",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Module/PetMagicNew/view/PCPetMagicNewBannerHeaderView.swift"
        },
        {
          "id": "jxsegmentedview",
          "title": "JXSegmentedView",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Module/PetMagicNew/PCPetMagicNewJXBridge.swift"
        },
        {
          "id": "jxpagingview",
          "title": "JXPagingView",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Module/PetMagicNew/PCPetMagicNewJXBridge.swift"
        }
      ]
    },
    {
      "id": "-",
      "title": "网络与数据",
      "summary": "扫描到 3 个 Pod：HandyJSON、Alamofire、Protobuf。",
      "source": "Podfile",
      "children": [
        {
          "id": "handyjson",
          "title": "HandyJSON ~> 5.0.2",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Common/Managers/DBManager/PCDBManager.swift"
        },
        {
          "id": "alamofire",
          "title": "Alamofire ~> 5.9",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Common/Managers/NetManager/PCNetworkListener.swift"
        },
        {
          "id": "protobuf",
          "title": "Protobuf",
          "summary": "由 Podfile 声明集成。",
          "source": "Podfile:54"
        }
      ]
    },
    {
      "id": "-",
      "title": "本地存储",
      "summary": "扫描到 2 个 Pod：FMDB、LKDBHelper。",
      "source": "Podfile",
      "children": [
        {
          "id": "fmdb",
          "title": "FMDB",
          "summary": "由 Podfile 声明集成。",
          "source": "Podfile:33"
        },
        {
          "id": "lkdbhelper",
          "title": "LKDBHelper",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Common/Managers/DBManager/PCDBManager.swift"
        }
      ]
    },
    {
      "id": "-",
      "title": "埋点、远端配置与归因",
      "summary": "扫描到 14 个 Pod：CocoaLumberjack/Swift、ThinkingSDK、UMCommon、UMDevice、UMAPM、UMABTest、GoogleMobileAdsMediationFacebook、Adjust、Adjust/AdjustGoogleOdm、BDASignalSDK、TikTokBusinessSDK、Firebase/RemoteConfig、Firebase/Analytics、Firebase/Core。",
      "source": "Podfile",
      "children": [
        {
          "id": "cocoalumberjack-swift",
          "title": "CocoaLumberjack/Swift ~> 3.7.4",
          "summary": "由 Podfile 声明集成。",
          "source": "Podfile:36"
        },
        {
          "id": "thinkingsdk",
          "title": "ThinkingSDK ~> 3.3.3",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Common/Managers/AdjustManager/AdjustManager.swift"
        },
        {
          "id": "umcommon",
          "title": "UMCommon",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Common/Managers/UMManager/PCUMManager.swift"
        },
        {
          "id": "umdevice",
          "title": "UMDevice",
          "summary": "由 Podfile 声明集成。",
          "source": "Podfile:41"
        },
        {
          "id": "umapm",
          "title": "UMAPM",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Common/Managers/UMManager/PCUMAPMBridge.h"
        },
        {
          "id": "umabtest",
          "title": "UMABTest",
          "summary": "由 Podfile 声明集成。",
          "source": "Podfile:43"
        },
        {
          "id": "googlemobileadsmediationfacebook",
          "title": "GoogleMobileAdsMediationFacebook",
          "summary": "由 Podfile 声明集成。",
          "source": "Podfile:47"
        },
        {
          "id": "adjust",
          "title": "Adjust 5.5.0",
          "summary": "由 Podfile 声明集成。",
          "source": "Podfile:50"
        },
        {
          "id": "adjust-adjustgoogleodm",
          "title": "Adjust/AdjustGoogleOdm",
          "summary": "由 Podfile 声明集成。",
          "source": "Podfile:51"
        },
        {
          "id": "bdasignalsdk",
          "title": "BDASignalSDK 1.0.5",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Common/Managers/OceanEngineManager/PCOceanEngineManager.swift"
        },
        {
          "id": "tiktokbusinesssdk",
          "title": "TikTokBusinessSDK",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Common/Managers/TikTokBusinessManager/PCTikTokBusinessManager.swift"
        },
        {
          "id": "firebase-remoteconfig",
          "title": "Firebase/RemoteConfig",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Common/Managers/EventManager/EventManager.swift"
        },
        {
          "id": "firebase-analytics",
          "title": "Firebase/Analytics",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Common/Managers/EventManager/EventManager.swift"
        },
        {
          "id": "firebase-core",
          "title": "Firebase/Core",
          "summary": "在业务源码中检测到 import 或调用入口。",
          "source": "PetChat/Common/Managers/EventManager/EventManager.swift"
        }
      ]
    }
  ]
};

export const petChatRemoteParameters: PetChatRemoteParameter[] = [
  {
    "key": "OS_ads_page",
    "module": "公共能力",
    "defaultValue": "见解析代码",
    "feature": "开屏广告的开关、等待时间和曝光间隔共用一个 JSON 参数。",
    "triggerLocation": "PetChat/Common/Managers/AppOpenAds/PCAppOpenAdPolicy.swift:12",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCRemoteConfigKeys.swift:14"
  },
  {
    "key": "ads_id",
    "module": "公共能力",
    "defaultValue": "见解析代码",
    "feature": "远端配置 ads_id，由 PCRemoteConfigKeys.adIDs 声明。",
    "triggerLocation": "PetChat/Common/Managers/AppOpenAds/PCAppOpenAdPolicy.swift:21",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCRemoteConfigKeys.swift:15"
  },
  {
    "key": "facebook_id",
    "module": "远端配置",
    "defaultValue": "见解析代码",
    "feature": "仅由在线参数提供的 Facebook 初始化信息。",
    "triggerLocation": "PetChat/Common/Managers/PCFacebookSDK.swift:48, PetChat/Common/Managers/RemoteConfig/PCRemoteConfigCenter.swift:89",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCRemoteConfigKeys.swift:18"
  },
  {
    "key": "Petchat_Activity_Config",
    "module": "公共能力",
    "defaultValue": "见解析代码",
    "feature": "实时活动与本地通知各自使用独立的在线策略。",
    "triggerLocation": "PetChat/Common/Managers/Engagement/PCEngagementCenter.swift:148",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCRemoteConfigKeys.swift:21"
  },
  {
    "key": "Petchat_Notice_Config",
    "module": "公共能力",
    "defaultValue": "见解析代码",
    "feature": "远端配置 Petchat_Notice_Config，由 PCRemoteConfigKeys.noticeConfig 声明。",
    "triggerLocation": "PetChat/Common/Managers/Engagement/PCEngagementCenter.swift:289",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCRemoteConfigKeys.swift:22"
  },
  {
    "key": "Demo_Key",
    "module": "公共能力",
    "defaultValue": "false / defaultPetTalkTrialConfig.freeTrialCount",
    "feature": "Demo Key：用于验证“参数下发 + 解析层”链路是否打通。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:943"
  },
  {
    "key": "pet_magic_free_trial_count",
    "module": "公共能力",
    "defaultValue": "1",
    "feature": "Pet Magic：免费试用次数（默认 1）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1108, PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1130"
  },
  {
    "key": "pet_talk_free_trial_count",
    "module": "公共能力",
    "defaultValue": "false / defaultPetTalkTrialConfig.freeTrialCount",
    "feature": "Pet Talk：免费试用配置。  兼容两种下发方式： 1）旧版直接下发整数字符串； 2）1.0.9 起下发 JSON（内含 `free_trial_count` / `emotion_free_trial_count`）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:954"
  },
  {
    "key": "pet_talk_attract_voice_config",
    "module": "公共能力",
    "defaultValue": "fallbackEmotion / defaultPetTalkTrialConfig.freeTrialCount",
    "feature": "Pet Talk：实时视频吸引声资源配置。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1003"
  },
  {
    "key": "attract_voice_free_count",
    "module": "公共能力",
    "defaultValue": "2",
    "feature": "Pet Talk：实时视频吸引声永久累计免费次数（默认 2）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1026"
  },
  {
    "key": "emotion_free_trial_count",
    "module": "公共能力",
    "defaultValue": "false / defaultPetTalkTrialConfig.freeTrialCount",
    "feature": "Pet Talk：情绪翻译免费次数（兼容独立 key 的兜底读取）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:965, PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:984"
  },
  {
    "key": "pet_talk_guide_config",
    "module": "公共能力",
    "defaultValue": "0",
    "feature": "Pet Talk：首页引导开关（默认 0）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1032"
  },
  {
    "key": "local_audio_detection_enabled",
    "module": "公共能力",
    "defaultValue": "false",
    "feature": "Pet Talk：客户端本地音频静音检测开关（默认 false）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1038"
  },
  {
    "key": "pettalk_memories_enable",
    "module": "公共能力",
    "defaultValue": "true",
    "feature": "Pet Talk：回忆模块展示开关（默认 true）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1044"
  },
  {
    "key": "translation_result_page_version",
    "module": "公共能力",
    "defaultValue": "2 / true",
    "feature": "Pet Talk：翻译结果页 A/B 版本，只接受 `old` / `new`。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1051"
  },
  {
    "key": "talk_feedback_auto_config",
    "module": "公共能力",
    "defaultValue": "true / false",
    "feature": "Pet Talk：翻译结果反馈弹窗自动展示开关与频率。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1061, PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1066"
  },
  {
    "key": "pet_magic_subscribe_mode",
    "module": "公共能力",
    "defaultValue": "0",
    "feature": "Pet Magic：订阅模式（默认 0，可直接下发 0/1，也可下发 1.0.9 打包 JSON）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1095, PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1101"
  },
  {
    "key": "high_quality",
    "module": "公共能力",
    "defaultValue": "defaultPetMagicConfig.subscribeMode / defaultPetMagicConfig.freeTrialCount",
    "feature": "Pet Magic：高清保存次数/开关（1.0.9 业务配置）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1115, PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1137"
  },
  {
    "key": "pet_sounds_free_trial_count",
    "module": "公共能力",
    "defaultValue": "5",
    "feature": "Pet Sounds：免费试用次数（默认 5）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1146"
  },
  {
    "key": "pet_sounds_subscribe_mode",
    "module": "公共能力",
    "defaultValue": "0",
    "feature": "Pet Sounds：订阅模式（默认 0）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1152"
  },
  {
    "key": "Pet_sounds_rating_guide",
    "module": "公共能力",
    "defaultValue": "4",
    "feature": "Pet Sounds：播放完成第几次后触发评分引导（默认 4）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1158"
  },
  {
    "key": "pet_game_free_game_list",
    "module": "公共能力",
    "defaultValue": "defaultPetMagicConfig.highQualityCount / 5",
    "feature": "Pet Game：免费用户可进入的游戏 ID 列表。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1164"
  },
  {
    "key": "pet_game_free_play_times_per_day",
    "module": "公共能力",
    "defaultValue": "5 / 0",
    "feature": "Pet Game：免费用户每日可正式开始游戏的次数。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1169"
  },
  {
    "key": "rating_prompt_type",
    "module": "公共能力",
    "defaultValue": "defaultPetGameConfig.freeGameList / defaultPetGameConfig.freePlayTimesPerDay",
    "feature": "评分引导样式：`system` 为系统评分弹窗，`custom` 为自定义评分弹窗。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1195"
  },
  {
    "key": "petthought_free_trial_count",
    "module": "公共能力",
    "defaultValue": "3",
    "feature": "Pet Thoughts：免费试用次数（默认 3）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1207"
  },
  {
    "key": "pet_thought_free_trial_count",
    "module": "公共能力",
    "defaultValue": "defaultPetGameConfig.freePlayTimesPerDay / return \"system\"",
    "feature": "Pet Thoughts：免费试用次数旧版 key 兼容。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1208"
  },
  {
    "key": "petthought_default_free_style",
    "module": "公共能力",
    "defaultValue": "免费风格（默认",
    "feature": "Pet Thoughts：非订阅用户默认免费风格（默认 real_insight）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1216"
  },
  {
    "key": "petthought_share_qr_url",
    "module": "公共能力",
    "defaultValue": "return \"system\" / 3",
    "feature": "Pet Thoughts：分享图二维码落地页 URL（支持 `{style_name}` 占位符）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1224"
  },
  {
    "key": "ai_vet_free_trial_count",
    "module": "公共能力",
    "defaultValue": "1",
    "feature": "AI Health Assistant：免费试用次数（默认 1）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1247"
  },
  {
    "key": "subscribe_page_type",
    "module": "公共能力",
    "defaultValue": "0",
    "feature": "订阅页类型（默认 0）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1253"
  },
  {
    "key": "sub_offer_popup",
    "module": "公共能力",
    "defaultValue": "见解析代码",
    "feature": "首次进入订阅页的优惠弹窗配置（V1.1.7）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1630"
  },
  {
    "key": "Promote_Sub_Group",
    "module": "公共能力",
    "defaultValue": "见解析代码",
    "feature": "买量用户订阅分组配置（JSON 数组字符串）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1341"
  },
  {
    "key": "Organic_Sub_Group",
    "module": "公共能力",
    "defaultValue": "见解析代码",
    "feature": "自然用户订阅分组配置（JSON 数组字符串）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1349"
  },
  {
    "key": "Sub_PageD_Group",
    "module": "公共能力",
    "defaultValue": "见解析代码",
    "feature": "D 版订阅页展示配置（商品位数量、折算价格单位与节省率口径）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1356"
  },
  {
    "key": "Sub_PageAB_Display_Group",
    "module": "公共能力",
    "defaultValue": "见解析代码",
    "feature": "A/B 版订阅页价格展示配置（折算开关与周/月/年展示单位）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1374"
  },
  {
    "key": "Grouping",
    "module": "公共能力",
    "defaultValue": "1 / 0",
    "feature": "独立 Grouping 分组事件参数。  - Note: 运营配置 value（如 `A`）后，客户端需上报 `Grouping_A`。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1262"
  },
  {
    "key": "Grouping_X",
    "module": "公共能力",
    "defaultValue": "1 / 0",
    "feature": "Grouping 参数兼容命名。  - Note: 部分文档以 `Grouping_X` 描述该参数，这里兼容一次旧命名读取。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1268"
  },
  {
    "key": "Main_Page_Show",
    "module": "公共能力",
    "defaultValue": "见解析代码",
    "feature": "首页首次展示目标页配置。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1310"
  },
  {
    "key": "store_entry_config",
    "module": "公共能力",
    "defaultValue": "1 / 0",
    "feature": "商城入口配置（JSON 对象字符串）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1275"
  },
  {
    "key": "store_products_config",
    "module": "公共能力",
    "defaultValue": "0",
    "feature": "商城商品列表配置（JSON 对象字符串）。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1283"
  },
  {
    "key": "boarding_enabled",
    "module": "公共能力",
    "defaultValue": "true",
    "feature": "引导页总开关：首次启动是否展示 `PCGuideVC`。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1496"
  },
  {
    "key": "boarding_first",
    "module": "公共能力",
    "defaultValue": "true",
    "feature": "旧版引导页第 1 页是否展示。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1502"
  },
  {
    "key": "boarding_second",
    "module": "公共能力",
    "defaultValue": "true",
    "feature": "旧版引导页第 2 页是否展示。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1508"
  },
  {
    "key": "boarding_third",
    "module": "公共能力",
    "defaultValue": "true",
    "feature": "旧版引导页第 3 页是否展示。",
    "triggerLocation": "未扫描到业务触发点",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1514"
  },
  {
    "key": "boarding_page_show",
    "module": "启动",
    "defaultValue": "true",
    "feature": "1.0.9 新版引导页顺序配置（JSON 数组字符串）。",
    "triggerLocation": "PetChat/Module/Launch/PCLaunchVC.swift:494",
    "parseLocation": "PetChat/Common/Managers/RemoteConfig/PCAppRemoteConfig.swift:1520"
  }
];

export const petChatAnalyticsEvents: PetChatAnalyticsEvent[] = [
  {
    "id": "Onboard_Click",
    "module": "Onboarding",
    "trigger": "导页继续按钮点击埋点。 /// /// - Parameter index: 当前点击时所在页索引（0-based）。 private func reportOnboardClick(for index: Int) { guard let params = …",
    "location": "PetChat/Module/Guide/PCGuideVC.swift:477",
    "params": "pageName, number",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Onboard_Show",
    "module": "Onboarding",
    "trigger": "// 上报引导页子页展示埋点。 /// /// - Parameter index: 当前展示页索引（0-based）。 private func reportOnboardShow(for index: Int) { guard let params = …",
    "location": "PetChat/Module/Guide/PCGuideVC.swift:466",
    "params": "pageName, number",
    "target": "Thinking/Firebase"
  },
  {
    "id": "onboarding_next_click",
    "module": "Onboarding",
    "trigger": "dTapStartButton), for: .touchUpInside) } /// 点击“开始魔法时刻” @objc private func didTapStartButton() { guard let selectedType else { re…",
    "location": "PetChat/Module/Guide/PCSelectPetVC.swift:384",
    "params": "petType",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Add_Pets_Click",
    "module": "Pet Hub",
    "trigger": "ottom.equalToSuperview() } } required init?(coder: NSCoder) { fatalError(\"init(coder:) has not been implemented\") } @objc private…",
    "location": "PetChat/Module/PetHub/View/HubAddPetSection.swift:382",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Add_Pets_Success",
    "module": "Pet Hub",
    "trigger": "PCToastTool.show(PCLocal(str: \"common.success\"),duration: 1) { _ in PCDBManager.shared.getPetDataList { [weak self] records, _ in…",
    "location": "PetChat/Module/PetHub/PCPetHubAddPetVC.swift:236",
    "params": "Pet_Num",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Magic_Click_Create",
    "module": "Pet Magic",
    "trigger": "buttonTitle: PCLocal(str: \"alert.ok\") ) } } /// “开始创作”按钮事件，发起任务。 @objc private func handleMakeButtonTapped() { reportPetMagicLoad…",
    "location": "PetChat/Module/PetMagic/PCPetMagicDetailVC.swift:1030",
    "params": "resource_id, Resource_Name, Resource_Cover_URL, Resource_URL",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Magic_Click_Like",
    "module": "Pet Magic",
    "trigger": "mePlaybackAfterUserTemplateSwitch() } /// 上报 PetMagic 点赞/取消点赞事件。 /// /// - Parameter isLiked: 最新点赞状态。 func reportPetMagicLike(isL…",
    "location": "PetChat/Module/PetMagic/PCPetMagicDetailVC.swift:1086",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Magic_Click_Like_Cancel",
    "module": "Pet Magic",
    "trigger": "} /// 上报 PetMagic 点赞/取消点赞事件。 /// /// - Parameter isLiked: 最新点赞状态。 func reportPetMagicLike(isLiked: Bool) { PCReport.report(withEv…",
    "location": "PetChat/Module/PetMagic/PCPetMagicDetailVC.swift:1086",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Magic_Create_Click",
    "module": "Pet Magic",
    "trigger": "rce_Cover_URL\": dataModel.cover ?? \"\", \"Resource_URL\": dataModel.url ?? \"\", ] )) } func eventClickActive() { reportPetMagicLoadAg…",
    "location": "PetChat/Module/PetMagic/PCPetMagicDetailVC.swift:921",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Magic_Detail_Page_Show",
    "module": "Pet Magic",
    "trigger": "o, list: [TemItemInfo]) { let detailVC = PCPetMagicDetailVC() detailVC.dataModel = selected detailVC.dataArr = list detailVC.mode…",
    "location": "PetChat/Module/PetMagicNew/vc/PCPetMagicNewListVC.swift:1137",
    "params": "resource_id, Resource_Name, Resource_Cover_URL, Resource_URL",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Magic_Enter_Album_Page",
    "module": "Pet Magic",
    "trigger": "ak self, weak pickerVC] in self?.handlePhotoPickerTaskCreated(presenter: pickerVC) } self.present(pickerVC, animated: true) PCRep…",
    "location": "PetChat/Module/PetMagic/PCPetMagicDetailVC.swift:878, PetChat/Module/PetMagic/PCPetMagicDetailVC.swift:909",
    "params": "resource_id, Resource_Name, Resource_Cover_URL, Resource_URL",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Magic_Feedback_Click",
    "module": "Pet Magic",
    "trigger": "() )) startSharingContent(for: item) } /// 反馈按钮事件。 @objc private func handleFeedbackTapped() { guard let item = dataModel else { …",
    "location": "PetChat/Module/PetMagic/PCPetMagicDetailVC.swift:531",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Magic_Feedback_Click_Submit",
    "module": "Pet Magic",
    "trigger": "type: .other, key: PCAdjustEventID.petMagicFeedbackShow.rawValue, param: analyticsParams() )) } func reportSubmitClickEvent() { P…",
    "location": "PetChat/Module/PetMagic/PCPetMagicFeedbackVC.swift:643",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Magic_Feedback_Show",
    "module": "Pet Magic",
    "trigger": "ts.bottom = overlap + 24 self.view.layoutIfNeeded() } } } // MARK: - Analytics private extension PCPetMagicFeedbackVC { func repo…",
    "location": "PetChat/Module/PetMagic/PCPetMagicFeedbackVC.swift:635",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Magic_Share_Click",
    "module": "Pet Magic",
    "trigger": "wnloadState(resourceId: currentItem.id ?? \"\") } } /// 分享按钮事件。 @objc private func handleShareTapped() { guard let item = dataModel…",
    "location": "PetChat/Module/PetMagic/PCPetMagicDetailVC.swift:520",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "pet_audio_click",
    "module": "Pet Sounds",
    "trigger": "} return sections[indexPath.section].items[indexPath.item] } /// 上报语音包点击埋点。 /// /// - Parameter item: 当前点击的语音包。 private func repo…",
    "location": "PetChat/Module/PetSounds/PCPetSoundsVC.swift:998",
    "params": "audioType, petType, voicePersonality, audioName",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Game_Card_Click",
    "module": "Pet Sounds",
    "trigger": "return \"fish_chase\" } } } /// 宠物游戏 V1.1.4 埋点封装。 enum PCPetGameAnalytics { /// 上报游戏卡片点击事件。 static func reportCardClick(gameID: Str…",
    "location": "PetChat/Module/PetSounds/Manager/PCPetGameAccessManager.swift:78",
    "params": "gameID, lockStatus, freeTimesLeft",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Game_End",
    "module": "Pet Sounds",
    "trigger": "tGameStart.rawValue, param: [ PCAdjustEventParamKey.gameID.rawValue: gameID ])) } /// 上报游戏结束事件。 static func reportGameEnd(gameID:…",
    "location": "PetChat/Module/PetSounds/Manager/PCPetGameAccessManager.swift:94",
    "params": "gameID",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Game_Guide_Show",
    "module": "Pet Sounds",
    "trigger": "meGuide = guideView guideView.onStart = onStart containerView.addSubview(guideView) guideView.snp.makeConstraints { make in make.…",
    "location": "PetChat/Module/PetSounds/PCPetSoundsVC.swift:1356",
    "params": "gameID",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Game_Setting_Save",
    "module": "Pet Sounds",
    "trigger": "djustEventParamKey.score.rawValue: max(0, score) ])) } /// 上报游戏设置保存事件。 static func reportSettingSave(gameID: String, targetCount:…",
    "location": "PetChat/Module/PetSounds/Manager/PCPetGameAccessManager.swift:103",
    "params": "on, gameID, targetCount, speed, soundStatus",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Game_Start",
    "module": "Pet Sounds",
    "trigger": "PCAdjustEventParamKey.freeTimesLeft.rawValue: PCPetGameAccessManager.shared.analyticsFreeTimesLeft() ])) } /// 上报正式进入游戏事件。 static…",
    "location": "PetChat/Module/PetSounds/Manager/PCPetGameAccessManager.swift:87",
    "params": "gameID",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Games_Page_Show",
    "module": "Pet Sounds",
    "trigger": "/// 上报宠物游戏列表展示事件，避免布局刷新导致重复上报。 private func reportGamePageShowIfNeeded() { guard selectedTab == .game, shouldReportGamePageShow e…",
    "location": "PetChat/Module/PetSounds/PCPetSoundsVC.swift:981",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Sounds_Click",
    "module": "Pet Sounds",
    "trigger": "PCPetSoundsFreePlayManager.shared.consumeOnceAfterPlaySuccessIfNeeded() }) else { stopCurrentPlayback() return } let type = audio…",
    "location": "PetChat/Module/PetSounds/PCPetSoundsVC.swift:917",
    "params": "Type, name",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Analyzing_Sound_Fail",
    "module": "Pet Talk",
    "trigger": "Key.failReason.rawValue] = category.rawValue params[PCAdjustEventParamKey.time.rawValue] = elapsed if !domain.isEmpty { params[PC…",
    "location": "PetChat/Module/PetTalk/Manager/PCPetTalkAnalytics.swift:35",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Analyzing_Sound_Success",
    "module": "Pet Talk",
    "trigger": "= analysisElapsedSeconds() successParam[PCAdjustEventParamKey.pageVersion.rawValue] = resultPageVersion.rawValue successParam.mer…",
    "location": "PetChat/Module/PetTalk/PCVoiceRecordVC.swift:582",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Talk_Attract_Voice_Play",
    "module": "Pet Talk",
    "trigger": "djustEventID.petTalkVideoUploadResult.rawValue, param: param)) } /// 上报吸引声实际开始播放事件。 static func reportAttractVoicePlay(species: S…",
    "location": "PetChat/Module/PetTalk/Manager/PCPetTalkAnalytics.swift:217",
    "params": "species, voiceIDLower, quotaState, timesLower",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Talk_Cache_Recover_Show",
    "module": "Pet Talk",
    "trigger": "= nil) { var param: [String: Any] = [PCAdjustEventParamKey.cacheStatus.rawValue: cacheStatus] if let dialogAction { param[PCAdjus…",
    "location": "PetChat/Module/PetTalk/Manager/PCPetTalkAnalytics.swift:229",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Talk_History_Record_Click",
    "module": "Pet Talk",
    "trigger": "ite.rawValue: item.isFavorite ] if let sourceMediaType = item.sourceMediaType { param[PCAdjustEventParamKey.inputType.rawValue] =…",
    "location": "PetChat/Module/PetTalk/Manager/PCPetTalkAnalytics.swift:142",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Talk_History_Show",
    "module": "Pet Talk",
    "trigger": "PCReport.report(withEvent: Event(type: .other, key: PCAdjustEventID.petTalkHistoryRecordClick.rawValue, param: param)) } /// 上报历史…",
    "location": "PetChat/Module/PetTalk/Manager/PCPetTalkAnalytics.swift:147",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Talk_Memory_Click",
    "module": "Pet Talk",
    "trigger": ".report(withEvent: Event(type: .other, key: PCAdjustEventID.petTalkHistoryShow.rawValue, param: [:])) } /// 上报 Memories 卡片点击事件。 s…",
    "location": "PetChat/Module/PetTalk/Manager/PCPetTalkAnalytics.swift:152",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Talk_Memory_Refresh_Click",
    "module": "Pet Talk",
    "trigger": ".setMemoryExpanded(true, animated: true) } memoryView.onCollapse = { [weak self] in self?.setMemoryExpanded(false, animated: true…",
    "location": "PetChat/Module/PetTalk/PCPetTalkNewVC.swift:379",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Talk_Mode_Click",
    "module": "Pet Talk",
    "trigger": "case .catToHuman: return \"Cat_To_Human\" } } /// 上报 Pet Talk 人转宠物模式切换点击。 private func reportPetTalkModeClick(_ mode: HumanInputMod…",
    "location": "PetChat/Module/PetTalk/PCPetTalkNewVC.swift:2675",
    "params": "translateDirection, mode",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Talk_Preview_Start_Analysis",
    "module": "Pet Talk",
    "trigger": "eIDLower.rawValue: voiceIDs.joined(separator: \",\"), ])) } /// 上报视频预览页开始分析事件，并区分普通预览与缓存恢复入口。 static func reportPreviewStartAnalysi…",
    "location": "PetChat/Module/PetTalk/Manager/PCPetTalkAnalytics.swift:200",
    "params": "translateDirection, uploadSource",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Talk_Record_End",
    "module": "Pet Talk",
    "trigger": "rection(for: changeType), ])) } /// 上报录像结束事件，包含结束原因、时长及录制期间播放过的声音编号。 static func reportVideoRecordEnd(changeType: ChangeType, rea…",
    "location": "PetChat/Module/PetTalk/Manager/PCPetTalkAnalytics.swift:190",
    "params": "translateDirection, endReason, recordDurationSeconds, voiceIDLower",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Talk_Result_Favorite_Click",
    "module": "Pet Talk",
    "trigger": ", PCAdjustEventParamKey.playType.rawValue: playType ])) } /// 上报结果收藏点击事件。 static func reportFavoriteClick(pageName: String, isFav…",
    "location": "PetChat/Module/PetTalk/Manager/PCPetTalkAnalytics.swift:103, PetChat/Module/PetTalk/Manager/PCPetTalkAnalytics.swift:121",
    "params": "pageName, favoriteAction, translateDirection, inputType",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Talk_Result_Feedback_Click",
    "module": "Pet Talk",
    "trigger": "nt(type: .other, key: PCAdjustEventID.petTalkResultFavoriteClick.rawValue, param: param)) } /// 上报结果反馈点击事件。 static func reportFee…",
    "location": "PetChat/Module/PetTalk/Manager/PCPetTalkAnalytics.swift:126",
    "params": "feedbackType, translateDirection, inputType",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Talk_Text_Translate_Click",
    "module": "Pet Talk",
    "trigger": "ticsValue ] )) } /// 上报 Pet Talk 文字翻译按钮点击及校验结果。 private func reportPetTalkTextTranslateClick(textContent: String, validationResul…",
    "location": "PetChat/Module/PetTalk/PCPetTalkNewVC.swift:2687",
    "params": "textLength, validationResult",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Talk_Video_Upload_Result",
    "module": "Pet Talk",
    "trigger": "Any] = [ PCAdjustEventParamKey.uploadResult.rawValue: succeeded ? \"success\" : \"fail\", ] if let failReason { param[PCAdjustEventPa…",
    "location": "PetChat/Module/PetTalk/Manager/PCPetTalkAnalytics.swift:212",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Quick_Communication_Click",
    "module": "Pet Talk",
    "trigger": "alue, param: translationParameters(changeType, mode: mode))) } /// 记录快捷音频的播放资格判断，不依赖音频解码是否成功。 static func reportQuickClick(voiceI…",
    "location": "PetChat/Module/PetTalk/Manager/PCPetTalkAnalytics.swift:50",
    "params": "voice_id, species, click_result, subscribe",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Result_Feedback_Popup_Show",
    "module": "Pet Talk",
    "trigger": ".first(where: { $0.isKeyWindow }) } return UIApplication.shared.keyWindow } func reportShow(changeType: ChangeType, trigger: PCPe…",
    "location": "PetChat/Module/PetTalk/Manager/PCPetTalkResultFeedbackManager.swift:304",
    "params": "translateDirection, showSource",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Result_Feedback_Submit",
    "module": "Pet Talk",
    "trigger": "// - submitResult: 服务端提交结果，取值为 `success` 或 `fail`。 func reportSubmit( submission: PCPetTalkResultFeedbackSubmission, changeType: …",
    "location": "PetChat/Module/PetTalk/Manager/PCPetTalkResultFeedbackManager.swift:320, PetChat/Module/PetTalk/Manager/PCPetTalkResultFeedbackManager.swift:331",
    "params": "translateDirection, feedbackContent, feedbackText, submitResult",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Stop_Recording",
    "module": "Pet Talk",
    "trigger": "atchQueue.main.async { #if DEBUG let startedAt = ProcessInfo.processInfo.systemUptime #endif if let eventRecordType, !eventRecord…",
    "location": "PetChat/Module/PetTalk/View/PCPetTalkRecordingOverlayView.swift:346, PetChat/Module/PetTalk/View/PCPetTalkRecordingOverlayView.swift:350",
    "params": "type",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Talk_Guide_Finish",
    "module": "Pet Talk",
    "trigger": "guard petVoiceCard.bounds.width > 0, petVoiceCard.bounds.height > 0 else { return false } return true } /// 完成首页引导后，记录本地状态并恢复顶部视频…",
    "location": "PetChat/Module/PetTalk/PCPetTalkNewVC.swift:1554",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Talk_Guide_Show",
    "module": "Pet Talk",
    "trigger": "ue return } shouldRetryTalkGuidePresentation = false attachGuideOverlayIfNeeded() guideContainerView().layoutIfNeeded() topVideoP…",
    "location": "PetChat/Module/PetTalk/PCPetTalkNewVC.swift:1462",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Tap_to_Record",
    "module": "Pet Talk",
    "trigger": "model.id = UUID().uuidString model.sourceText = text model.sourceMediaType = .text model.changeType = changeType model.createTime…",
    "location": "PetChat/Module/PetTalk/PCPetTalkNewVC.swift:1140, PetChat/Module/PetTalk/PCPetTalkNewVC.swift:2652",
    "params": "type",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Translation_Result_Page_Show",
    "module": "Pet Talk",
    "trigger": "rection(for: changeType), PCAdjustEventParamKey.pageVersion.rawValue: resultPageVersion.rawValue ] resultPageParam.merge(vipState…",
    "location": "PetChat/Module/PetTalk/PCVoiceRecordVC.swift:589",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Translation_Result_VideoPlay",
    "module": "Pet Talk",
    "trigger": "let albumCancel = \"album_cancel\" static let unknown = \"unknown\" } /// 上报翻译结果音色播放事件。 static func reportResultVoicePlay(voiceID: St…",
    "location": "PetChat/Module/PetTalk/Manager/PCPetTalkAnalytics.swift:94",
    "params": "voiceID, translateDirection, playType",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Album_Page_Next_Click",
    "module": "Pet Thoughts",
    "trigger": "esentation() self.present(pickerVC, animated: true) { viewModel.backAction = { [weak self, weak pickerVC] in guard let self else …",
    "location": "PetChat/Module/PetThoughts/PCPetThoughtsVC.swift:1686",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "pet_thought_entrance_click",
    "module": "Pet Thoughts",
    "trigger": "} /// 统一处理导航栏右侧按钮点击：空态展示引导，有会话时进入编辑。 @objc private func handleRightButtonTapped() { switch rightButtonMode { case .guide: /// 埋点：…",
    "location": "PetChat/Module/PetThoughts/PCPetThoughtsVC.swift:749",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Thoughts_Enter_Album_Page",
    "module": "Pet Thoughts",
    "trigger": "视频；在选择达到上限时给出专属提示文案。 viewModel.onSelectionLimitReached = { [weak pickerVC] in pickerVC?.view.makeToastText(PCLocal(str: \"petThoug…",
    "location": "PetChat/Module/PetThoughts/PCPetThoughtsVC.swift:1675",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Thoughts_Load_Again",
    "module": "Pet Thoughts",
    "trigger": "y.featurePetThoughts, resourceId: \"\", soundsName: \"\" )) return } pendingConsumeFreeUse = true } PCReport.report(withEvent: Event(…",
    "location": "PetChat/Module/PetThoughts/PCPetThoughtsVC.swift:2451, PetChat/Module/PetThoughts/PCPetThoughtsVC.swift:4688",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Thoughts_Load_Fail",
    "module": "Pet Thoughts",
    "trigger": "ID, elapsedSeconds: elapsedSeconds, emotion: petThoughtsAnalyticsEmotion(for: humanMessageID) ) param[PCAdjustEventParamKey.failR…",
    "location": "PetChat/Module/PetThoughts/PCPetThoughtsVC.swift:1136",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Thoughts_Load_Success",
    "module": "Pet Thoughts",
    "trigger": "View.reloadData() self.scrollToMessage(with: humanMessageID, at: .top, animated: true) self.scheduleConversationSave() PCReport.r…",
    "location": "PetChat/Module/PetThoughts/PCPetThoughtsVC.swift:2256",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Thoughts_Mood_Date_Click",
    "module": "Pet Thoughts",
    "trigger": "oughtsMoodHistoryClick.rawValue, param: [:])) } /// 上报 Pet Thoughts 心情历史日期点击。 private func reportPetThoughtsMoodDateClick(entry: …",
    "location": "PetChat/Module/PetThoughts/PCPetThoughtsVC.swift:1214",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Thoughts_Mood_History_Click",
    "module": "Pet Thoughts",
    "trigger": "leName), PCAdjustEventParamKey.failReason.rawValue: failReason ] )) } /// 上报 Pet Thoughts 心情历史入口点击。 private func reportPetThought…",
    "location": "PetChat/Module/PetThoughts/PCPetThoughtsVC.swift:1207",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Thoughts_Retry_Click",
    "module": "Pet Thoughts",
    "trigger": "tyleName.rawValue: normalizedThoughtStyleName(styleName)] )) } /// 上报 Pet Thoughts 失败卡重试点击。 private func reportPetThoughtsRetryCl…",
    "location": "PetChat/Module/PetThoughts/PCPetThoughtsVC.swift:1167",
    "params": "styleName",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Thoughts_Save_Click",
    "module": "Pet Thoughts",
    "trigger": "ramKey.styleName.rawValue: normalizedThoughtStyleName(styleName)] )) } /// 上报 Pet Thoughts 保存点击。 private func reportPetThoughtsSa…",
    "location": "PetChat/Module/PetThoughts/PCPetThoughtsVC.swift:1176",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Thoughts_Share_Click",
    "module": "Pet Thoughts",
    "trigger": "k.rawValue, param: petThoughtsActionParam(at: index) )) } /// 上报 Pet Thoughts 分享点击。 private func reportPetThoughtsShareClick(at i…",
    "location": "PetChat/Module/PetThoughts/PCPetThoughtsVC.swift:1185",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Thoughts_Share_Image_Result",
    "module": "Pet Thoughts",
    "trigger": "hts 分享图生成结果。 private func reportPetThoughtsShareImageResult(at index: Int, result: String, failReason: String) { let context = pe…",
    "location": "PetChat/Module/PetThoughts/PCPetThoughtsVC.swift:1195",
    "params": "styleName, result, qrURL, failReason",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Thoughts_Start_Load",
    "module": "Pet Thoughts",
    "trigger": "oughtStyleName.all : [primaryStyleName] let usageTimes = nextPetThoughtsUsageTimes() let mediaType = petThoughtsMediaType(for: mo…",
    "location": "PetChat/Module/PetThoughts/PCPetThoughtsVC.swift:1727",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Thoughts_Style_Unlock_Click",
    "module": "Pet Thoughts",
    "trigger": "m: message, text: text).first ?? \"\" } return \"\" } /// 上报 Pet Thoughts 风格解锁点击。 private func reportPetThoughtsStyleUnlockClick(styl…",
    "location": "PetChat/Module/PetThoughts/PCPetThoughtsVC.swift:1158",
    "params": "styleName",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Thoughts_Upload_Photo_Click",
    "module": "Pet Thoughts",
    "trigger": "ontext: PCVIPSubShowEntryContext( iapEntry: PCVIPIAPEntry.featurePetThoughts, resourceId: \"\", soundsName: \"\" )) return } PCReport…",
    "location": "PetChat/Module/PetThoughts/PCPetThoughtsVC.swift:1664",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Thought_Detail_Click",
    "module": "Pet Thoughts",
    "trigger": "= globalIndexForVisibleRow(indexPath.row) guard allMessages.indices.contains(globalIndex) else { return } guard shouldShowAnalysi…",
    "location": "PetChat/Module/PetThoughts/PCPetThoughtsVC.swift:2934",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Click_Bottom_Button",
    "module": "主导航",
    "trigger": "y = 0 tabBar.layer.shadowOffset = .zero tabBar.layer.shadowRadius = 0 tabBar.layer.shadowPath = nil } func handleTabDidSwitch(fro…",
    "location": "PetChat/Module/MainTab/PCTabBarController.swift:460",
    "params": "type",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Main_Page_Show",
    "module": "主导航",
    "trigger": "isHomeVisible: isVisible, isPaywallPending: isPaywallPending, defaults: .standard) else { return } PCReport.report(withEvent: Eve…",
    "location": "PetChat/Module/MainTab/PCTabBarController.swift:583",
    "params": "Country",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Page_Show",
    "module": "主导航",
    "trigger": "meter index: 当前展示 tab 的索引。 private func reportPageShow(for index: Int) { guard let pageName = pageShowName(for: index) else { ret…",
    "location": "PetChat/Module/MainTab/PCTabBarController.swift:593",
    "params": "pageName, time",
    "target": "Thinking/Firebase"
  },
  {
    "id": "AI_Health_Assistant_Consult_Click",
    "module": "公共能力",
    "trigger": "/// 上报症状填写页开始咨询点击。 static func reportConsult(draft: PCPetHealthDraft) { let description = draft.symptomDescription.trimmingCharac…",
    "location": "PetChat/Module/PetCare/Model/PCPetHealthAssistantModels.swift:188",
    "params": "bodyPart, issueTags, descriptionLength",
    "target": "Thinking/Firebase"
  },
  {
    "id": "AI_Health_Assistant_Entry_Click",
    "module": "公共能力",
    "trigger": "ic let petCarePage = \"petcare_page\" static let careTopicSearch = \"care_topic_search\" } /// 上报 AI 健康助手入口点击。 static func reportEntr…",
    "location": "PetChat/Module/PetCare/Model/PCPetHealthAssistantModels.swift:163",
    "params": "entrySource",
    "target": "Thinking/Firebase"
  },
  {
    "id": "AI_Health_Assistant_Info_Next_Click",
    "module": "公共能力",
    "trigger": "lue, param: [PCAdjustEventParamKey.entrySource.rawValue: source] )) } /// 上报宠物信息页下一步点击。 static func reportInfoNext(draft: PCPetHe…",
    "location": "PetChat/Module/PetCare/Model/PCPetHealthAssistantModels.swift:172",
    "params": "entrySource",
    "target": "Thinking/Firebase"
  },
  {
    "id": "AI_Health_Assistant_Load_Fail",
    "module": "公共能力",
    "trigger": "awValue: draft.issueKeys.joined(separator: \",\") ] )) } /// 上报 AI 健康助手加载失败。 static func reportLoadFail(elapsedSeconds: Int, reason…",
    "location": "PetChat/Module/PetCare/Model/PCPetHealthAssistantModels.swift:229",
    "params": "timeLower, failReason",
    "target": "Thinking/Firebase"
  },
  {
    "id": "AI_Health_Assistant_Load_Success",
    "module": "公共能力",
    "trigger": "ssistantStartLoad.rawValue, param: [:] )) } /// 上报 AI 健康助手加载成功。 static func reportLoadSuccess(draft: PCPetHealthDraft, elapsedSec…",
    "location": "PetChat/Module/PetCare/Model/PCPetHealthAssistantModels.swift:216",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "AI_Health_Assistant_Start_Load",
    "module": "公共能力",
    "trigger": "ng { guard let key else { return \"\" } return key == \"unvaccinated\" ? \"not_vaccinated\" : key } /// 上报 AI 健康助手开始加载。 static func rep…",
    "location": "PetChat/Module/PetCare/Model/PCPetHealthAssistantModels.swift:207",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Article_Click",
    "module": "公共能力",
    "trigger": "/// 上报文章点击。 static func reportArticleClick(article: PCPetCareArticle, source: String) { var param = articleParams(article) param[…",
    "location": "PetChat/Module/PetCare/Model/PCPetCareModels.swift:285",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Article_Collect",
    "module": "公共能力",
    "trigger": "PCReport.report(withEvent: Event(type: .other, key: PCAdjustEventID.articleShow.rawValue, param: param)) } /// 上报文章收藏操作。 static f…",
    "location": "PetChat/Module/PetCare/Model/PCPetCareModels.swift:297",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Article_Show",
    "module": "公共能力",
    "trigger": "/// 上报文章展示。 static func reportArticleShow(article: PCPetCareArticle, source: String) { var param = articleParams(article) param[P…",
    "location": "PetChat/Module/PetCare/Model/PCPetCareModels.swift:292",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "ATT_Reject",
    "module": "公共能力",
    "trigger": "e: .adjust, token: \"bn92oo\", key: \"ATT_Success\")) PCReport.report(withEvent: Event(type: .other, key: \"ATT_Success\")) } else { PC…",
    "location": "PetChat/Common/Tool/PCFileTool.swift:243",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "ATT_Show",
    "module": "公共能力",
    "trigger": "} hasRequestedTrackingPermission = true let status = ATTrackingManager.trackingAuthorizationStatus switch status { case .notDeter…",
    "location": "PetChat/Common/Tool/PCFileTool.swift:224",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "ATT_Success",
    "module": "公共能力",
    "trigger": "hange, object: nil) PCEngagementCenter.shared.startAfterATT() } if status == .authorized { PCReport.report(withEvent: Event(type:…",
    "location": "PetChat/Common/Tool/PCFileTool.swift:240, PetChat/Common/Tool/PCFileTool.swift:241",
    "params": "-",
    "target": "Adjust"
  },
  {
    "id": "Care_Topic_Tab_Click",
    "module": "公共能力",
    "trigger": "e.rawValue: isEnabled ? ActionType.on : ActionType.off ])) } /// 上报 Pet Care 专题分类点击。 static func reportCareTopicTabClick(petType:…",
    "location": "PetChat/Module/PetCare/Model/PCPetCareModels.swift:275",
    "params": "petType, category",
    "target": "Thinking/Firebase"
  },
  {
    "id": "custom_Prompt_Finish",
    "module": "公共能力",
    "trigger": "type: .other, key: AnalyticsEvent.submit, param: [ \"Source\": result.source.rawValue, \"Feedback\": String(feedback.prefix(256)), \"L…",
    "location": "PetChat/Common/Managers/PCFeedbackManager/PCFeedbackManager.swift:143, PetChat/Common/Managers/PCRatingManager/PCRatingManager.swift:324",
    "params": "Source, Feedback, Length",
    "target": "Thinking/Firebase"
  },
  {
    "id": "custom_Prompt_Finish",
    "module": "公共能力",
    "trigger": "type: .other, key: AnalyticsEvent.submit, param: [ \"Source\": result.source.rawValue, \"Feedback\": String(feedback.prefix(256)), \"L…",
    "location": "PetChat/Common/Managers/PCFeedbackManager/PCFeedbackManager.swift:143, PetChat/Common/Managers/PCRatingManager/PCRatingManager.swift:324",
    "params": "Source, Feedback, Length",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Daily_Tip_Action",
    "module": "公共能力",
    "trigger": "Id.rawValue: tip.tipId, PCAdjustEventParamKey.source.rawValue: source ])) } /// 上报每日小贴士弹窗操作。 static func reportDailyTipAction(tip…",
    "location": "PetChat/Module/PetCare/Model/PCPetCareModels.swift:260",
    "params": "actionType, tipId",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Daily_Tip_Reminder_Set",
    "module": "公共能力",
    "trigger": "Key.actionType.rawValue: actionType, PCAdjustEventParamKey.tipId.rawValue: tip.tipId ])) } /// 上报每日小贴士提醒开关操作。 static func reportD…",
    "location": "PetChat/Module/PetCare/Model/PCPetCareModels.swift:268",
    "params": "actionType",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Daily_Tip_Show",
    "module": "公共能力",
    "trigger": "ect\" static let close = \"close\" static let on = \"on\" static let off = \"off\" } /// 上报每日小贴士弹窗展示。 static func reportDailyTipShow(tip…",
    "location": "PetChat/Module/PetCare/Model/PCPetCareModels.swift:251",
    "params": "petType, tipId, source",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Feedback_Close",
    "module": "公共能力",
    "trigger": "PCReport.report(withEvent: Event(type: .other, key: AnalyticsEvent.show, param: [ \"Source\": source.rawValue ])) } func reportFeed…",
    "location": "PetChat/Common/Managers/PCFeedbackManager/PCFeedbackManager.swift:131, PetChat/Common/Managers/PCRatingManager/PCRatingManager.swift:308",
    "params": "Source",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Feedback_Show",
    "module": "公共能力",
    "trigger": "feedbackView = nil view.dismiss(animated: animated) { view.removeFromSuperview() completion?() } } func reportFeedbackShow(source…",
    "location": "PetChat/Common/Managers/PCFeedbackManager/PCFeedbackManager.swift:125, PetChat/Common/Managers/PCRatingManager/PCRatingManager.swift:298",
    "params": "Source",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Feedback_Submit",
    "module": "公共能力",
    "trigger": "\"Source\": source.rawValue ])) } func reportFeedbackSubmit(result: PCFeedbackResult) { let feedback = result.content.trimmingChara…",
    "location": "PetChat/Common/Managers/PCFeedbackManager/PCFeedbackManager.swift:138, PetChat/Common/Managers/PCRatingManager/PCRatingManager.swift:323",
    "params": "Source, Feedback, Length",
    "target": "Thinking/Firebase"
  },
  {
    "id": "My_Library_Show",
    "module": "公共能力",
    "trigger": "PCReport.report(withEvent: Event(type: .other, key: PCAdjustEventID.articleCollect.rawValue, param: articleParams(article))) } //…",
    "location": "PetChat/Module/PetCare/Model/PCPetCareModels.swift:302",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Magic_Finish_Page_Show",
    "module": "公共能力",
    "trigger": "\"\" ) { basePayload in var successPayload = basePayload successPayload[PCAdjustEventParamKey.time.rawValue] = elapsedTime Dispatch…",
    "location": "PetChat/Common/Managers/ProgressManager/PCProgressManager.swift:409",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Magic_Free_Photo_Create_Success",
    "module": "公共能力",
    "trigger": "yload = basePayload payload[PCAdjustEventParamKey.petMagicFreePhotoType.rawValue] = context.petType DispatchQueue.main.async { PC…",
    "location": "PetChat/Common/Managers/ProgressManager/PCProgressManager.swift:388",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Magic_Load_Again",
    "module": "公共能力",
    "trigger": "ad_Again`。 func reportPetMagicLoadAgainIfNeeded(using template: TemItemInfo?) { guard let template, PCTempManager.consumePetMagic…",
    "location": "PetChat/Common/Managers/PCPhotoPickManager/View/PCPhotoPickerImageView.swift:555, PetChat/Module/PetMagic/PCPetMagicDetailVC.swift:1105",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Magic_Load_Fail",
    "module": "公共能力",
    "trigger": "template) payload[PCAdjustEventParamKey.time.rawValue] = Int(ceil(max(0, elapsed))) payload[PCAdjustEventParamKey.reason.rawValue…",
    "location": "PetChat/Common/Managers/PCPhotoPickManager/View/PCPhotoPickerImageView.swift:399, PetChat/Common/Managers/ProgressManager/PCProgressManager.swift:365, PetChat/Common/Managers/ProgressManager/PCProgressManager.swift:568",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Magic_Load_Success",
    "module": "公共能力",
    "trigger": "= elapsedTime DispatchQueue.main.async { PCReport.report(withEvent: Event(type: .other, key: PCAdjustEventID.petMagicFinishPageSh…",
    "location": "PetChat/Common/Managers/ProgressManager/PCProgressManager.swift:410",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Magic_Select_Free_Photo",
    "module": "公共能力",
    "trigger": "Material?.pet_type) var params = petMagicAnalyticsParams(from: template) params[PCAdjustEventParamKey.petMagicFreePhotoType.rawVa…",
    "location": "PetChat/Common/Managers/PCPhotoPickManager/ViewModel/PCPhotoSelectVM.swift:643",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Magic_Start_Load",
    "module": "公共能力",
    "trigger": "mplate))) } /// 在真实发起 Pet Magic 任务创建前上报 `Pet_Magic_Start_Load`，避免免费次数不足的订阅拦截误报。 func reportPetMagicStartLoad(using template: TemI…",
    "location": "PetChat/Common/Managers/PCPhotoPickManager/View/PCPhotoPickerImageView.swift:561, PetChat/Module/PetMagic/PCPetMagicMultiPhotoVC.swift:485",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "petchat.rating.dismissed.at",
    "module": "公共能力",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/PCRatingManager/PCRatingManager.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "petchat.rating.pet_sounds.completed.count",
    "module": "公共能力",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/PCRatingManager/PCRatingManager.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "petchat.rating.presentation.timestamps",
    "module": "公共能力",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/PCRatingManager/PCRatingManager.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "petchat.rating.translation.guide.shown",
    "module": "公共能力",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/PCRatingManager/PCRatingManager.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Rating_Guide_Close",
    "module": "公共能力",
    "trigger": "PCReport.report(withEvent: Event(type: .other, key: AnalyticsEvent.show, param: [ \"Source\": source.rawValue ])) } func reportFeed…",
    "location": "PetChat/Common/Managers/PCFeedbackManager/PCFeedbackManager.swift:131, PetChat/Common/Managers/PCRatingManager/PCRatingManager.swift:308",
    "params": "Source",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Rating_Guide_Show",
    "module": "公共能力",
    "trigger": "feedbackView = nil view.dismiss(animated: animated) { view.removeFromSuperview() completion?() } } func reportFeedbackShow(source…",
    "location": "PetChat/Common/Managers/PCFeedbackManager/PCFeedbackManager.swift:125, PetChat/Common/Managers/PCRatingManager/PCRatingManager.swift:298",
    "params": "Source",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Rating_Guide_Submit",
    "module": "公共能力",
    "trigger": "\"Source\": source.rawValue ])) } func reportFeedbackSubmit(result: PCFeedbackResult) { let feedback = result.content.trimmingChara…",
    "location": "PetChat/Common/Managers/PCFeedbackManager/PCFeedbackManager.swift:138, PetChat/Common/Managers/PCRatingManager/PCRatingManager.swift:323",
    "params": "Source, Feedback, Length",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Rating_Prompt_Show",
    "module": "公共能力",
    "trigger": "romptType: String) { PCReport.report(withEvent: Event(type: .other, key: AnalyticsEvent.show, param: [ \"Source\": source.rawValue,…",
    "location": "PetChat/Common/Managers/PCRatingManager/PCRatingManager.swift:302",
    "params": "Source, Prompt_Type",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Store_Entry_Click",
    "module": "公共能力",
    "trigger": "s(string: rawURL.trimmingCharacters(in: .whitespacesAndNewlines))?.host?.lowercased() ?? \"\" } /// 上报商城入口点击。 private func reportSt…",
    "location": "PetChat/Common/Managers/StoreEntry/PCStoreEntryManager.swift:250",
    "params": "entryID",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Store_External_Jump_Result",
    "module": "公共能力",
    "trigger": "ate func reportStoreExternalJumpResult( entryID: String, productID: String, domain: String, result: String, failReason: String ) …",
    "location": "PetChat/Common/Managers/StoreEntry/PCStoreEntryManager.swift:302",
    "params": "entryID, productID, jumpURLDomain, result, failReason",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Store_Product_Click",
    "module": "公共能力",
    "trigger": "n ] )) } /// 上报商城商品点击。 private func reportStoreProductClick(_ item: PCStoreProductItem, displayIndex: Int, entryID: String, domai…",
    "location": "PetChat/Common/Managers/StoreEntry/PCStoreEntryManager.swift:280",
    "params": "entryID, productID, productName, productIndex, priceText, jumpURLDomain",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Store_Product_List_Load_Fail",
    "module": "公共能力",
    "trigger": "[PCAdjustEventParamKey.entryID.rawValue: entryID] )) } /// 上报商城商品列表页无法展示。 private func reportStoreProductListLoadFail(entryID: St…",
    "location": "PetChat/Common/Managers/StoreEntry/PCStoreEntryManager.swift:268",
    "params": "entryID, failReason",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Store_Product_List_Show",
    "module": "公共能力",
    "trigger": ", param: [PCAdjustEventParamKey.entryID.rawValue: entryID] )) } /// 上报商城商品列表页展示成功。 private func reportStoreProductListShow(entryI…",
    "location": "PetChat/Common/Managers/StoreEntry/PCStoreEntryManager.swift:259",
    "params": "entryID",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Sub_Click",
    "module": "公共能力",
    "trigger": "nc report( withEvent event: Event, file: StaticString = #fileID, function: StaticString = #function, line: UInt = #line ) { var e…",
    "location": "PetChat/Common/Tool/PCReportTool.swift:51, PetChat/Module/VIP/VC/PCVIPBaseVC.swift:2634, PetChat/Module/VIP/VC/PCVIPBaseVC.swift:789, PetChat/Module/VIP/VC/PCVIPCustomViewController.swift:324",
    "params": "-",
    "target": "Thinking/Firebase + Adjust"
  },
  {
    "id": "Sub_Close",
    "module": "公共能力",
    "trigger": "file: StaticString = #fileID, function: StaticString = #function, line: UInt = #line ) { var event = event switch event.key { cas…",
    "location": "PetChat/Common/Tool/PCReportTool.swift:52, PetChat/Module/VIP/VC/PCVIPBaseVC.swift:2676",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Sub_Show",
    "module": "公共能力",
    "trigger": "- line: 调用行号（默认自动注入） static func report( withEvent event: Event, file: StaticString = #fileID, function: StaticString = #function…",
    "location": "PetChat/Common/Tool/PCReportTool.swift:51, PetChat/Module/VIP/VC/PCVIPBaseVC.swift:3039, PetChat/Module/VIP/VC/PCVIPBaseVC.swift:608",
    "params": "-",
    "target": "Thinking/Firebase + Adjust"
  },
  {
    "id": "Sub_Success",
    "module": "公共能力",
    "trigger": "function: StaticString = #function, line: UInt = #line ) { var event = event switch event.key { case PCAdjustEventID.subShow.rawV…",
    "location": "PetChat/Common/Tool/PCReportTool.swift:52, PetChat/Module/VIP/VC/PCVIPBaseVC.swift:2711",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Loading_Show",
    "module": "启动",
    "trigger": "ert.addAction(retryAction) present(alert, animated: true) } override func viewDidAppear(_ animated: Bool) { super.viewDidAppear(a…",
    "location": "PetChat/Module/Launch/PCLaunchVC.swift:407",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "User_Page_Reject",
    "module": "启动",
    "trigger": "key: PCAdjustEventID.userPageSuccess.rawValue)) guard delegate == nil else { return } transitionToMainInterface() } /// 记录拒绝事件后退出…",
    "location": "PetChat/Module/Launch/PCAgreementVC.swift:190",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "User_Page_Show",
    "module": "启动",
    "trigger": "super.viewDidLoad() createUI() // Do any additional setup after loading the view. } override func viewDidAppear(_ animated: Bool)…",
    "location": "PetChat/Module/Launch/PCAgreementVC.swift:41",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "User_Page_Success",
    "module": "启动",
    "trigger": "ndIndex } } return text } @objc private func handleAgree() { PCOnboardingManager.hasAcceptedAgreement = true delegate?.agreementV…",
    "location": "PetChat/Module/Launch/PCAgreementVC.swift:183",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "action",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "action_type",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "ad_network",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "adgroup_name",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "audio_name",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "audio_type",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "body_part",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "cache_status",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "campaign",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "campaign_name",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "category",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Country",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "creative_name",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Currency",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "date",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "description_des",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "device_type",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "dialog_action",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "discount_id",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "discount_text",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Domain",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "domain_name",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "duration",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "emotion",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "emotion_list",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "end_reason",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "entry_id",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "entry_source",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "fail_reason",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "feedback_content",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "feedback_text",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "feedback_type",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "free_times_left",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "From",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "game_id",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "IAP",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "ID",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "input_type",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "is_favorite",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "issue_tags",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "jump_url_domain",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "lock_status",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "media_type",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "mode",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Name",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "network_name",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "number",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "order_id",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "page_name",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "page_name1",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "page_version",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "pass_time",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "pet_age_month",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "pet_age_year",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Magic_Select_Saved_Photo",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Num",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Talk_Preview_Show",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Talk_Record_Page_Show",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Talk_Record_Start",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Talk_Video_Load_Fail",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Talk_Video_Load_Success",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Talk_Video_Select_Fail",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Talk_Video_Select_Success",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Talk_Video_Start_Load",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Pet_Talk_Video_Upload_Click",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "pet_type",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "pet_weight",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Platform",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "play_type",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "popup_type",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Price",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "price_text",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "product_id",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "product_index",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "product_name",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "qr_url",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "quota_state",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Reason",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "record_duration_sec",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Request_Domain",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Resource_Cover_URL",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "resource_id",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Resource_Name",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Resource_URL",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "result",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "score",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "show_source",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "sound_status",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "sounds_name",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "source",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "species",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "speed",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "style_name",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Sub_Agree_Rejct",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "sub_page",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "submit_result",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "target_count",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "text_des",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "time",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Time",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "times",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Times",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "tip_id",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "title",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "translate_direction",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Translation_Click",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Translation_Input",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "type",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Type",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "upload_result",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "upload_source",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Use_Parametert_Firebase",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Use_Parametert_Umeng",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "vaccine_status",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "validation_result",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "video_duration",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "video_number",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "video_time",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "voice_id",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Voice_id",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "voice_personality",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "X_Times",
    "module": "埋点",
    "trigger": "已定义，未扫描到触发调用。",
    "location": "PetChat/Common/Managers/EventManager/PCAdjustEvents.swift:1",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Adjust_Check_Start",
    "module": "归因",
    "trigger": "Finished: @escaping (PCAttributionInitialWindowResult) -> Void, onResolved: ((PCAttributionResolution) -> Void)? = nil ) { attrib…",
    "location": "PetChat/Common/Managers/AdjustManager/AdjustManager.swift:491",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Adjust_Get_Promote",
    "module": "归因",
    "trigger": "passTime: Int? = nil) { guard attribution.isPaidUser else { return } guard !UserDefaults.standard.bool(forKey: StorageKey.promote…",
    "location": "PetChat/Common/Managers/AdjustManager/AdjustManager.swift:1074",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Adjust_Get_Promote_Final",
    "module": "归因",
    "trigger": "{ return } var params = promoteParams(from: attribution) params[PCAdjustEventParamKey.attributionSource.rawValue] = finalPromoteS…",
    "location": "PetChat/Common/Managers/AdjustManager/AdjustManager.swift:1100",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Adjust_Get_Promote_Server",
    "module": "归因",
    "trigger": "tServerAttribution) { guard attribution.isPaidUser else { return } guard !UserDefaults.standard.bool(forKey: StorageKey.promoteSe…",
    "location": "PetChat/Common/Managers/AdjustManager/AdjustManager.swift:1086",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Adjust_Get_Success",
    "module": "归因",
    "trigger": "ypeNames.contains(eventName) == false if shouldReportType { reportedSDKAttributionTypeNames.insert(eventName) } } if shouldReport…",
    "location": "PetChat/Common/Managers/AdjustManager/AdjustManager.swift:1131",
    "params": "passTime, adNetwork, campaign",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Adjust_Init",
    "module": "归因",
    "trigger": "se) } } func registerSDK() { if register { return } register = true configOECallBackParam() Adjust.initSdk(adjustConfig) PCReport…",
    "location": "PetChat/Common/Managers/AdjustManager/AdjustManager.swift:454",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "animation_timeout",
    "module": "订阅",
    "trigger": "tExposure < 24 * 60 * 60 } /// 上报订阅优惠弹窗动画加载失败。 /// /// - Parameter reason: 失败原因，字段值与飞书埋点表保持一致。 func reportSubOfferPopupAnimationT…",
    "location": "PetChat/Module/VIP/VC/PCVIPBaseVC.swift:2475",
    "params": "failReason",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Restore_Click",
    "module": "订阅",
    "trigger": "get.pcUsePortraitPresentation() present(target, animated: true) } /// 恢复购买。 func restoreVIP(placement: String? = nil) { guard beg…",
    "location": "PetChat/Module/VIP/VC/PCVIPBaseVC.swift:825",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Restore_Fail",
    "module": "订阅",
    "trigger": "CLocal(str: \"vip.restore.success\"), duration: 1) if !dismissPetTalkPaywallIfNeeded(with: .subscribed) { dismissPaywallIfNeeded() …",
    "location": "PetChat/Module/VIP/VC/PCVIPBaseVC.swift:874",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Restore_Success",
    "module": "订阅",
    "trigger": "PCVIPViewModel.PCVIPPurchaseOutcome) {} /// 所有常规订阅页共用恢复结果展示，并保留恢复成功/失败埋点。 private func vipDidCompleteRestore(_ outcome: PCVIPView…",
    "location": "PetChat/Module/VIP/VC/PCVIPBaseVC.swift:867",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Sub_Agree_Close",
    "module": "订阅",
    "trigger": "mentConfirmButton.alpha = agreementState.isConfirmed ? 1 : 0.4 } @objc private func close() { dismissAnimation { [weak self] in g…",
    "location": "PetChat/Module/VIP/VC/PCAgreementPopupViewController.swift:265, PetChat/Module/VIP/VC/PCVIPCustomViewController.swift:415",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Sub_Agree_Show",
    "module": "订阅",
    "trigger": "et self else { return } agreementView?.setSelected(true) self.performPaywallPurchase(productID: confirmedProductID) } guard didPr…",
    "location": "PetChat/Module/VIP/VC/PCVIPBaseVC.swift:781, PetChat/Module/VIP/VC/PCVIPCustomViewController.swift:332, PetChat/Module/VIP/VC/PCVIPCustomViewController.swift:386",
    "params": "-",
    "target": "Thinking/Firebase + Adjust"
  },
  {
    "id": "Sub_Agree_Success",
    "module": "订阅",
    "trigger": "} @objc private func buttonClick() { guard agreementState.isConfirmed else { return } dismissAnimation { [weak self] in guard let…",
    "location": "PetChat/Module/VIP/VC/PCAgreementPopupViewController.swift:243, PetChat/Module/VIP/VC/PCVIPBaseVC.swift:262, PetChat/Module/VIP/VC/PCVIPCustomViewController.swift:339, PetChat/Module/VIP/VC/PCVIPCustomViewController.swift:392",
    "params": "-",
    "target": "Thinking/Firebase"
  },
  {
    "id": "Use_Parametert_Fail",
    "module": "远端配置",
    "trigger": "ParamKey.time.rawValue: seconds] let eventKey: String if let failureReason { param[PCAdjustEventParamKey.platform.rawValue] = pla…",
    "location": "PetChat/Common/Managers/RemoteConfig/PCRemoteConfigCenter.swift:269",
    "params": "-",
    "target": "Thinking/Firebase"
  }
];
