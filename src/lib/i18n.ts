export type Locale = "en" | "zh-TW";

export const LOCALES: readonly Locale[] = ["en", "zh-TW"];
export const DEFAULT_LOCALE: Locale = "en";

export function isValidLocale(value: string): value is Locale {
  return value === "en" || value === "zh-TW";
}

export function normalizeLocale(value?: string | null): Locale {
  return value === "zh-TW" ? "zh-TW" : "en";
}

export function withLocale(locale: Locale, path: string): string {
  if (!path || path === "/") {
    return `/${locale}`;
  }
  if (path.startsWith("/#")) {
    return `/${locale}${path.slice(1)}`;
  }
  if (path.startsWith("#")) {
    return `/${locale}${path}`;
  }
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const cleanPath = pathname || "/";
  for (const loc of LOCALES) {
    if (cleanPath === `/${loc}`) {
      return `/${targetLocale}`;
    }
    if (cleanPath.startsWith(`/${loc}/`)) {
      return `/${targetLocale}${cleanPath.slice(loc.length + 1)}`;
    }
  }
  if (cleanPath === "/") {
    return `/${targetLocale}`;
  }
  return `/${targetLocale}${cleanPath.startsWith("/") ? cleanPath : `/${cleanPath}`}`;
}

const enMessages = {
  meta: {
    homeTitle: "PT. AQNESIA MULTI USAHA | Licensed Indonesian P3MI for Taiwan Placement",
    homeDescription:
      "PT. AQNESIA MULTI USAHA is an officially licensed Indonesian Migrant Worker Placement Company (P3MI) specializing in formal industrial and caregiving workforce placements in Taiwan.",
    departuresTitle: "Departures | P3MI - PT. AQNESIA MULTI USAHA",
    departuresDescription:
      "Overview of workforce placement fields, departure dates, and destination locations in Taiwan from PT. AQNESIA MULTI USAHA.",
    newsTitle: "News | P3MI - PT. AQNESIA MULTI USAHA",
    newsDescription:
      "Latest updates on departure batches, Taiwanese industry partner visits, and overseas placement programs from PT. AQNESIA MULTI USAHA.",
    newsNotFoundTitle: "News Not Found | P3MI",
  },
  nav: {
    home: "Home",
    aboutUs: "About Us",
    blog: "Departures",
  },
  hero: {
    headlinePart1: "Excellent Talent,",
    headlinePart2: "for Global",
    headlinePart3: "Opportunities",
    description: "Indonesia Licensed Migrant Worker Placement Company",
    playVideo: "Play video",
    pauseVideo: "Pause video",
  },
  about: {
    badge: "About us",
    title: "Greetings",
    companyName: "PT AQNESIA MULTI USAHA",
    subCardTitle: "LICENSED P3MI PLACEMENT COMPANY",
    subCardBody:
      "Indonesia Licensed Migrant Worker Placement Company (P3MI) dispatching qualified Indonesian workforce to Taiwan.",
    editorialPrefix: "Our company, ",
    editorialMid:
      " as a licensed Indonesian Migrant Worker Placement Company (P3MI), specializes in recruiting and placing qualified human resources in Taiwan across the ",
    editorialProgram1: "Formal Industrial Sector",
    editorialAnd: " and ",
    editorialProgram2: "Caregiving & Welfare Programs",
    editorialSuffix: ".",
    card3:
      "We are committed to providing a reliable supply of pre-screened, work-ready personnel equipped with the skills and readiness that meet your company’s operational requirements in Taiwan.",
    card4:
      "Furthermore, our staff possess extensive experience and professional expertise, managing the entire placement process from candidate selection, official documentation, to ongoing support in Taiwan. We have built a strong track record with partner employers.",
    card5:
      "Going forward, we aim to further strengthen our cooperation with Taiwanese companies and accredited overseas recruitment agencies across mutually beneficial areas to build long-term partnerships in Taiwan.",
  },
  companyProfile: {
    dossier: "CORPORATE DOSSIER",
    title: "Company Profile",
    companyNameLabel: "Company Name",
    establishmentLabel: "Establishment",
    establishmentValue: "4th April 2023",
    directorLabel: "Representative Director",
    licensesHeading: "Official Licenses & Permits",
    licensesSub: "Official P3MI Legalities",
    licensePrefix: "LICENSE",
    primaryBadge: "Primary Legality",
    sip3miTitle: "SIP3MI — Indonesian Migrant Worker Placement License",
    nibTitle: "NIB — Business Identification Number (PT. AQNESIA MULTI USAHA)",
    nibPlaceholder: "[Official NIB Number — Updating]",
    copy: "Copy",
    copied: "Copied",
    copyFailed: "Copy failed",
  },
  partners: {
    titleBold: "Trusted",
    titleRest: " by Leading Employers in Taiwan",
    subtitle:
      "We place Indonesian migrant workers across various sectors in Taiwan, from elderly care to internship programs, with employer partners in Taipei, Taichung, Kaohsiung, and Tainan.",
    onGoingBadge: "On Going",
    onGoingTitle: "Employer & Agency Partner Directory",
    onGoingDesc:
      "Official Taiwanese partner company logos are currently being updated and will appear here once finalized.",
  },
  news: {
    title: "News",
    listTitle: "News & Updates",
    subtitle:
      "Latest updates on departure batches, partner visits, and overseas placement programs.",
    viewAll: "View All News",
    readMore: "Read more",
    readArticle: "Read article",
    emptyTitle: "No news updates published yet.",
    emptyDesc: "Official announcements and placement updates will appear here once available.",
    backHome: "Back to Home",
    home: "Home",
    allNews: "All News",
    moreNews: "More News",
    viewAllArrow: "View All →",
  },
  departures: {
    title: "Departures",
    subtitle:
      "Overview of workforce placement fields, departure dates, and destination locations.",
    viewAll: "View All Departures",
    emptyTitle: "No departure schedules published yet.",
    emptyDesc: "Official placement schedules will appear here once available.",
    backHome: "Back to Home",
  },
  footer: {
    description:
      "Licensed Indonesian Migrant Worker Placement Company (P3MI) specializing in formal industrial and caregiving placements in Taiwan.",
    location: "Surakarta, Central Java, Indonesia",
    connect: "Connect",
    mainOffice: "Main Office",
    openMaps: "Open in Google Maps",
    copyright: "© 2026 PT. AQNESIA MULTI USAHA. All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
  },
};

export type Dictionary = typeof enMessages;

const zhTWMessages: Dictionary = {
  meta: {
    homeTitle: "PT. AQNESIA MULTI USAHA | 印尼政府合法授權海外勞工輸出機構（P3MI）",
    homeDescription:
      "PT. AQNESIA MULTI USAHA 為印尼政府正式核可之海外勞工輸出與派遣機構（P3MI），專責招募並派遣製造業正規移工及照護看護人員赴台灣就業。",
    departuresTitle: "出境派遣實績 | P3MI - PT. AQNESIA MULTI USAHA",
    departuresDescription:
      "印尼移工赴台灣各產業派遣職缺類別、出境梯次日期與派駐地區總覽 — PT. AQNESIA MULTI USAHA。",
    newsTitle: "最新消息 | P3MI - PT. AQNESIA MULTI USAHA",
    newsDescription:
      "PT. AQNESIA MULTI USAHA 最新出境梯次動態、台灣企業合作夥伴參訪與海外人力派遣最新消息。",
    newsNotFoundTitle: "找不到相關消息 | P3MI",
  },
  nav: {
    home: "首頁",
    aboutUs: "關於我們",
    blog: "派遣實績",
  },
  hero: {
    headlinePart1: "嚴選印尼人才，",
    headlinePart2: "連結",
    headlinePart3: "台灣產業未來",
    description: "印尼政府合法授權海外勞工輸出機構（P3MI）",
    playVideo: "播放影片",
    pauseVideo: "暫停影片",
  },
  about: {
    badge: "關於我們",
    title: "企業簡介與致詞",
    companyName: "PT AQNESIA MULTI USAHA",
    subCardTitle: "印尼政府合法授權海外勞工輸出機構（P3MI）",
    subCardBody:
      "持有印尼政府正式核發之合法派遣執照（P3MI），專責派遣具備專業資格的印尼籍人才赴台灣就業。",
    editorialPrefix: "本公司 ",
    editorialMid:
      " 為印尼政府合法核准之海外勞工輸出與派遣機構（P3MI），專精於為台灣雇主招募並派遣優秀印尼人才，服務領域涵蓋 ",
    editorialProgram1: "正規製造業與工業部門",
    editorialAnd: " 及 ",
    editorialProgram2: "社福看護與照護體系",
    editorialSuffix: "。",
    card3:
      "我們承諾穩定提供經過嚴格篩選且具備即戰力的印尼人才，確保每位派遣人員皆具備符合貴公司在台灣營運需求的專業技能與工作準備度。",
    card4:
      "此外，我們的專業團隊擁有豐富實務經驗，全程統籌辦理人員甄選、官方文件認證、簽證申辦至赴台報到與在台後續關懷服務，深受台灣合作雇主信賴。",
    card5:
      "展望未來，我們期盼持續深化與台灣企業及合法仲介夥伴的合作關係，在互利共榮的基礎上拓展多元合作領域，建立穩固且長遠的夥伴關係。",
  },
  companyProfile: {
    dossier: "企業基本資料",
    title: "公司概況",
    companyNameLabel: "公司名稱",
    establishmentLabel: "設立日期",
    establishmentValue: "2023年4月4日",
    directorLabel: "代表董事 / 負責人",
    licensesHeading: "官方核准執照與許可證",
    licensesSub: "P3MI 合法登記資格",
    licensePrefix: "執照",
    primaryBadge: "主要合法執照",
    sip3miTitle: "SIP3MI — 印尼海外移工招募與派遣許可證",
    nibTitle: "NIB — 印尼商業識別號（企業登記證號，PT. AQNESIA MULTI USAHA）",
    nibPlaceholder: "[正式 NIB 編號 — 更新中]",
    copy: "複製",
    copied: "已複製",
    copyFailed: "複製失敗",
  },
  partners: {
    titleBold: "備受信賴",
    titleRest: " 的台灣企業合作夥伴",
    subtitle:
      "我們為台灣各地雇主提供多產業印尼移工派遣服務，涵蓋製造業、機構照護與家庭看護等領域，合作夥伴遍及台北、台中、高雄與台南。",
    onGoingBadge: "合作建置中",
    onGoingTitle: "台灣雇主與合作仲介名錄",
    onGoingDesc:
      "台灣合作企業與仲介機構之正式標誌目前正進行更新作業，完成後將於此處公開展示。",
  },
  news: {
    title: "最新消息",
    listTitle: "最新消息與動態",
    subtitle: "掌握最新出境梯次動態、台灣合作夥伴參訪與海外就業派遣資訊。",
    viewAll: "查看全部消息",
    readMore: "閱讀全文",
    readArticle: "查看內容",
    emptyTitle: "目前尚未發布最新消息。",
    emptyDesc: "官方公告與最新派遣資訊將於更新後顯示於此。",
    backHome: "返回首頁",
    home: "首頁",
    allNews: "所有消息",
    moreNews: "更多消息",
    viewAllArrow: "查看全部 →",
  },
  departures: {
    title: "出境派遣實績",
    subtitle: "印尼移工派遣職缺類別、出境日期與台灣派駐地點總覽。",
    viewAll: "查看全部派遣",
    emptyTitle: "目前尚未公布出境派遣紀錄。",
    emptyDesc: "正式派遣梯次與職缺資訊將於更新後顯示於此。",
    backHome: "返回首頁",
  },
  footer: {
    description:
      "印尼政府合法授權海外勞工輸出機構（P3MI），專責提供製造業正規移工及照護看護人才赴台派遣服務。",
    location: "印尼中爪哇省 梭羅市（Surakarta）",
    connect: "聯絡我們",
    mainOffice: "總公司地址",
    openMaps: "於 Google 地圖開啟",
    copyright: "© 2026 PT. AQNESIA MULTI USAHA 版權所有。",
    privacy: "隱私權政策",
    terms: "服務條款",
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return locale === "zh-TW" ? zhTWMessages : enMessages;
}
