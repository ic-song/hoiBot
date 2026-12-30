const testRoom = "팻 테스트방";
const room90 = "호이월드 GM 관리자방";
const room91 = "통합스텝";
const room92 = "서버관리자";

// 크리티컬 정보
const BASE_CRIT_DAMAGE_MULTIPLIER = 1.7; // 크리티컬 데미지
const PET_SKILL_MAX_EQUIP_SLOT = 30;
const GLOBAL_CONFIG = {
    howolGift: { ribbon: "리본🎀", dailyRibbon: 5, weeklyRibbon: 15, premiumRibbon: 1 },
    petChallenge: { enabled: true, weekdays: ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"] },
    monsterSlot: {"regions":[{"name":"🌲 고블린 숲","minimum":0},{"name":"⛏️ 폐광 동굴","minimum":3000000},{"name":"🌿 늪지 유적","minimum":5000000},{"name":"🏜️ 사막 왕릉","minimum":10000000},{"name":"❄️ 얼어붙은 협곡","minimum":20000000},{"name":"🌋 화산 요새","minimum":35000000},{"name":"🏚️ 망령의 성","minimum":50000000},{"name":"🌊 심해 신전","minimum":75000000},{"name":"☁️ 천공 성채","minimum":100000000},{"name":"🔥 마계 전초기지","minimum":150000000},{"name":"🌀 혼돈의 왕좌","minimum":300000000},{"name":"⚙️ 태엽 도시","minimum":400000000},{"name":"🪞 거울 미궁","minimum":500000000},{"name":"🎭 악몽 극장","minimum":1000000000},{"name":"🌻 황금 정원","minimum":1500000000},{"name":"🌙 달의 궁전","minimum":2000000000},{"name":"🌠 별똥별 평원","minimum":3000000000},{"name":"⏳ 시간의 균열","minimum":4000000000},{"name":"⚖️ 신들의 심판장","minimum":5000000000}],"pointStep":3,"pointScale":10,"experienceStart":100,"experienceStep":5,"experienceScale":100,"premiumHeader":"👑호이패스 프리미엄👑\n"}, // Main과 같은 슬롯 입장·배율 표시 기준

    adventureGem: { // Main과 같은 보석 원본·집계 캐시 검증 설정
        accountPrefix: "adventureGemAccount_", charmStep: 10000,
        cachePrefix: "hoiBot.adventureGem.summary.", revisionPrefix: "hoiBot.adventureGem.revision.",
        grades: [
            { name: "하급", min: 300000, max: 500000 }, { name: "중급", min: 600000, max: 900000 },
            { name: "상급", min: 1000000, max: 1500000 }, { name: "최상급", min: 1800000, max: 2800000 },
            { name: "초월", min: 3500000, max: 5500000 }, { name: "창세", min: 7000000, max: 10000000 },
            { name: "🌌창조", min: 14000000, max: 20000000 }
        ]
    },

    guildWar: { lordTaxRate: 20 },
    adventurePublication: { pendingName: "adventureGrowthPending.json" },
    monsterSlotExpansion: [ // MAIN의 이동 번호 20~55의 표시 기준
        { name: "🍄 포자 골짜기", minimum: 1500000, pointRate: 4500, expRate: 10250 },
        { name: "💎 수정 갱도", minimum: 4000000, pointRate: 7500, expRate: 10750 },
        { name: "🏞️ 메마른 협곡", minimum: 7500000, pointRate: 10500, expRate: 11250 },
        { name: "🏺 황혼 사원", minimum: 15000000, pointRate: 13500, expRate: 11750 },
        { name: "🧊 서리 동굴", minimum: 27500000, pointRate: 16500, expRate: 12250 },
        { name: "🪨 흑요석 성벽", minimum: 42500000, pointRate: 19500, expRate: 12750 },
        { name: "🕯️ 잊힌 수도원", minimum: 62500000, pointRate: 22500, expRate: 13250 },
        { name: "🪸 산호 왕궁", minimum: 87500000, pointRate: 25500, expRate: 13750 },
        { name: "🌩️ 뇌운 요새", minimum: 125000000, pointRate: 28500, expRate: 14250 },
        { name: "🚪 심연 관문", minimum: 225000000, pointRate: 31500, expRate: 14750 },
        { name: "🔩 폐기된 공장", minimum: 350000000, pointRate: 34500, expRate: 15250 },
        { name: "🧩 환영 공방", minimum: 450000000, pointRate: 37500, expRate: 15750 },
        { name: "🌒 뒤틀린 꿈길", minimum: 750000000, pointRate: 40500, expRate: 16250 },
        { name: "🌹 가시 장미궁", minimum: 1250000000, pointRate: 43500, expRate: 16750 },
        { name: "✨ 별빛 호수", minimum: 1750000000, pointRate: 46500, expRate: 17250 },
        { name: "🌌 은하 나루", minimum: 2500000000, pointRate: 49500, expRate: 17750 },
        { name: "💫 운석 분지", minimum: 3500000000, pointRate: 52500, expRate: 18250 },
        { name: "🏛️ 운명의 회랑", minimum: 4500000000, pointRate: 55500, expRate: 18750 },
        { name: "🫧 유리 정원", minimum: 600000000, pointRate: 39600, expRate: 16100 },
        { name: "🪞 거울 회랑", minimum: 700000000, pointRate: 40200, expRate: 16200 },
        { name: "🌫️ 그림자 골목", minimum: 800000000, pointRate: 40800, expRate: 16300 },
        { name: "🕸️ 저주 무대", minimum: 900000000, pointRate: 41400, expRate: 16400 },
        { name: "🎟️ 가면 거리", minimum: 1100000000, pointRate: 42600, expRate: 16600 },
        { name: "🕯️ 잿빛 저택", minimum: 1200000000, pointRate: 43200, expRate: 16700 },
        { name: "🥀 검은 온실", minimum: 1300000000, pointRate: 43800, expRate: 16800 },
        { name: "🌿 덩굴 미로", minimum: 1400000000, pointRate: 44400, expRate: 16900 },
        { name: "🌾 황금 들판", minimum: 1600000000, pointRate: 45600, expRate: 17100 },
        { name: "✨ 빛의 성역", minimum: 1700000000, pointRate: 46200, expRate: 17200 },
        { name: "🌙 초승달 언덕", minimum: 1800000000, pointRate: 46800, expRate: 17300 },
        { name: "🪷 월광 연못", minimum: 1900000000, pointRate: 47400, expRate: 17400 },
        { name: "🌉 별빛 다리", minimum: 2250000000, pointRate: 48750, expRate: 17625 },
        { name: "🌌 성운 관측소", minimum: 2750000000, pointRate: 50250, expRate: 17875 },
        { name: "☄️ 혜성 협곡", minimum: 3250000000, pointRate: 51750, expRate: 18125 },
        { name: "🕳️ 시공 동굴", minimum: 3750000000, pointRate: 53250, expRate: 18375 },
        { name: "🧭 잊힌 시간탑", minimum: 4250000000, pointRate: 54750, expRate: 18625 },
        { name: "⚖️ 심판의 문", minimum: 4750000000, pointRate: 56250, expRate: 18875 }
    ],
    monsterSlotStorage: { fileName: "monsterSlot.json", pendingName: "monsterSlotPending.json" },
    monsterSlotCodex: { effectScoreBase: 27500, totalScore: 41250 },
    guildCombatItems: {
        maxSafe: 9007199254740991,
        items: [
            {"name":"기습공격권🔥(10%)","legacy":"영지기습공격권🔥(10%)","reward":5000000,"rewardLabel":"500만"},
            {"name":"기습공격권🔥(40%)","legacy":"영지기습공격권🔥(40%)","reward":10000000,"rewardLabel":"1,000만"},
            {"name":"절대방어권🛡(20%)","legacy":"영지절대방어권🛡(20%)","reward":5000000,"rewardLabel":"500만"},
            {"name":"절대방어권🛡(50%)","legacy":"영지절대방어권🛡(50%)","reward":10000000,"rewardLabel":"1,000만"}
        ]
    },
    petHomeFloor: { perMode: 110000, maxSafe: 9007199254740991 },
    adventureStats: {
        maxStage: 100,
        maxSafe: 9007199254740991,
        trees: [
            {
                key: "strength",
                name: "힘",
                emoji: "💪",
                icon: "⚔️",
                effect: "캐슬 보너스",
                rewards: [0.6,1.2,2.3,3.4,4.5,5.6,6.7,7.8,8.9,11,11.5,12,12.5,13,13.5,14,14.5,15,15.5,16,16.5,17,17.5,18,18.5,19,19.5,20,20.5,21,21.1,21.2,21.3,21.4,21.5,21.6,21.7,21.8,21.9,22,22.1,22.2,22.3,22.4,22.5,22.6,22.7,22.8,22.9,23,23.1,23.2,23.3,23.4,23.5,23.6,23.7,23.8,23.9,24,24.1,24.2,24.3,24.4,24.5,24.6,24.7,24.8,24.9,25,25.1,25.2,25.3,25.4,25.5,25.6,25.7,25.8,25.9,26,26.1,26.2,26.3,26.4,26.5,26.6,26.7,26.8,26.9,27,27.1,27.2,27.3,27.4,27.5,27.6,27.7,27.8,27.9,28]
            },
            {
                key: "focus",
                name: "집중",
                emoji: "🎯",
                icon: "👾",
                effect: "레이드 보너스",
                rewards: [0.9,1.8,3.45,5.1,6.75,8.4,10.05,11.7,13.35,16.5,17.25,18,18.75,19.5,20.25,21,21.75,22.5,23.25,24,24.75,25.5,26.25,27,27.75,28.5,29.25,30,30.75,31.5,31.65,31.8,31.95,32.1,32.25,32.4,32.55,32.7,32.85,33,33.15,33.3,33.45,33.6,33.75,33.9,34.05,34.2,34.35,34.5,34.65,34.8,34.95,35.1,35.25,35.4,35.55,35.7,35.85,36,36.15,36.3,36.45,36.6,36.75,36.9,37.05,37.2,37.35,37.5,37.65,37.8,37.95,38.1,38.25,38.4,38.55,38.7,38.85,39,39.15,39.3,39.45,39.6,39.75,39.9,40.05,40.2,40.35,40.5,40.65,40.8,40.95,41.1,41.25,41.4,41.55,41.7,41.85,42]
            },
            {
                key: "bond",
                name: "교감",
                emoji: "🐾",
                icon: "⭐",
                effect: "펫강화",
                rewards: [1,2,3,4,5,6,7,8,9,10,11,11,12,12,13,13,14,14,15,15,16,16,17,17,18,18,19,19,20,20,21,21,21,21,21,22,22,22,22,22,23,23,23,23,23,24,24,24,24,24,25,25,25,25,25,26,26,26,26,26,27,27,27,27,27,28,28,28,28,28,29,29,29,29,29,30,30,30,30,30,31,31,31,31,31,32,32,32,32,32,33,33,33,33,33,34,34,34,34,34]
            }
        ]
    },
    storage: { pendingHeaderThresholdBytes: 262144, pendingHeaderChars: 512 },
    howolDrama: { pendingName: "howolDramaPending.json" },
    halloween: {"stateName":"halloweenEvent.json","pendingName":"halloweenPending.json","accountPrefix":"halloweenAccount_","decoration":"_🎃👻🍬","banner":"🎃👻🍬🎃👻🍬🎃👻🍬🎃👻","roomCount":3,"placeCount":45,"rewardVersion":4,"expandedRoomCount":5,"previousRoomCount":3,"previousPlaceCount":35,"legacyRoomCount":5,"legacyPlaceCount":12}, // Main과 같은 이벤트 표시·진행 원본 검증 설정
    gmEducation: { curriculum: 2, previousLessonOrder: [1, 2, 4, 3, 13, 14, 5, 6, 15, 7, 8, 11, 9, 16, 10, 12], version: 1, fileName: "gmEducation.json", pendingName: "gmEducationPending.json", chapterCount: 16 },
    infoCommands: [
        "/정보", "/포인트", "ㅍㅍㅍ", "/레벨", "/내정보", "/내정보 매력", "/타이틀목록", "/펫타이틀목록",
        "/출석목록", "/상점", "/미니펫대전순위", "/미니펫대전승률", "/미니펫승률순위", "/펫강순위",
        "/누좋순위", "/영주수익순위", "/반지순위", "/종합순위", "ㅈㅈㅈ", "/서버순위", "/티어순위",
        "/티어확인", "/펫상태", "/미니펫통계", "/펫정보", "/ㅎ", "ㅁㅁㅁ", "/펫매력순위",
        "/캐슬매력순위", "/레이드매력순위", "/시련의탑순위", "/가구통계", "/서버확인", "/서버통계",
        "/펫주인", "/포인트확인", "/캐슬전적", "/캐슬대전순위"
    ],
    manualReset: { commands: ["/댓글초기화","/피드초기화","/펫홈방문초기화","/좋아홈초기화","/인형전체초기화","/서버대전전체초기화","/펫무쌍전체초기화","/캐슬대전초기화","/캐슬대전횟수리셋","/캐슬초기화","/영주수익순위초기화","/펀치순위초기화","/펫탐험전체전적초기화","/시련의탑시즌초기화","/길드전체초기화","/길드영지초기화","/길드게시판초기화","/공헌구매초기화","/다이아전체초기화","/레벨초기화","/좋아리셋","/주간횟수초기화","/미니펫컬렉션초기화","/펜던트장착초기화","/미가입출첵서버초기화","/관리자순위초기화","/인증초기화","/마스터초기화@@@","/피드전체삭제","/글자수전체정리","/필터데이터정리","/데이터정리","/경매초기화","/계삭진행","/계정잠수삭제"] }, // 초기화·운영 정리는 Main에서만 처리
    petHomeVillage: { materialsPerLevel: 10, areaPerLevel: 10, grandPercent: 10, royalPercent: 20, arcanaPercent: 30, astraPercent: 50, maxRegister: 10, confirmationTimeoutMs: 60000, dreamSkillName: "느그 집 마련의 꿈", dreamPercent: 10, royalSkillPerMode: 150000, arcanaSkillPerMode: 500000 }, // 별채 성장·확인 설정
    messageFilter: { sharedPrefix: "hoibot.messageFilter." }, // Main과 같은 환경별 필터 메모리 공유 키
    doll: { paths: { catalog: "dollCatalog.json", index: "dollIndex.json", shardPrefix: "dollRecords_" }, shardCount: 16, specialMultiplier: 2,
        legacyCatalog: { prefixHashes: { 1000: "e7420001cce268958d0e3838079d4889cbfdfb19946f9adc1fb163fa9fe5a0b1", 1344: "7155ce4c68f77127e49d195b0c7a4c58a359c6a168a51da4b10ed96473abbf1f" }, extensionStart: 1000,
            // data/dollCatalog.json의 D1001~D1876 등급과 스페셜 여부. 일반 0~9, 스페셜 a~j.
            extensionGrades: "3333333333444444444444444444445555555555555555555566666666666666666666777777777788888888889900000000" +
			"0000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111122222222" +
			"2222222222222222222222333333333333333333333333333333444444444444444444445555555555555555555566666666" +
			"6666666666667777777777888888888899abcdefghij00000000000000000000000000000000000000000000000000000000" +
			"0000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111" +
			"1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111" +
			"1111222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222444444" +
			"44444444444444555555555555555555556666666666666666666677777777777777777777788888888888aaaaaaaaabbbbb" +
			"bbbbcccccccccdddddddddeeeeeeeeefffffffffggggggggghhhhhhhhhiiiiiiiiijjjjjjjjj" },
        charm: [2500,5000,15000,30000,125000,250000,650000,1250000,2500000,10000000], boxes: { itemNames: ["일반인형상자⚪(/인형상자오픈일반 숫자)", "고급인형상자🟢(/인형상자오픈고급 숫자)", "희귀인형상자🔵(/인형상자오픈희귀 숫자)", "영웅인형상자🟣(/인형상자오픈영웅 숫자)", "전설인형상자🟡(/인형상자오픈전설 숫자)", "신화인형상자🔴(/인형상자오픈신화 숫자)", "초월인형상자🌌(/인형상자오픈초월 숫자)", "창세인형상자🌠(/인형상자오픈창세 숫자)", "창조인형상자👑(/인형상자오픈창조 숫자)", "엘리트인형상자✡️(/인형상자오픈엘리트 숫자)"] } }, // MAIN과 동일한 인형상자 아이템명·사용법
    adventureQuest: { historyPendingName: "adventureQuestHistoryPending.json", infoReceiptDir: "adventureQuestInfoReceipts/" },
    serverRaid: { commands: { additionalExact: ["/정보", "/포인트", "ㅍㅍㅍ", "/펫정보"] } }, // Info에서 처리하는 추가 허용 명령
	pointShop: { vacantTaxRate: 5, limits: { maxPurchaseQuantity: 9999 } }, // 포인트 상점 기본 세율·1회 구매 한도
	permissions: { // 서버관리자방과 동일한 권한을 허용할 추가 운영방
		additionalServerAdminRooms: ["원탁의 호월", "호이월드 GM 관리자방", "주문기록방"],
		orderLogRoom: "주문기록방"
	},
	levelCards: [
        "https://hoi-world.netlify.app/album/a000/", "https://hoi-world.netlify.app/album/a001/", "https://hoi-world.netlify.app/album/a002/", "https://hoi-world.netlify.app/album/a003/",
        "https://hoi-world.netlify.app/album/a004/", "https://hoi-world.netlify.app/album/a005/", "https://hoi-world.netlify.app/album/a006/", "https://hoi-world.netlify.app/album/a007/",
        "https://hoi-world.netlify.app/album/a008/", "https://hoi-world.netlify.app/album/a009/", "https://hoi-world.netlify.app/album/a010/", "https://hoi-world.netlify.app/album/a011/",
        "https://hoi-world.netlify.app/album/a012/", "https://hoi-world.netlify.app/album/a013/", "https://hoi-world.netlify.app/album/a014/", "https://hoi-world.netlify.app/album/a015/",
        "https://hoi-world.netlify.app/album/a016/", "https://hoi-world.netlify.app/album/a017/", "https://hoi-world.netlify.app/album/a018/", "https://hoi-world.netlify.app/album/a019/",
        "https://hoi-world.netlify.app/album/a020/", "https://hoi-world.netlify.app/album/a021/", "https://hoi-world.netlify.app/album/a022/", "https://hoi-world.netlify.app/album/a023/",
        "https://hoi-world.netlify.app/album/a024/", "https://hoi-world.netlify.app/album/a025/", "https://hoi-world.netlify.app/album/a026/", "https://hoi-world.netlify.app/album/a027/",
        "https://hoi-world.netlify.app/album/a028/", "https://hoi-world.netlify.app/album/a029/", "https://hoi-world.netlify.app/album/a030/", "https://hoi-world.netlify.app/album/a031/",
        "https://hoi-world.netlify.app/album/a032/", "https://hoi-world.netlify.app/album/a033/", "https://hoi-world.netlify.app/album/a034/", "https://hoi-world.netlify.app/album/a035/",
        "https://hoi-world.netlify.app/album/a036/", "https://hoi-world.netlify.app/album/a037/", "https://hoi-world.netlify.app/album/a038/", "https://hoi-world.netlify.app/album/a039/",
        "https://hoi-world.netlify.app/album/a040/", "https://hoi-world.netlify.app/album/a041/", "https://hoi-world.netlify.app/album/a042/", "https://hoi-world.netlify.app/album/a043/",
        "https://hoi-world.netlify.app/album/a044/", "https://hoi-world.netlify.app/album/a045/", "https://hoi-world.netlify.app/album/a046/", "https://hoi-world.netlify.app/album/a047/",
        "https://hoi-world.netlify.app/album/a048/", "https://hoi-world.netlify.app/album/a049/", "https://hoi-world.netlify.app/album/a050/", "https://hoi-world.netlify.app/album/a051/",
        "https://hoi-world.netlify.app/album/a052/", "https://hoi-world.netlify.app/album/a053/", "https://hoi-world.netlify.app/album/a054/", "https://hoi-world.netlify.app/album/a055/",
        "https://hoi-world.netlify.app/album/a056/", "https://hoi-world.netlify.app/album/a057/", "https://hoi-world.netlify.app/album/a058/", "https://hoi-world.netlify.app/album/a059/",
        "https://hoi-world.netlify.app/album/a060/", "https://hoi-world.netlify.app/album/a061/", "https://hoi-world.netlify.app/album/a062/", "https://hoi-world.netlify.app/album/a063/",
        "https://hoi-world.netlify.app/album/a064/", "https://hoi-world.netlify.app/album/a065/", "https://hoi-world.netlify.app/album/a066/", "https://hoi-world.netlify.app/album/a067/",
        "https://hoi-world.netlify.app/album/a068/", "https://hoi-world.netlify.app/album/a069/", "https://hoi-world.netlify.app/album/a070/", "https://hoi-world.netlify.app/album/a071/",
        "https://hoi-world.netlify.app/album/a072/", "https://hoi-world.netlify.app/album/a073/", "https://hoi-world.netlify.app/album/a074/", "https://hoi-world.netlify.app/album/a075/",
        "https://hoi-world.netlify.app/album/a076/", "https://hoi-world.netlify.app/album/a077/", "https://hoi-world.netlify.app/album/a078/", "https://hoi-world.netlify.app/album/a079/",
        "https://hoi-world.netlify.app/album/a080/", "https://hoi-world.netlify.app/album/a081/", "https://hoi-world.netlify.app/album/a082/", "https://hoi-world.netlify.app/album/a083/",
        "https://hoi-world.netlify.app/album/a084/", "https://hoi-world.netlify.app/album/a085/", "https://hoi-world.netlify.app/album/a086/", "https://hoi-world.netlify.app/album/a087/",
        "https://hoi-world.netlify.app/album/a088/", "https://hoi-world.netlify.app/album/a089/", "https://hoi-world.netlify.app/album/a090/", "https://hoi-world.netlify.app/album/a091/",
        "https://hoi-world.netlify.app/album/a092/", "https://hoi-world.netlify.app/album/a093/", "https://hoi-world.netlify.app/album/a094/", "https://hoi-world.netlify.app/album/a095/",
        "https://hoi-world.netlify.app/album/a096/", "https://hoi-world.netlify.app/album/a097/", "https://hoi-world.netlify.app/album/a098/", "https://hoi-world.netlify.app/album/a099/",
        "https://hoi-world.netlify.app/album/a100/"
	],
	level: { // 모험가 레벨 표시 설정
		expBase: 1000,
		expPerLevel: 1000,
		baseCharmPercent: 0.15,
		normalPromotionPercent: 0.5,
		majorPromotionPercent: 5,
		boosterName: "호월신의 가호✨ (경험치 3배)",
		titles: [
			"🥾 견습 모험가", "🧭 길을 찾는 모험가", "🌲 숲길의 모험가", "⛰️ 산맥의 모험가", "🧭 숙련 모험가",
			"🏺 유적 탐험가", "🗺️ 비경 탐험가", "🎒 노련한 모험가", "⚔️ 베테랑 모험가", "🏆🛡️ 정예 모험가",
			"🚩 국경의 개척자", "🏜️ 황야의 개척자", "⛰️ 협곡의 개척자", "🐪 사막의 개척자", "⛵ 대양의 탐험가",
			"❄️ 극지의 탐험가", "🏝️ 신대륙의 발견자", "🔭 미지의 개척자", "🗺️ 대륙의 길잡이", "🏆🏅 위대한 모험가",
			"🛡️ 왕국의 구원자", "🏛️ 잊힌 도시의 발견자", "🏰 고대 왕국의 탐험가", "🐉 용의 계곡을 넘은 자", "🚩 금지된 땅의 개척자",
			"🏺 잃어버린 역사의 추적자", "🗝️ 대륙의 비밀을 푼 자", "⚔️ 영웅의 길을 이은 자", "🌟 살아 있는 전설", "🏆📜 전설의 모험가",
			"🔍 신화의 흔적을 찾는 자", "🔓 고대의 봉인을 푼 자", "🗿 거인의 땅을 누빈 자", "🌳 정령의 숲을 지난 자", "🏝️ 환상의 섬을 찾은 자",
			"☁️ 천공의 문을 연 자", "🌠 별의 유적을 찾은 자", "🔱 신들의 길을 걸은 자", "📖 신화에 이름을 새긴 자", "🏆🔱 신화의 모험가",
			"🔥 불꽃의 시련을 넘은 자", "🧊 얼음의 시련을 넘은 자", "🌪️ 폭풍의 시련을 넘은 자", "🌑 심연의 시련을 넘은 자", "💀 죽음의 경계를 넘은 자",
			"🕯️ 망각의 길에서 돌아온 자", "🏮 영혼의 등불을 밝힌 자", "💍 영원한 서약의 모험가", "🔥 꺼지지 않는 전설", "🏆🔥 불멸의 모험가",
			"💪 한계에 도전한 모험가", "🌍 대지의 경계를 넘은 자", "🌊 바다의 끝에 닿은 자", "☁️ 하늘의 끝에 닿은 자", "🌐 세계의 끝을 본 자",
			"✨ 별빛의 길을 연 자", "🌌 별바다의 항해자", "🌌 은하의 탐험가", "💫 세계의 경계를 넘은 자", "🏆💠 초월의 모험가",
			"⚡ 균열의 탐험가", "🌗 이면세계의 발견자", "🪞 거울세계의 개척자", "🌙 몽환세계의 개척자", "🌑 공허의 항해자",
			"🚪 차원의 문을 연 자", "🔗 차원의 길을 잇는 자", "🌐 수많은 세계를 걸은 자", "🗺️ 차원지도의 기록자", "🏆🌀 차원의 개척자",
			"⌛ 시간의 흔적을 좇는 자", "📜 잊힌 시대의 탐험가", "🕰️ 과거의 문을 연 자", "🔮 미래의 길을 찾은 자", "🌊 시간의 바다를 건넌 자",
			"⏱️ 멈춘 시간을 깨운 자", "🌀 시간의 미궁을 벗어난 자", "🔗 시대와 시대를 잇는 자", "💫 시공의 경계를 넘은 자", "🏆⏳ 시공의 개척자",
			"🧵 운명의 실을 좇는 자", "📖 세계의 기억을 읽는 자", "🏛️ 최초의 문명을 찾은 자", "🌟 별의 탄생을 지켜본 자", "💎 창세의 흔적을 찾은 자",
			"🗿 태고의 비밀을 푼 자", "🌱 근원의 길을 걸은 자", "🚪 시작의 문을 연 자", "🌅 태초의 빛에 닿은 자", "🏆🌅 태초의 개척자",
			"🔭 미지의 끝에 선 자", "🌌 세계 너머의 탐험가", "✨ 가능성의 길을 여는 자", "🧭 끝없는 길의 개척자", "♾️ 무한의 바다를 건넌 자",
			"⌛ 영원을 여행하는 자", "🌠 운명 너머를 걷는 자", "📖 새로운 신화를 쓰는 자", "💠 모든 경계 너머의 모험가", "🏆👑 끝없는 모험의 주인"
		]
	},
	authorityBadge: { // 권한 명단에 따른 출력 뱃지
		master: "[🎮호월GM]",
		admin: "[🎖호월관리자]"
	},
	serverRanking: { // 종합순위에 표시하는 10개 논리 서버
		labels: ["호이서버1[30]", "호이서버2[2030]", "호이서버3[3040]", "호이서버4[3040]", "호이서버5[2030]", "호이서버6[30]", "호이서버7[2030]", "벨라서버1[2030]", "벨라서버2[30]", "호이월드 커뮤니티"]
	},
	serverTransfer: { // 기존 서버이동권의 상점 안내
		itemName: "서버이동권🖱[호이서버 전용](/서버변경 서버이름)",
		description: "호이서버1~7 및 호이월드 커뮤니티로 변경할 수 있습니다."
	},
	serverMemberList: { // 서버통계의 원래 소속값으로 조회 가능한 과거·운영 서버 표기
		additionalKnownNames: ["호이서버1-2[30]", "호이서버6[2030]", "호이월드 운영진[GM]"]
	},
	display: { // 화면 표시 설정
		changeLogMax: 10 // 최근 수정 이력 표시 개수
	},
	supportPass: { // 호이패스 프리미엄 표시·혜택 설정
		premium: {
			skillSlotBonus: 7,
			cubeOptionBonusPercent: 3,
			questDiamondBoxCount: 5,
			questExperienceReward: 50
		}
	},
	daily: { // 일일 콘텐츠 진행 설정
		trialTowerMax: 5, // 시련의탑 하루 최대 횟수
		castleBattleMax: 5, // 캐슬대전 하루 최대 횟수
		castleBattleFree: 1, // 캐슬대전 무료 횟수
		miniPetBattleMax: 5, // 미니펫대전 하루 최대 횟수
		miniPetBattleFree: 1, // 미니펫대전 무료 횟수
		weeklyExploreMax: 100, // 주간 펫탐험 정산 목표
		weeklyQuestMax: 7, // 주간 일반 일퀘 보상 수령 목표
		passPetHomeCommentMax: 1, // 패스 전용 펫홈 댓글 일퀘 횟수
		passFeedPostMax: 1, // 패스 전용 피드 작성 일퀘 횟수
		passHeartGiveMax: 1, // 패스 전용 마음 주기 일퀘 목표
		passDollDrawMax: 1, // 패스 전용 정상 인형뽑기 일퀘 목표
		passHomeAlertOpenMax: 1, // 패스 전용 홈알림 열기 일퀘 횟수
		passDailyPointBoxReward: 2, // 패스 전용 일퀘 1억 포인트상자 보상 수량
		questTargets: { tower: 5, castle: 5, mini: 5 }, // 콘텐츠 횟수와 별도인 일반 일퀘 목표
		dailyQuestDollTicketReward: 1, // 일반 일퀘 인형 이용권 보상
		dailyQuestDungeonTicketReward: 1, // 일반 일퀘 펫던전 입장권 보상
		dailyQuestExperienceReward: 200, // 일반 일일퀘스트 경험치 보상
		weeklyDrawTickets: 10,
		weeklyQuestExperienceReward: 1000 // 주간퀘스트 경험치 보상
	},
	command: { // 명령어 입력/실행 설정
		batchUseMax: 10 // 티켓/횟수형 명령어 1회 최대 사용 횟수
	},
	miniPet: { // 미니펫 시스템 설정
		robberyHistory: { pendingName: "miniPetRobberyPending.json" },
		battleBagMin: 5, // 미니펫대전 최소 가방 보유 수
		battleBagMax: 13, // 미니펫대전 최대 가방 보유 수
		cleanupTriggerCount: 13, // 미니펫 가방 정리 대상 기준
		cleanupKeepCount: 12 // 미니펫 가방 정리 후 유지 수
	},
	pet: { // 펫 성장 설정
		evolutionRequiredExp: 10, // 알 진화 필요 매력치
		totalCharmPerUpgrade: 1000 // 종합매력 계산 시 펫강화 1강당 반영 매력
	},
	pendant: { // 펜던트 시스템 설정
		maxUpgrade: 40,
		promotionCharmPerLevel: 10000000 // 승급 1단계당 종합매력
	},
	happyFoundation: { // 호이행복재단 설정
		transferFeeMax: 16 // 이체 수수료 최대 설정값
	},
	titleGift: { // 타이틀 선물 설정
		itemName: "타이틀선물권💝(/타이틀선물 닉네임 내용)",
		maxLength: 30 // 타이틀 선물 내용 최대 길이
	},
	petSkill: { // 펫스킬 시스템 설정
		slots: { maxCount: 100, introBonus: 3, intimacyLevelsPerSlot: 100 },
		miniPetSupportCharmRate: 0.5, // 등급 조건부 스킬의 보조 슬롯 반영률
		bookItemName: "펫스킬북📙(/펫스킬오픈)",
		oldTraitBookItemName: "펫특성뽑기권🃏(/특성오픈)",
		unbindItemName: "펫스킬소멸권🧙‍♂️(/펫스킬소멸 번호)",
		charmSkills: {
			"전설의 몽둥이": { raidExp: 500000, castleExp: 500000 },
			"청룡언월도": { raidExp: 1000000, castleExp: 1000000 },
			"엘리트 박사": { raidExp: 1500000, castleExp: 1500000, condition: "eliteMiniPet" },
			"창조림": { raidExp: 500000, castleExp: 500000, condition: "creationMiniPet" },
			"오딘의 뿅망치": { raidExp: 2000000, castleExp: 2000000 },
			"망작귀의 지팡이": { raidExp: 2000000, castleExp: 2000000 },
			"삼성전자": { raidExp: 3000000, castleExp: 3000000 },
			"강철왁뿌볼": { raidExp: 1000000, castleExp: 1000000 },
			"장미칼": { raidExp: 500000, castleExp: 500000 },
			"엑스칼리버": { raidExp: 1000000, castleExp: 1000000 },
			"사신의 낫": { raidExp: 500000, castleExp: 500000 },
			"아르카나 하우스": { raidExp: 500000, castleExp: 500000, condition: "arcanaFurniture" },
			"큐피드의 활": { raidExp: 250000, castleExp: 250000 },
			"도깨비 방망이": { raidExp: 100000, castleExp: 100000 },
			"낡은 목검": { raidExp: 50000, castleExp: 50000 },
			"레이드정복자": { raidExp: 7000000 },
			"호월토벌대": { raidExp: 3000000 },
			"레이드돌격대": { raidExp: 2000000 },
			"레이드타격대": { raidExp: 1000000 }
		}
	},
	starterRecovery: { // 퀘스트 경로 스타터팩 중복 지급 회수 기준
		points: 30000000000,
		boosters: 1000,
		items: [
			["전설의 돌맹이🗿", 50],
			["미니펫뽑기🐹(/미니펫오픈)", 10],
			["펫스윗홈인테리어샵🖼️(/샵오픈)", 8],
			["펫 강화석⭐", 3000],
			["양념치킨🐔", 700],
			["경찰과 도둑🚨(/삐뽀삐뽀)", 50],
			["돌멩이🪨", 30000],
			["미니펫대전리셋권🐹", 900],
			["캐슬대전리셋권🐶", 900],
			["시련의탑리셋권😈", 500],
			["펫던전 입장권🌋", 100],
			["레이드타격대인장👑(+600👾)", 10],
			["잡템상자☠", 100],
			["펫스킬북📙(/펫스킬오픈)", 3],
			["탐험확률UP🗻(50%)", 200],
			["땅문서📜", 20],
			["펫 이름변경권🎫", 3]
		]
	},
	guildContributionCube: { // 길드공헌 큐브 조회 설정
		options: {
			"1": { key: "castle", maxUnits: 700 },
			"2": { key: "raid", maxUnits: 700 }
		}
	},
	freeMarket: { // 자유시장 설정
		memberTicketItemName: "자유시장회원권🏪"
	},
	sealedVault: { // 호이의 봉인금고 아이템명 설정
		vaultItemName: "호이의 봉인금고🔒(/봉인금고오픈 숫자)",
		keyItemName: "해방의 열쇠🗝️(/봉인금고오픈 숫자)"
	},
	carrotRetirement: { itemNames: ["황금당근🌕", "황금당근🌕(/황금당근오픈 숫자)", "달토끼의 달빛꾸러미🐰[소]", "달토끼의 보름달꾸러미🐰[중]", "달토끼의 황금달꾸러미🐰[대]", "달토끼의 달궁보물꾸러미🐰[특대]", "🐰달토끼 당근주머니〈소〉", "🐰달토끼 당근바구니〈중〉", "🐰달토끼 당근수레〈대〉", "달토끼의 선물🐰", "달토끼의 프리미엄 선물🐰", "달토끼도파민패키지🐰", "달토끼 당근주머니〈소중대〉(황금당근 1060개)+호월신의 가호 1000개"] },
	items: { // 공통 아이템명 설정
		carrotName: "🥕당근이세요?",
		carrotThermometerName: "🌡️당근온도기(/온도 아이디)",
		pendantOpenTicketName: "펜던트뽑기💎(/펜던트오픈)",
		pendantEnhanceStoneName: "펜던트 강화석📿",
		pendantRestoreStoneName: "펜던트 복원석🔷",
		pendantUnbindItemName: "펜던트귀속해제💎(/펜던트해제)"
	}
};
//랭크.txt 로드, 오류로그 세이브용
var sdcard = android.os.Environment.getExternalStorageDirectory().getAbsolutePath();
var gmEducationInfoCache = {};
const DATA_ROOT_PATH = "/sdcard/호이랜드/";
const DEV_DATA_ROOT_PATH = "/sdcard/호이랜드_dev/";
var folder = new java.io.File(sdcard, "호이랜드");
//member.json 로드용
const filePath = "/sdcard/호이랜드/member.json";
const errorLogPath = "/sdcard/호이랜드/errorLog.json";
const castleBattlePath = "/sdcard/호이랜드/castleBattle2.json";
const memberTitlePath = "/sdcard/호이랜드/member_title.json";
const petTitlePath = "/sdcard/호이랜드/pet_title.json";
const itemInfoPath = "/sdcard/호이랜드/itemInfo.json";
const memberPetPath = "/sdcard/호이랜드/member_pet.json";
const petSkillDataPath = "/sdcard/호이랜드/petSkillData.json";

const trialTowerPath = "/sdcard/호이랜드/trialTower.json";
const miniPetPath = "/sdcard/호이랜드/miniPetData.json"; //미니펫
const homeDataFile = "/sdcard/호이랜드/petSweetHomeData.json"; // 펫스윗홈 데이터
const petHomeActivityFile = "/sdcard/호이랜드/petHomeActivityData.json"; // 펫홈 활동 알림 데이터
const petExplorePath = "/sdcard/호이랜드/petExploreData.json"; // 펫탐험
const guildPath = "/sdcard/호이랜드/guildData.json"; // 길드 데이터
var allsee = "​".repeat(500);
var PET_INFO_GUIDE_COPY = [
    "🐶 펫정보 가이드\n━━━━━━━━━━━━\n1. 🐾 기본정보·친밀도·순위\n2. 👑 종합매력·캐슬·레이드\n3. ⭐ 펫강화·펫스킬\n4. 💎 펜던트·미니펫·펫홈\n5. 📋 일일·주간 퀘스트\n6. 🎰 몬스터슬롯·피버\n━━━━━━━━━━━━\n📖 조회: /펫정보가이드 [번호]\n예: /펫정보가이드 4\n🐶 내 펫 확인: /펫정보\n📚 전체 가이드: /가이드",
    "🐶 펫정보 가이드 · 1/6\n【 🐾 기본정보·친밀도·순위 】[ALLSEE]\n━━━━━━━━━━━━\n/펫정보는 내 펫의 상태·스탯·장비와\n오늘의 퀘스트·슬롯 횟수를 확인하는 화면이에요.\n\n📝 이름과 외형\n이름 옆 이모지는 현재 펫의 외형이에요.\n\n♻️ 속성\n펫에 부여된 땅·하늘 속성을 표시해요.\n\n😶 성격\n현재 펫에 설정된 성격을 표시해요.\n\n🐾 친밀도: Lv.1892\n펫 친밀도가 1,892레벨이라는 뜻이에요.\n모험가 레벨과는 별도의 성장 정보예요.\n\n👑 종합 순위와 🍼 친밀도 순위가 한 줄에 나와요.\n바로 아래는 오늘의 펫 챌린지 등수예요.\n\n기록이 없다면\n👾 금요일 펫 챌린지 · 미참여(/펫도전)\n기록을 남겼다면\n👾 금요일 펫 챌린지 · 현재 3등\n공동 순위라면\n👾 금요일 펫 챌린지 · 현재 공동 1등\n\n첫 안내만 보면 미참여로 남아요.\n오늘 첫 공격을 기록하면 펫도전 일퀘가 1/1이 돼요.\n틀리거나 시간이 지나도 공격을 기록하면 인정돼요.\n📊 정답 속도별 기본 100~1,000 EXP · 하루 2회\n└ 기본 + 티어 합계에 가호 적용 · 최대 3배\n등수는 추가 피해를 포함한 오늘의 최고 공격으로 정해요.\n⚡ 초별 계산 /펫챌린지가이드 4\n오늘의 순위는 /펫도전순위에서,\n누적 우승은 /내정보의 동행펫 아래에서 확인해요.\n━━━━━━━━━━━━\n친밀도 100레벨마다 기본 펫스킬 칸이 1칸 늘어요.\n친밀도 3,000에서 기본 칸은 최대 30칸이에요.\n확장권·스킬·프리미엄으로 더해지는 칸은\n별도로 합산하며, 현재 한도는 /펫스킬에서 확인해요.\n\n상단에는 핵심 정보가 먼저 보이고,\n전체보기를 펼치면 장비·퀘스트·슬롯 상세가 나와요.\n━━━━━━━━━━━━\n🐶 내 펫: /펫정보\n📙 장착 상태: /펫스킬\n📖 친밀도와 슬롯: /펫스킬가이드 4\n📚 목차: /펫정보가이드 · 전체: /가이드",
    "🐶 펫정보 가이드 · 2/6\n【 👑 종합매력·캐슬·레이드 】[ALLSEE]\n━━━━━━━━━━━━\n👑 종합매력\n전체 성장 상태와 종합순위를 확인하는 수치예요.\n\n종합매력 계산\n캐슬매력 + 레이드매력 + 펫강화 단계 × 1,000\n\n예: 펫강화 222강의 기여분은 222,000이에요.\n캐슬·레이드에 이미 반영된 장비·보너스를\n종합매력에 한 번 더 더하지 않아요.\n━━━━━━━━━━━━\n⚔️ 캐슬매력\n캐슬대전 등 캐슬매력을 사용하는 콘텐츠의\n기준이 되는 수치예요.\n\n👾 레이드매력\n레이드 공격의 기준이 되는 수치예요.\n몬스터슬롯 사냥터 입장 조건도 레이드매력으로 확인해요.\n\n치명타가 발동한 공격 데미지는\n기본 레이드매력과 다르게 표시될 수 있어요.\n━━━━━━━━━━━━\n💡 표시 숫자를 더했는데 조금 달라요!\n‘1.3억’처럼 줄여 표시한 값과 실제 계산값은\n차이가 날 수 있어요.\n또한 종합매력에는 펫강화 기여분도 포함돼요.\n\n장비마다 표시 매력의 적용 방식도 달라요.\n미니펫·펜던트·가구의 개별 표시값을\n모두 같은 방식으로 합산하지 말아주세요.\n━━━━━━━━━━━━\n👑 순위 확인: /종합순위\n💎 장착 펜던트: /펜던트정보 0\n🐹 대표·보조 미니펫: /미니펫정보\n🏡 가구·평수 적용 매력: /가구정보\n📚 목차: /펫정보가이드 · 전체: /가이드",
    "🐶 펫정보 가이드 · 3/6\n【 ⭐ 펫강화·펫스킬 】[ALLSEE]\n━━━━━━━━━━━━\n⭐ 펫강화: 222강 · 💥82.20% · 1.7배\n\n222강: 현재 실제 펫강화 단계\n💥82.20%: 표시된 치명타 발동 확률\n1.7배: 표시된 치명타 데미지 배율\n\n💥 수치는 펫강화 성공확률이 아니에요.\n현재 강화와 전투 계산 기준에 따라 표시되는 값이며,\n모든 유저에게 82.20%·1.7배가 고정되는 것은 아니에요.\n\n펫강화 확인·진행: /펫강화\n모험가 스탯트리의 교감을 완성하면\n실제 펫강화 수치가 증가할 수 있어요.\n이미 반영된 교감 보너스를 다시 더하지 않아요.\n━━━━━━━━━━━━\n📙 펫스킬: 25/45 장착\n\n25: 현재 장착한 스킬 수\n45: 현재 장착 가능한 최대 칸\n가방에 보유한 스킬 수나 가방 용량과는 달라요.\n\n보유한 스킬: /펫스킬가방\n장착한 스킬·현재 칸: /펫스킬\n━━━━━━━━━━━━\n🧩 장착 칸이 늘어나는 방법\n친밀도 100레벨마다 기본 +1칸 · 최대 30칸\n펫스킬 학개론 장착: +3칸\n호이패스 프리미엄 이용 중: +7칸\n펫스킬 슬롯 확장권: 사용한 1개당 영구 +1칸\n모두 합친 장착 한도는 최대 100칸이에요.\n\n프리미엄 종료나 학개론 제거로 한도가 줄어도\n기존 장착 스킬과 확장권 누적분은 보존돼요.\n초과 장착 상태에서는 추가 장착이 제한돼요.\n━━━━━━━━━━━━\n🔎 효과·조건: /펫스킬정보 [스킬이름]\n📖 전체 펫스킬 목록: /펫스킬목록\n※ /펫스킬확률도 같은 화면이에요.\n📙 자세한 설명: /펫스킬가이드\n📚 목차: /펫정보가이드 · 전체: /가이드",
    "🐶 펫정보 가이드 · 4/6\n【 💎 펜던트·미니펫·펫홈 】[ALLSEE]\n━━━━━━━━━━━━\n💎 펜던트\n테스트🪬[창조★2][⚒️4/5][💚1/1](+6)\n\n창조: 펜던트 등급\n★2 · 창조 펜던트 승급 2단계\n└ 2 × 1,000만 = 종합매력 +2,000만\n캐슬 +1,000만 · 레이드 +1,000만\n⚒️4/5: 현재 내구도 4 / 최대 내구도 5\n💚1/1: 장착 보석 1개 / 열린 보석 슬롯 1칸\n(+6): 강화 단계\n\n승급·내구도·보석칸·강화는 각각 다른 정보예요.\n보석칸은 강화 5단계마다 1칸씩 열려요.\n펜던트에는 에메랄드를 장착할 수 있어요.\n\n기본·강화·승급의 종합매력은\n캐슬과 레이드에 각각 50%씩 반영돼요.\n에메랄드는 자체 캐슬·레이드 수치를 각각 더해요.\n\n내 장착 펜던트: /펜던트정보 0\n보유 목록: /펜던트가방\n자세한 설명: /펜던트가이드\n━━━━━━━━━━━━\n🐹 미니펫\n이름 · 표시 매력 · 등급 · 강화 단계를 확인해요.\n[엘리트]는 등급, (+84💫)는 강화 단계예요.\n\n대표 1마리와 보조 1마리를 장착할 수 있어요.\n대표는 원본 매력의 100%, 보조는 50%가\n캐슬·레이드에 각각 반영돼요.\n가방에 보유만 한 미니펫의 매력은 적용되지 않아요.\n\n/미니펫정보의 보조 표시 매력은\n이미 50%가 적용된 값이므로 다시 절반으로 줄이지 않아요.\n\n대표·보조 상세: /미니펫정보\n자세한 설명: /미니펫가이드\n━━━━━━━━━━━━\n🏡 펫홈\n집 이름과 매력, 현재 평수를 확인해요.\n[+41평]은 집의 넓이를 뜻해요.\n가구 장착 칸과는 달라요.\n\n🏠 집이 1평 넓어질 때마다\n⚔️ 캐슬 매력 +110,000\n👾 레이드 매력 +110,000\n\n🪑 별채 보너스는 가구 매력에 적용돼요.\n평수로 얻은 매력에는 적용되지 않아요.\n\n내 집 보기 · /펫홈\n가구스킬과 적용 매력 · /가구정보\n가구와 별채 안내 · /가구가이드\n━━━━━━━━━━━━\n📚 목차: /펫정보가이드 · 전체: /가이드",
    "🐶 펫정보 가이드 · 5/6\n【 📋 일일·주간 퀘스트 】[ALLSEE]\n━━━━━━━━━━━━\n[😈❌][🏆❌][🐹❌][👾❌]\n완료한 일퀘는 ✅로 표시돼요.\n📖 /펫정보에서 전체보기를 눌러 주세요.\n장비 정보 아래에서 일퀘 보상과\n주간 진행도·남은 횟수를 확인할 수 있어요.\n\n⚔️ /자동일퀘 또는 ㅇㅋㅋ\n시련탑·캐대전·미대전 3종을 진행해요.\n👾 펫도전은 직접 참여해 주세요.\n✨ 가호는 적용·일부 적용·미적용으로 표시돼요.\n└ 보상 상세보기에서 사용량을 확인해요.\n\n😈 시련탑: 5회\n🏆 캐슬대전: 5회\n🐹 미니펫대전: 5회\n👾 펫도전 1회 · 길드 가입 후 /펫도전\n└ 공격이 기록되면 오답·시간 초과도 인정해요.\n└ 속도별 기본 100~1,000 EXP · 하루 2회\n└ 티어를 더한 뒤 가호로 최대 3배\n└ 안내만 읽거나 도전을 취소하면 횟수에 들어가지 않아요.\n└ 시간별 추가 피해 · /펫챌린지가이드 4\n\n[1/5]는 오늘의 일퀘 진행 1회 / 목표 5회예요.\n일퀘 목표와 콘텐츠의 하루 이용 한도는 다를 수 있어요.\n\n오른쪽의 층수·pt·누적 승수·승률·순위는\n콘텐츠 기록이며, 오늘의 일퀘 횟수와 구분해서 봐요.\n━━━━━━━━━━━━\n👑 호이패스 전용 일퀘\n💗 마음 주기 1회: /마음 닉네임\n🧸 인형뽑기 1회: /인형뽑기\n🔔 홈알림 열기 1회: /홈알림\n\n인형뽑기는 성공·실패나 중복 여부와 관계없이\n정상적으로 1회 진행하면 인정돼요.\n실행 오류·이용 제한·재료 부족 등으로\n실제로 진행되지 않은 명령은 인정되지 않아요.\n\n전용 일퀘는 호이패스 이용 대상에게 적용돼요.\n미이용자는 회원전용으로 표시돼요.\n━━━━━━━━━━━━\n📋 일퀘 보상: 미지급\n오늘 일퀘 보상이 아직 지급되지 않았다는 뜻이에요.\n각 조건의 달성과 실제 보상 지급은 구분해서 확인해요.\n\n🔎 조건·보상 확인 · /ㅋ 또는 /퀘스트\n🎁 보상 받기 · ㅇ 또는 /일퀘완료\n\n일반 일퀘 4종 완료 · 기본 200 EXP · 리본🎀 5개\n👑 호이패스 프리미엄 전용 일퀘\n└ 마음 주기·인형뽑기·홈알림 각 1회\n└ 기본 50 EXP와 리본🎀 1개를 따로 받아요.\n일반·전용은 각각 하루 한 번 받아요.\n조회만으로는 지급되지 않아요.\n━━━━━━━━━━━━\n🦋 주간 퀘스트\n📜 일반 일퀘 보상 2/7 · ⛰️ 펫탐험 0/100\n일반 일퀘 보상을 7번 받고 펫탐험을 100회 정산해요.\n어느 쪽부터 채워도 돼요.\n패스 전용 보상은 7회에 포함되지 않아요.\n하루가 지나도 주간 기록은 유지돼요.\n두 조건을 채우면 ㅇ 또는 /일퀘완료로 받아요.\n🎁 기본 1,000 EXP · 리본🎀 15개\n주간 보상을 받으면 두 기록이 함께 초기화돼요.\n📋 진행 확인 · /ㅋ 또는 /퀘스트\n🎁 리본 사용법 · /선물가이드\n━━━━━━━━━━━━\n🎰 몬스터슬롯은 별도 콘텐츠예요.\n슬롯 이용 횟수와 피버는\n일일퀘스트 완료 조건에 포함되지 않아요.\n━━━━━━━━━━━━\n📚 목차: /펫정보가이드 · 전체: /가이드",
    "{nickname}\n🐶 펫정보 가이드 · 6/6\n【 🎰 몬스터슬롯·피버 】[ALLSEE]\n━━━━━━━━━━━━\n몬스터슬롯은 일일퀘스트와 별개의 사냥 콘텐츠예요.\n사냥은 /슬롯으로 진행해요.\n\n일반: 하루 기본 5판\n호이패스 프리미엄: 하루 기본 6판\n\n📙 슬롯 추가판 스킬\n한 판만 더📙[A]: 장착 중 하루 기본 +1판\n아 두 판만 더📙[SS]: 장착 중 하루 기본 +2판\n※ 동일 스킬 및 두 스킬 서로 중복 장착 불가\n장착을 바꿔도 오늘 사용한 기본판은 초기화되지 않아요.\n늘어난 기본판도 피버 확률은 1판당 2%예요.\n기본판은 대전권 없이 이용해요.\n가방의 몬스터슬롯대전권🎰 1개로\n추가 사냥 1판을 진행할 수 있어요.\n━━━━━━━━━━━━\n🎰 슬롯: 기본 5판 남음 · 대전권 3개\n지금 기본판 5판과 가방 대전권 3개가 남았어요.\n\n🎰 기본 [2/7] 사용 · 대전권 3개\n프리미엄 6판에 한 판만 더 1판을 더한\n하루 기본 7판 중 2판을 사용한 예시예요.\n장착한 추가판 스킬에 맞는 한도로 표시돼요.\n피버판·대전권판은 기본판 사용 수에 더하지 않아요.\n\n🔥피버 3판 남음\n기본판과 별도로 받은 추가판이 3판 남았어요.\n피버가 없을 때는 피버 표시를 숨겨요.\n━━━━━━━━━━━━\n🔥 피버가 뜨는 조건\n실제로 실행한 기본판·대전권판마다 독립적으로 2%!\n당첨되면 피버 5판을 받아요.\n\n꽝·일반 성공·보스·잭팟 결과와 별도로 추첨해요.\n마지막 기본판과 마지막 대전권판도 동일하게 발동할 수 있어요.\n매력·사냥터·치명타로 발동률이 높아지지 않으며,\n실패가 누적돼도 확률이 오르거나 확정되지 않아요.\n\n피버판의 재발동 확률은 0%예요.\n피버판의 마지막 판에서도 재발동하지 않아요.\n━━━━━━━━━━━━\n사용 순서: 피버 → 기본 → 대전권\n피버판에서는 기본판과 대전권이 줄지 않아요.\n기본판에서는 대전권이 줄지 않아요.\n기본판이 0판이어도 남은 피버로 계속 사냥할 수 있어요.\n\n기본 0판 + 피버 5판 → 5판 더 사냥 가능!\n기본 0판 + 피버 0판 + 대전권 있음 → 대전권으로 사냥\n기본 0판 + 피버 0판 + 대전권 0개 → 오늘 횟수 소진\n\n사냥터를 옮겨도 남은 피버는 유지돼요.\n미사용 피버는 다음 일일 초기화 때 사라져요.\n가방의 미사용 대전권은 다음 날에도 남아요.\n조회·이동·가이드에서는 판수·대전권을 쓰거나 피버를 추첨하지 않아요.\n━━━━━━━━━━━━\n🧪 지정된 테스트 계정은 기본판 무제한으로 표시돼요.\n일반·프리미엄의 하루 횟수와 구분해서 봐주세요.\n━━━━━━━━━━━━\n🎰 사냥: /슬롯\n🗺️ 사냥터: /슬롯사냥터\n📖 전체 규칙: /몬스터슬롯가이드\n🔥 피버 확률 상세: /몬스터슬롯가이드 9\n📚 목차: /펫정보가이드 · 전체: /가이드"
];
var petInfoReplyLock = new java.util.concurrent.locks.ReentrantLock(); // 외형과 본문의 연속 응답 순서 유지
var TIER_GUIDE_CHAPTERS = [
	"🏅 티어 가이드\n━━━━━━━━━━━━\n① 승급 방법 · /티어가이드 1\n② 티켓 준비 · /티어가이드 2\n③ 티어 혜택 · /티어가이드 3\n④ 전체 51단계 · /티어가이드 4\n━━━━━━━━━━━━\n🔎 내 승급 준비 /티어\n👥 전체 티어 현황 /티어확인\n원하는 항목의 명령어를 입력해주세요.",
	"🏅 티어 가이드 ① 승급 방법\n━━━━━━━━━━━━\n① /티어\n현재 혜택은 첫 화면에 나와요.\n🧮 티어계산 확인하기를 펼치면\n다음 티어 혜택과 부족한 재료가 보여요.\n\n② 필요한 재료 준비\n티켓 안내는 /티어가이드 2\n\n③ /티어적용\n준비한 재료로 승급을 진행해요.\n부족한 항목이 있다면 준비한 뒤 다시 시도해요.\n━━━━━━━━━━━━\n💡 티어와 모험가 레벨은 달라요.\n티어·승급은 /티어 · 레벨·성장은 /레벨\n━━━━━━━━━━━━\n📚 목차 /티어가이드\n✨ 티어 혜택 /티어가이드 3",
	"🎟 티어 가이드 ② 티켓 준비\n━━━━━━━━━━━━\n🧮 /티어 → 티어계산 확인하기\n부족한 일반·고급 티켓 수를 먼저 봐요.\n\n💰 일반티켓 구매비와 내 포인트를 비교해요.\n구매비가 0이어도 전설의 돌맹이나\n펫 강화석이 부족할 수 있어요.\n재료 구매비는 티켓 구매비에 포함되지 않아요.\n\n🔎 고급 티켓 미리보기 · 소모 없음\n/아이템조합 2 → 지금 만들 수 있는 최대 수량\n/아이템조합 2 5 → 5장에 필요한 재료\n━━━━━━━━━━━━\n⚠️ /고급티켓조합 수량은 즉시 제작해요.\n승급에 부족한 장수만 입력하세요.\n예) 5장 부족하면 /고급티켓조합 5\n\n⬆️ 준비를 마친 뒤 /티어적용\n📚 목차 /티어가이드",
	"✨ 티어 가이드 ③ 티어 혜택\n━━━━━━━━━━━━\n🧭 펫탐험 · 티어별 보너스\n✨ 경험치 · 출석 등 해당 보상에 고정 EXP 추가\n🧸 인형뽑기 · 티어 기준 성공확률 상승\n📙 전용 무기 · 엠퍼러부터 장착 가능\n━━━━━━━━━━━━\n🔎 내 티어 /티어\n📚 목차 /티어가이드\n\n📖 혜택 적용 방식 자세히 보기",
	"📚 티어 가이드 ④ 전체 51단계\n━━━━━━━━━━━━\n🌱 시작 · 1단계 새싹\n🌟 최상위 · 51단계 호월신\n낮은 단계부터 높은 단계 순서예요.\n━━━━━━━━━━━━\n🔎 내 승급 준비 /티어\n👥 티어별 보유 현황 /티어확인\n📚 목차 /티어가이드\n\n📋 전체 51단계 펼쳐보기"
];
var TIER_GUIDE_BENEFITS = "🧭 펫탐험\n티어에 따라 보너스가 적용돼요.\n────────────\n✨ 경험치\n출석 등 티어 혜택이 있는 보상에\n티어별 고정 EXP를 더해요.\n채팅과 성장물약에는 티어 EXP가 붙지 않아요.\n────────────\n🧸 인형뽑기\n티어 기준 성공확률에는 기본 확률이 포함돼요.\n확률UP 아이템까지 모두 반영한\n최종 성공확률과는 구분해요.\n────────────\n📙 티어 전용 무기\n/티어에서 현재 티어 무기 이름 아래의\n‘적용’ 또는 ‘미적용중’을 확인해요.\n승급만으로 무기가 지급되지는 않아요.\n장착 조건·등급 확인: /펫스킬가이드 5";

var PET_INFO_GUIDE_USAGE = "번호를 확인해주세요.\n사용법: /펫정보가이드 [1~6]\n예: /펫정보가이드 4\n목차: /펫정보가이드";
const ACCOUNT_SUSPENSION_BLOCKED_PLAIN_MESSAGES = ["ㅈㅈㅈ", "ㅍㅍㅍ", "ㅁㅁㅁ"];
//테스트데이터
const filePath2 = "/sdcard/호이랜드/member2.json";
const castleBattlePath2 = "/sdcard/호이랜드/castleBattle2.json";
var COMMON_DATA_FILE_MAP = {
	"itemInfo.json": true,
	"miniPetData.json": true,
	"trialTowerBoss.json": true,
	"petSweetHomeInfo.json": true
};
var commandContextThreadLocal = new java.lang.ThreadLocal();
var initData = loadJsonFile(filePath);
var Master = initData.master;
var Admins = Object.keys(initData.admin);
// 주문기록방의 오픈채팅봇에 한정된 관리 실행 권한을 확인하는 함수
function isOrderLogRoomBot(sender) {
	return sender === "오픈채팅봇" && getCurrentContext().permissionRoom === GLOBAL_CONFIG.permissions.orderLogRoom;
}

// 회원에 저장된 선택적 필터 목록을 검증하고 독립 배열로 반환하는 함수
function readMessageFilterWords(data) {
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("필터 회원 데이터를 읽을 수 없습니다.");
    var words = data.messageFilterWords;
    if (words === undefined) return [];
    if (!Array.isArray(words)) throw new Error("필터 목록 형식 오류");
    for (var i = 0; i < words.length; i++) {
        if (typeof words[i] !== "string" || !words[i] || words[i] !== words[i].trim() || /[\r\n,]/.test(words[i]) || words.indexOf(words[i]) !== i) throw new Error("필터 단어 형식 오류");
    }
    return words.slice();
}

// 검증한 필터를 환경별 메모리에 두고 Main의 변경을 Info에 공유하는 함수
function setMessageFilterCache(words, environment, publish) {
    var text = JSON.stringify(words);
    if (publish) java.lang.System.setProperty(GLOBAL_CONFIG.messageFilter.sharedPrefix + environment, text);
    messageFilterCaches[environment] = { words: words.slice(), text: text };
}

// 디스크 접근 없이 공유 목록이 바뀐 경우에만 메모리 필터를 갱신하는 함수
function getCachedMessageFilterWords(isDev) {
    var environment = isDev ? "DEV" : "PROD", cached = messageFilterCaches[environment];
    var shared = java.lang.System.getProperty(GLOBAL_CONFIG.messageFilter.sharedPrefix + environment);
    if (shared !== null && (!cached || cached.text !== String(shared))) {
        setMessageFilterCache(readMessageFilterWords({ messageFilterWords: JSON.parse(String(shared)) }), environment, false);
        cached = messageFilterCaches[environment];
    }
    if (!cached) throw new Error("필터 메모리가 초기화되지 않았습니다.");
    if (cached.error) throw new Error(cached.error);
    return cached.words;
}

// 정확한 필터 관리 명령과 쉼표로 구분한 중복 없는 단어를 해석하는 함수
function getMessageFilterRequest(msg) {
    if (typeof msg !== "string" || /[\r\n]/.test(msg)) return null;
    var match = msg.match(/^\/필터(추가|제거)(?:[ \t]+([^\r\n]+))?$/);
    if (!match) return null;
    var request = { action: match[1], words: [] }, parts = match[2] ? match[2].split(",") : [];
    if (!parts.length) request.error = "필터 단어를 입력해주세요.";
    for (var i = 0; i < parts.length; i++) {
        var word = parts[i].trim();
        if (!word) request.error = "쉼표 사이의 빈 단어를 확인해주세요.";
        else if (request.words.indexOf(word) === -1) request.words.push(word);
    }
    return request;
}

// 정규식 해석 없이 등록된 문자열의 포함 여부를 확인하는 함수
function containsMessageFilterWord(msg, words) {
    for (var i = 0; i < words.length; i++) if (msg.indexOf(words[i]) !== -1) return true;
    return false;
}

function isAdmin(sender) {
	var permissionRoom = getCurrentContext().permissionRoom;
	if (sender === "오픈채팅봇" && permissionRoom === GLOBAL_CONFIG.permissions.orderLogRoom) return true;
	return Admins.includes(sender) && (permissionRoom === room90 || permissionRoom === testRoom || permissionRoom === room91 || permissionRoom === room92 || GLOBAL_CONFIG.permissions.additionalServerAdminRooms.indexOf(permissionRoom) !== -1);
}
function isMaster(sender) {
	var permissionRoom = getCurrentContext().permissionRoom;
	if (sender === "오픈채팅봇" && permissionRoom === GLOBAL_CONFIG.permissions.orderLogRoom) return true;
	return Master.includes(sender) && (permissionRoom === testRoom || permissionRoom === room92 || GLOBAL_CONFIG.permissions.additionalServerAdminRooms.indexOf(permissionRoom) !== -1);
}

// Admin 명단 또는 현재 주문기록방 봇의 관리 권한을 확인하는 함수
function isAdminIdentity(sender) {
	if (isOrderLogRoomBot(sender)) return true;
	return Admins.indexOf(sender) !== -1;
}

// Master 명단 또는 현재 주문기록방 봇의 관리 권한을 확인하는 함수
function isMasterIdentity(sender) {
	if (isOrderLogRoomBot(sender)) return true;
	return Master.indexOf(sender) !== -1;
}

// /정보의 기존 Admin/Master 역할을 유지하면서 모든 방에서 허용하는 함수
function isGlobalInfoCommandAllowed(sender, msg) {
	return typeof msg === "string" && (msg === "/정보" || msg.indexOf("/정보 ") === 0) && (isAdminIdentity(sender) || isMasterIdentity(sender));
}

// 현재 환경의 영지전 중에는 역할·단축어·전역 예외와 무관하게 Info 응답을 차단하는 함수
function isInfoCommandBlockedDuringGuildTerritoryWar(guildData, msg, isDev, isGlobalInfoCommand) {
	return !!(guildData && guildData.territoryWar && guildData.territoryWar.active === true) && typeof msg === "string";
}


// Info에서 현재 레벨의 필요 경험치를 반환하는 함수
function getInfoLevelRequiredExperience(level) {
	var currentLevel = Math.max(1, parseInt(level, 10) || 1);
	return GLOBAL_CONFIG.level.expBase + (currentLevel - 1) * GLOBAL_CONFIG.level.expPerLevel;
}

// Info에서 모험가 EXP를 소수점 없이 표시하는 함수
function formatInfoAdventureExperience(value) {
	var numericValue = Number(value);
	if (!isFinite(numericValue)) numericValue = 0;
	return numberWithCommas(numericValue < 0 ? Math.ceil(numericValue) : Math.floor(numericValue));
}

// Info에서 현재 모험가 칭호를 반환하는 함수
function getInfoAdventureLevelTitle(level) {
	var currentLevel = Math.max(1, parseInt(level, 10) || 1);
	if (currentLevel < 10) return "🎒 초보 모험가";
	var titleIndex = Math.min(100, Math.floor(currentLevel / 10)) - 1;
	return GLOBAL_CONFIG.level.titles[titleIndex] || GLOBAL_CONFIG.level.titles[GLOBAL_CONFIG.level.titles.length - 1];
}

// Info에서 현재 레벨의 승급 횟수와 누적 매력 비율을 반환하는 함수
function getInfoAdventureLevelSummary(level) {
	var currentLevel = Math.max(1, parseInt(level, 10) || 1);
	var majorCount = Math.floor(currentLevel / 100); // 100레벨 단위 대승급 횟수
	var normalCount = Math.floor(currentLevel / 10) - majorCount; // 대승급을 제외한 일반 승급 횟수
	var charmPercent = (currentLevel - 1) * GLOBAL_CONFIG.level.baseCharmPercent + normalCount * GLOBAL_CONFIG.level.normalPromotionPercent + majorCount * GLOBAL_CONFIG.level.majorPromotionPercent; // 캐슬·레이드 각각의 누적 보너스
	return { normalCount: normalCount, majorCount: majorCount, charmPercent: charmPercent };
}

// Info에서 모험가 보너스율을 셋째 자리에서 반올림해 불필요한 0 없이 표시하는 함수
function formatInfoAdventureLevelPercent(value) {
	return String(Math.round((Number(value) || 0) * 100) / 100);
}

// Info 매력 계산에서 0.001% 정수 단위로 비율을 적용하는 함수
function applyInfoPercentWithExactFloor(value, percent, codexScore) {
	var baseValue = Math.max(0, Math.floor(Number(value) || 0));
	var thousandthPercent = Math.round((Number(percent) || 0) * 1000); // 1 = 0.001%
	var denominator = codexScore ? 1100000 : 100000; // MAIN과 같은 0.001% 및 도감 점수의 공통 분모
	var numerator = codexScore ? thousandthPercent * 11 + codexScore * 40 : thousandthPercent;
	var wholeUnits = Math.floor(baseValue / denominator);
	var remainder = baseValue - wholeUnits * denominator;
	return baseValue + wholeUnits * numerator + Math.floor(remainder * numerator / denominator);
}

// 회원의 스탯 잔고와 여섯 진행값을 저장 없이 검증·복사하는 함수
function getAdventureStatState(member) {
    var config = GLOBAL_CONFIG.adventureStats, saved = member && member.adventureStats;
    var level = Math.max(1, parseInt(member && member.lv, 10) || 1); // 미참여자의 최초 소급 잔고 기준
    var state = { points: saved === undefined ? level - 1 : saved && saved.points };
    if (!isAdventureStatCount(state.points)) throw new Error("스탯 포인트 원본 확인 필요");
    for (var i = 0; i < config.trees.length; i++) {
        var key = config.trees[i].key, value = saved === undefined ? [0, 0] : saved && saved[key];
        if (!Array.isArray(value) || value.length !== 2 || !isAdventureStatCount(value[0]) || !isAdventureStatCount(value[1]) || value[0] > config.maxStage || (value[0] === config.maxStage ? value[1] !== 0 : value[1] >= value[0] + 1)) throw new Error("스탯 진행 원본 확인 필요");
        state[key] = [value[0], value[1]];
    }
    return state;
}

// 스탯에 사용하는 안전한 음이 아닌 정수인지 확인하는 함수
function isAdventureStatCount(value) {
    return typeof value === "number" && isFinite(value) && value >= 0 && Math.floor(value) === value && value <= GLOBAL_CONFIG.adventureStats.maxSafe;
}

// 완료한 단계의 보상을 합산해 표시와 실제 계산에 함께 사용하는 함수
function getAdventureStatBonus(member, treeIndex, validatedState) {
    var state = validatedState || getAdventureStatState(member), tree = GLOBAL_CONFIG.adventureStats.trees[treeIndex];
    var completed = state[tree.key][0], total = 0; // 부분 투자는 효과에 포함하지 않음
    for (var i = 0; i < completed; i++) total += Math.round(tree.rewards[i] * 100);
    return total / 100;
}

// 현재 투자 단계만 한 줄로 표시하는 함수
function buildAdventureStatProgress(state) {
    var trees = GLOBAL_CONFIG.adventureStats.trees, parts = [];
    for (var i = 0; i < trees.length; i++) {
        var value = state[trees[i].key], completed = value[0] === GLOBAL_CONFIG.adventureStats.maxStage;
        parts.push(trees[i].emoji + trees[i].name + "(" + (completed ? value[0] : value[1]) + "/" + (completed ? value[0] : value[0] + 1) + ")");
    }
    return parts.join(" ");
}

// 현재 모험가 칭호 링크를 조회 본문 앞에 한 건만 전송하는 함수
function replyInfoLevelCard(replier, level) {
    var index = Math.min(100, Math.floor((Math.max(1, parseInt(level, 10) || 1)) / 10));
    var url = GLOBAL_CONFIG.levelCards[index];
    if (typeof url !== "string" || !/^https:\/\/hoi-world\.netlify\.app\/album\/[a-z0-9-]+\/$/.test(url)) return;
    try { replier.reply(url); }
    catch (error) { try { debuggerLog("[ERROR : 모험가 조회 이미지 전송 실패] " + error); } catch (ignored) {} }
}

// Info에서 /레벨 출력 메시지를 만드는 함수
function buildInfoLevelMessage(data, petData, guildData, user) {
	var member = data.member[user];
	var quest = member.adventureQuest && typeof member.adventureQuest === "object" ? member.adventureQuest : null;
	var questCompleted = quest && quest.completedStages instanceof Array ? quest.completedStages.length : 0;
	var questTitle = "";
	if (quest && quest.equippedTitle && typeof quest.equippedTitleName === "string") questTitle = quest.equippedTitleName;
	if (quest && quest.equippedTitle && quest.titles instanceof Array) {
		for (var titleIndex = 0; titleIndex < quest.titles.length; titleIndex++) {
			if (quest.titles[titleIndex].number === quest.equippedTitle) questTitle = quest.titles[titleIndex].title;
		}
	}
	var questCastlePercent = quest && quest.totals ? Number(quest.totals.castlePercent) || 0 : 0;
	var questRaidPercent = quest && quest.totals ? Number(quest.totals.raidPercent) || 0 : 0;
	var level = Math.max(1, parseInt(member.lv, 10) || 1);
	var exp = Math.max(0, Number(member.exp) || 0);
	var required = getInfoLevelRequiredExperience(level);
	var ratio = required > 0 ? exp / required : 0; // 현재 레벨 경험치 진행 비율
	var filled = Math.max(0, Math.min(10, Math.floor(ratio * 10))); // 10칸 게이지 채움 수
	var gauge = "";
	for (var i = 0; i < 10; i++) gauge += i < filled ? "■" : "□";
	var summary = getInfoAdventureLevelSummary(level);
	var statState = getAdventureStatState(member); // 조회는 최초 소급 잔고도 저장 없이 계산
	var gemSummary = getAdventureGemSummary(data, user), gemSlots = Math.floor(level / 10) + gemSummary.extraSlots;
	var gemLine = "🪽 보석 [" + gemSummary.count + "/" + gemSlots + "칸]";
	var gemGrades = []; // 장착한 창조·히든 보석만 상세에 표시
	if (gemSummary.creation) gemGrades.push("🌌창조 " + gemSummary.creation);
	if (gemSummary.hidden) gemGrades.push("💚히든 " + gemSummary.hidden);
	if (gemGrades.length) gemLine += "\n└ " + gemGrades.join(" · ");
	if (gemSummary.count) gemLine += "\n└ ⚔️ +" + (gemSummary.castle / 10000) + "만 · 👾 +" + (gemSummary.raid / 10000) + "만";
	gemLine += "\n👉 /보석정보 · /보석가방";
	var canInvestStats = statState.points > 0 && GLOBAL_CONFIG.adventureStats.trees.some(function (tree) { return statState[tree.key][0] < GLOBAL_CONFIG.adventureStats.maxStage; }); // 미완성 트리가 있을 때만 투자 안내
	var promotionCount = Math.floor(level / 10); // 대승급을 포함한 전체 10레벨 단위 승급 차수
	var nextPromotion = (Math.floor(level / 10) + 1) * 10;
	var nextMajor = (Math.floor(level / 100) + 1) * 100;
	var questStatus = questCompleted >= 25 ? "✅ 튜토리얼 25/25단계 완료!" : "📜 진행 중: " + (quest && quest.currentStage || questCompleted + 1) + "단계 · NPC 호식이😺";
	return (questTitle ? "🏅 " + questTitle + "\n" : "") + "[" + checkRank(data, petData, guildData, user) + "]님의 모험가 정보 🧭\n" +
		"━━━━━━━━━━━━\n" + getInfoAdventureLevelTitle(level) + " · " + numberWithCommas(promotionCount) + "차 승급\n\n" +
		"🌟 Lv." + numberWithCommas(level) + " [" + gauge + "]\n" +
		"📊 EXP: " + formatInfoAdventureExperience(exp) + " / " + formatInfoAdventureExperience(required) + " (" + (ratio * 100).toFixed(3) + "%)\n\n" +
		"🎯 승급까지 " + numberWithCommas(nextPromotion - level) + "레벨 · Lv." + numberWithCommas(nextPromotion) + "\n" +
		"🏆 대승급까지 " + numberWithCommas(nextMajor - level) + "레벨 · Lv." + numberWithCommas(nextMajor) + "\n" +
		(canInvestStats ? "\n🆙 투자 가능 스탯 " + numberWithCommas(statState.points) + "개 · /스탯\n" : "") +
		"━━━━━━━━━━━━\n📚 모험가 · 퀘스트 상세정보" + allsee + "\n" +
		"✨ 호월신의 가호 (경험치 3배): " + numberWithCommas(member.boostercnt || 0) + "개\n\n" +
		gemLine + "\n\n🌳 모험가 스탯트리\n└ " + buildAdventureStatProgress(statState) + "\n👉 /스탯\n" +
		"━━━━━━━━━━━━\n🧭 모험가 퀘스트 " + questCompleted + "/100단계 완료\n" +
		questStatus + "\n\n" +
		"👉 진행 안내 /모험가퀘스트\n" +
		"👉 전체 기록 /퀘스트기록\n" +
		"👉 타이틀 장착 /퀘스트타이틀\n" +
		"━━━━━━━━━━━━\n🎒 모험가 성장 보너스\n" +
		"⚔️ 캐슬 +" + formatInfoAdventureLevelPercent(summary.charmPercent + getAdventureStatBonus(member, 0)) + "%\n" +
		"👾 레이드 +" + formatInfoAdventureLevelPercent(summary.charmPercent + getAdventureStatBonus(member, 1)) + "%\n" +
		"⭐ 펫강화 +" + numberWithCommas(getAdventureStatBonus(member, 2)) + "강\n\n" +
		"🧭 모험가 퀘스트 보너스\n" +
		"⚔️ 캐슬 +" + formatInfoAdventureQuestPercent(questCastlePercent) + "%\n" +
		"👾 레이드 +" + formatInfoAdventureQuestPercent(questRaidPercent) + "%";
}

// Info 화면의 퀘스트 매력 보너스를 0.001% 단위까지 표시하는 함수
function formatInfoAdventureQuestPercent(value) {
	return (Math.round((Number(value) || 0) * 1000) / 1000).toFixed(3).replace(/0+$/, "").replace(/\.$/, "");
}

// Info 명령에서 후원패스 날짜 문자열을 비교 가능한 값으로 변환하는 함수
function getInfoSupportPassDateValue(text) {
	var match = String(text || "").match(/^(\d{2})\.(\d{2})\.(\d{2})$/);
	if (!match) return null;
	var year = 2000 + parseInt(match[1], 10);
	var month = parseInt(match[2], 10);
	var day = parseInt(match[3], 10);
	var date = new Date(Date.UTC(year, month - 1, day));
	if (date.getUTCFullYear() !== year || date.getUTCMonth() + 1 !== month || date.getUTCDate() !== day) return null;
	return year * 10000 + month * 100 + day;
}

// Info 명령에서 한국 시간의 오늘 날짜를 후원패스 비교값으로 반환하는 함수
function getInfoTodaySupportPassDateValue() {
	var now = new Date(new Date().getTime() + 9 * 60 * 60 * 1000);
	return now.getUTCFullYear() * 10000 + (now.getUTCMonth() + 1) * 100 + now.getUTCDate();
}

// Info 명령에서 후원패스가 현재 사용 가능한지 확인하는 함수
function isInfoSupportPassActive(data, user, passKey) {
	var member = data.member && data.member[user] ? data.member[user] : null;
	var pass = member && member.pass && member.pass[passKey] ? member.pass[passKey] : null;
	if (!pass || pass.enabled !== true) return false;
	if (pass.permanent === true) return true;
	var expireValue = getInfoSupportPassDateValue(pass.endDate);
	if (expireValue === null) return true;
	return expireValue >= getInfoTodaySupportPassDateValue();
}

// Info 명령에서 1:1톡 이용 가능한 초보·호이·프리미엄 패스 여부를 확인하는 함수
function hasInfoPrivateChatPass(data, user) {
	return isInfoSupportPassActive(data, user, "newbie") || isInfoSupportPassActive(data, user, "hoi") || isInfoSupportPassActive(data, user, "premium");
}

// Info 명령에서 호이·초보패스 기본 혜택 적용 여부를 확인하는 함수
function hasInfoBasePass(data, user) {
	return isInfoSupportPassActive(data, user, "newbie") || isInfoSupportPassActive(data, user, "hoi");
}

// Info 명령에서 현재 권한 명단의 최우선 타이틀뱃지를 반환하는 함수
function getInfoAuthorityTitleBadge(data, user) {
	if (data && Array.isArray(data.master) && data.master.indexOf(user) !== -1) return GLOBAL_CONFIG.authorityBadge.master;
	if (data && data.admin && Object.prototype.hasOwnProperty.call(data.admin, user)) {
		var member = data.member && data.member[user];
		return member && member.displaySettings && member.displaySettings.hideAdminTitle === true ? "" : GLOBAL_CONFIG.authorityBadge.admin;
	}
	return "";
}

// Info 명령에서 권한 뱃지와 호이패스 프리미엄 공통 헤더를 반환하는 함수
function getInfoHoiPassPremiumHeader(data, user) {
	var authorityBadge = getInfoAuthorityTitleBadge(data, user);
	return (authorityBadge ? authorityBadge + "\n" : "") + (isInfoSupportPassActive(data, user, "premium") ? "[👑호이패스 프리미엄👑]\n" : "");
}



// Info 명령에서 아직 읽지 않은 펫홈 활동 알림 개수를 반환하는 함수
function getInfoUnreadPetHomeAlertCount(activityData, user) {
	if (!activityData || typeof activityData !== "object" || activityData instanceof Array) throw new Error("Invalid pet home activity data");
	if (!activityData.alerts || typeof activityData.alerts !== "object" || activityData.alerts instanceof Array) throw new Error("Invalid pet home alerts data");
	if (!activityData.alerts.hasOwnProperty(user)) return 0;
	var alerts = activityData.alerts[user];
	if (!(alerts instanceof Array)) throw new Error("Invalid pet home alert list: " + user);
	var unreadCount = 0;
	for (var i = 0; i < alerts.length; i++) {
		if (alerts[i] && alerts[i].read !== true) unreadCount++;
	}
	return unreadCount;
}
//미니펫
var MINIPET_MAX_LV = 300;
var MASTER_MINIPET_MAX_LV = 1000;

//티어티켓정보
const ticketTierData = {
	새싹: { emoji: "🌱", ticket: 0, highticket: 0, exp: 0, low: 0.95, high: 0.7, bonusP: 0.02, experienceBonus: 1 },
	브론즈: { emoji: "🥉", ticket: 1, highticket: 0, exp: 50, low: 0.95, high: 0.75, bonusP: 0.05, experienceBonus: 2 },
	실버: { emoji: "🥈", ticket: 10, highticket: 0, exp: 50, low: 0.95, high: 0.82, bonusP: 0.07, experienceBonus: 3 },
	골드: { emoji: "🥇", ticket: 30, highticket: 0, exp: 50, low: 0.95, high: 0.88, bonusP: 0.1, experienceBonus: 4 },
	플레티넘: { emoji: "🔰", ticket: 70, highticket: 0, exp: 50, low: 0.95, high: 0.95, bonusP: 0.15, experienceBonus: 5 },
	에메랄드: { emoji: "💠", ticket: 150, highticket: 0, exp: 50, low: 1.0, high: 0.97, bonusP: 0.18, experienceBonus: 6 },
	다이아: { emoji: "💎", ticket: 300, highticket: 0, exp: 100, low: 1.0, high: 1.01, bonusP: 0.2, experienceBonus: 7 },
	마스터: { emoji: "🔮", ticket: 700, highticket: 0, exp: 300, low: 1.0, high: 1.05, bonusP: 0.23, experienceBonus: 9 },
	그랜드마스터: { emoji: "⚜️", ticket: 1200, highticket: 0, exp: 900, low: 1.0, high: 1.1, bonusP: 0.25, experienceBonus: 11 },
	챌린저: { emoji: "🏆", ticket: 2500, highticket: 0, exp: 1500, low: 1.0, high: 1.15, bonusP: 0.3, experienceBonus: 13 },
	킹: { emoji: "👑", ticket: 6000, highticket: 50, exp: 3000, low: 1.0, high: 1.2, bonusP: 0.4, experienceBonus: 15 },
	엠퍼러: { emoji: "🪽", ticket: 11000, highticket: 100, exp: 10000, low: 1.0, high: 1.35, bonusP: 0.5, experienceBonus: 18 },
	올마이티: { emoji: "🪬", ticket: 15000, highticket: 200, exp: 10000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 21 },
	하얀하트: { emoji: "🤍", ticket: 20000, highticket: 300, exp: 10000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 24 },
	하늘하트: { emoji: "🩵", ticket: 25000, highticket: 400, exp: 10000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 27 },
	노랑하트: { emoji: "💛", ticket: 30000, highticket: 500, exp: 10000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 30 },
	보라하트: { emoji: "💜", ticket: 35000, highticket: 600, exp: 10000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 33 },
	빨강하트: { emoji: "❤️", ticket: 40000, highticket: 750, exp: 10000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 36 },
	블랙하트: { emoji: "🖤", ticket: 45000, highticket: 850, exp: 10000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 39 },
	반짝하트: { emoji: "💖", ticket: 50000, highticket: 950, exp: 10000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 42 },
	열정하트: { emoji: "❤️‍🔥", ticket: 60000, highticket: 1050, exp: 10000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 45 },
	화살하트: { emoji: "💘", ticket: 75000, highticket: 1170, exp: 20000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 48 },
	두근하트: { emoji: "💗", ticket: 85000, highticket: 1270, exp: 20000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 51 },
	심장하트: { emoji: "❤️‍🩹", ticket: 95000, highticket: 1370, exp: 20000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 54 },
	보라보라하트: { emoji: "💟", ticket: 110000, highticket: 1470, exp: 21000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 57 },
	손하트: { emoji: "🫶", ticket: 130000, highticket: 1570, exp: 22000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 60 },
	스페이드: { emoji: "♠️", ticket: 150000, highticket: 1680, exp: 23000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 64 },
	하트: { emoji: "♥️", ticket: 170000, highticket: 1780, exp: 24000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 68 },
	다이아몬드: { emoji: "♦️", ticket: 200000, highticket: 1890, exp: 25000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 72 },
	클로바: { emoji: "♣️", ticket: 230000, highticket: 1990, exp: 250000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 76 },
	풀하우스: { emoji: "🃏", ticket: 260000, highticket: 2190, exp: 250000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 80 },
	곰찌: { emoji: "🧸", ticket: 300000, highticket: 2390, exp: 250000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 85 },
	초심: { emoji: "🌱", ticket: 350000, highticket: 2550, exp: 500000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 90 },
	벛꽃: { emoji: "🌸", ticket: 400000, highticket: 2750, exp: 500000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 95 },
	해피왕: { emoji: "🎲", ticket: 500000, highticket: 3000, exp: 500000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 100 },
	마왕: { emoji: "😈", ticket: 600000, highticket: 3250, exp: 750000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 106 },
	페가수스: { emoji: "🦄", ticket: 700000, highticket: 3600, exp: 750000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 112 },
	유령왕: { emoji: "👻", ticket: 800000, highticket: 4000, exp: 750000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 118 },
	왕왕왕: { emoji: "🐶", ticket: 900000, highticket: 4400, exp: 750000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 124 },
	용용용: { emoji: "🐉", ticket: 1000000, highticket: 4800, exp: 750000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 130 },
	피닉스: { emoji: "🐦‍🔥", ticket: 2000000, highticket: 5500, exp: 1000000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 138 },
	스타로드: { emoji: "🌠", ticket: 2250000, highticket: 6000, exp: 2500000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 146 },
	코스모스: { emoji: "🪐", ticket: 2500000, highticket: 6500, exp: 3000000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 154 },
	갤럭시: { emoji: "🌌", ticket: 2750000, highticket: 7000, exp: 3500000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 162 },
	초월자: { emoji: "🔱", ticket: 3000000, highticket: 7500, exp: 4000000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 172 },
	창세자: { emoji: "⚛️", ticket: 3250000, highticket: 8000, exp: 4500000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 182 },
	오리진: { emoji: "🧬", ticket: 3500000, highticket: 8500, exp: 5000000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 192 },
	이터널: { emoji: "♾️", ticket: 3750000, highticket: 9000, exp: 5500000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 202 },
	태양신: { emoji: "☀️", ticket: 4000000, highticket: 9500, exp: 6000000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 214 },
	월광신: { emoji: "🌙", ticket: 4250000, highticket: 10000, exp: 6500000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 226 },
	호월신: { emoji: "🌟", ticket: 4500000, highticket: 10500, exp: 7000000, low: 1.0, high: 1.5, bonusP: 0.7, experienceBonus: 238 }
};

const TIER_PET_SKILL_EXP = {
	"🪽 엠퍼러의 천공 날개": 100000,
	"🪬 올마이티의 전능 부적": 150000,
	"🤍 하얀하트의 순백 반지": 200000,
	"🩵 하늘하트의 창공 목걸이": 300000,
	"💛 노랑하트의 황금 팔찌": 400000,
	"💜 보라하트의 환상 보주": 500000,
	"❤️ 빨강하트의 맹세검": 650000,
	"🖤 블랙하트의 칠흑 대낫": 800000,
	"💖 반짝하트의 별빛 왕관": 1000000,
	"❤️‍🔥 열정하트의 화염 건틀릿": 1250000,
	"💘 화살하트의 운명 활": 1500000,
	"💗 두근하트의 설렘 마법봉": 1800000,
	"❤️‍🩹 심장하트의 수호 방패": 2200000,
	"💟 보라보라하트의 자수정 귀걸이": 2600000,
	"🫶 손하트의 인연 반지": 3000000,
	"♠️ 스페이드의 사신 흑창": 3500000,
	"♥️ 하트의 생명 목걸이": 4000000,
	"♦️ 다이아몬드의 불멸검": 4600000,
	"♣️ 클로바의 행운 지팡이": 5200000,
	"🃏 풀하우스의 승부 카드": 6000000,
	"🧸 곰찌의 수호 인형": 7000000,
	"🌱 초심의 모험가 단검": 8000000,
	"🌸 벚꽃의 천화앵검": 9000000,
	"🎲 해피왕의 운명 주사위": 10000000,
	"😈 마왕의 멸망검": 12000000,
	"🦄 페가수스의 성운 신창": 14000000,
	"👻 유령왕의 망령낫": 16000000,
	"🐶 왕왕왕의 수호왕 갑주": 18000000,
	"🐉 용용용의 용신 여의주": 21000000,
	"🐦‍🔥 피닉스의 불멸 성검": 25000000,
	"🌠 스타로드의 유성 단검": 30000000,
	"🪐 코스모스의 행성 고리": 35000000,
	"🌌 갤럭시의 은하 장궁": 40000000,
	"🔱 초월자의 시공 삼지창": 46000000,
	"⚛️ 창세자의 개벽 망치": 52000000,
	"🧬 오리진의 태초 발톱": 60000000,
	"♾️ 이터널의 무한 모래시계": 68000000,
	"☀️ 태양신의 홍염 대검": 78000000,
	"🌙 월광신의 초승달 낫": 88000000,
	"🌟 호월신의 일월쌍검": 100000000
};

//아이템정보
var itemInfoData = loadJsonFile(itemInfoPath);
var productionItemInfoData = itemInfoData;
var raidSpecialItem = itemInfoData.raidSpecialItem;
var castlePremiumItem = itemInfoData.castlePremiumItem;
var castleItem = itemInfoData.castleItem;
function applyItemInfoContext(nextItemInfoData) {
	itemInfoData = nextItemInfoData || productionItemInfoData;
	raidSpecialItem = itemInfoData.raidSpecialItem;
	castlePremiumItem = itemInfoData.castlePremiumItem;
	castleItem = itemInfoData.castleItem;
}
// 정보 응답기의 출석 제한에 사용할 한국시간 날짜 키를 반환하는 함수
function getInfoAttendanceKstDateKey() {
	var kst = new Date(Date.now() + 9 * 60 * 60 * 1000);
	var month = kst.getUTCMonth() + 1;
	var day = kst.getUTCDate();
	return String(kst.getUTCFullYear()) + (month < 10 ? "0" : "") + month + (day < 10 ? "0" : "") + day;
}

// 출석 전에도 열어 둘 정보·운영 안내 명령을 확인하는 함수
function isInfoAttendanceFreeCommand(msg, sender) {
	if (sender === "오픈채팅봇") return true;
	if (msg === "/도움말" || msg === "/명령어" || msg === "/공지" || msg === "/소식" || msg === "/문의" || msg === "/호이봇버전" || msg === "/모험시작") return true;
	if (isGlobalInfoCommandAllowed(sender, msg)) return true;
	return (isAdmin(sender) || isMaster(sender)) && isMatzangInfoOperatorCommandMessage(msg);
}

var messageFilterCaches = {};
setMessageFilterCache(readMessageFilterWords(initData), "PROD", false);
var messageFilterDevMemberPath = DEV_DATA_ROOT_PATH + "member.json";
try {
    setMessageFilterCache(new java.io.File(messageFilterDevMemberPath).exists() ? readMessageFilterWords(JSON.parse(FileStream.read(messageFilterDevMemberPath, "utf-8"))) : [], "DEV", false);
} catch (messageFilterDevError) {
    messageFilterCaches.DEV = { error: String(messageFilterDevError), text: JSON.stringify({ error: String(messageFilterDevError) }) };
}

// 데이터 로드 전에 Info가 실제 처리하는 조회 명령과 입력 형식을 확인하는 함수
function isInfoResponseCommand(msg) {
    return GLOBAL_CONFIG.infoCommands.indexOf(msg) !== -1 ||
        /^\/정보 +.+$/.test(msg) ||
        /^\/(?:타이틀목록|펫타이틀목록|미출석) /.test(msg) ||
        /^\/(?:티어가이드|펫정보가이드)(?:\s|$)/.test(msg) ||
        /^\/서버확인\s+\S(?:.*\S)?$/.test(msg);
}

function response(room, msg, sender, isGroupChat, replier, imageDB, packageName) {
    if (String(room) === "🥲30대반말방💬어른이된건사고였다🎙️보룸·수다·벙" || String(room) === "😎 2030 어 왔냐? 앉아 반말해🍿" || String(room) === "🚨30대 반말방💊도파민 비상사태💥" || String(room) === "🤩30대 월루 도파민 반말방❤️보룸,봇,친목" || String(room) === "🌷20대 30대 반말🌻친목/보룸/봇/벙🌻") return;
	var ctx = createCommandContext(isDevCommandMessage(msg), room);
	var prevCtx = enterCommandContext(ctx);
	try {
		replier = createContextReplier(replier, ctx);
		msg = String(msg || "").trim();
		if (ctx.isDev) {
			msg = stripDevCommandPrefix(msg);
			if (msg === "/ㅍㅍㅍ") msg = "ㅍㅍㅍ"; // 기존 포인트 단축어로 DEV 입력 정규화
		}
		if (/^\/(?:호특|후원|일톡변경|커뮤변경|일톡비번|커뮤비번|관리자명령어)(?:\s|$)/.test(msg)) return; // 방 운영 설정과 관리자 도움말은 Main에서만 처리
		if (getMessageFilterRequest(msg) || /^\/데이터이관(?:[ \t]+취소)?$/.test(msg)) return; // 관리 명령은 Main에서만 처리
		if (/^\/(?:길드서버이동|미니펫이름|미니펫외형)(?:\s|$)/.test(msg)) return; // 변경과 응답은 Main의 확인 흐름에서만 처리
		if (msg === "/세율5적용") return; // 1회 세율 보정의 권한·저장·응답은 Main에서만 처리
		if (ctx.isDev && /^\/(?:\d+(?:[ \t]+[^\r\n]+)?|1삭제|2취소)$/.test(msg)) msg = msg.substring(1);
		if (msg === "/초기화" || msg === "/댓글초기화" || msg === "/피드초기화" || msg === "1삭제" || msg === "2취소" || /^\d+(?:[ \t]+[^\r\n]+)?$/.test(msg)) return;
		if (msg === "/필터데이터정리" || msg === "/필터리스트") return;
		for (var infoResetIndex = 0; infoResetIndex < GLOBAL_CONFIG.manualReset.commands.length; infoResetIndex++) if (msg.indexOf(GLOBAL_CONFIG.manualReset.commands[infoResetIndex]) === 0) return;
		if (msg === "/글자수전체정리" || msg === "등록한다" || msg === "등록안한다" || msg === "/등록한다" || msg === "/등록안한다") return;
		if (!isInfoResponseCommand(msg)) return;
		if (containsMessageFilterWord(msg, getCachedMessageFilterWords(ctx.isDev))) return;

		if (ctx.isDev) {
			var missingDevFiles = getMissingDevDataFiles();
			if (missingDevFiles.length > 0) {
				replier.reply("❌ DEV 데이터가 준비되지 않았습니다.\nMaster가 dev/데이터백업을 먼저 실행해 주세요.\n\n누락 파일:\n- " + missingDevFiles.join("\n- "));
				return;
			}
			applyItemInfoContext(loadJsonFile(itemInfoPath));
		}
		// 회원 가방과 드라마 기록의 원문 게시가 완료되기 전에는 부분 결과를 표시하지 않음
		var dramaPendingPath = ctx.rootPath + GLOBAL_CONFIG.howolDrama.pendingName;
		if (!new java.io.File(dramaPendingPath).exists() && new java.io.File(dramaPendingPath + ".rollback").exists()) return;
		if (new java.io.File(dramaPendingPath).exists()) {
			var dramaPending = readInfoPendingJson(dramaPendingPath);
			if (!dramaPending || dramaPending.version !== 1 || !Object.prototype.hasOwnProperty.call(dramaPending, "pending") || dramaPending.pending !== null && !Array.isArray(dramaPending.pending)) throw new Error("호월드라마 게시 기록 오류");
			if (dramaPending.pending !== null) return;
		}
		var growthPendingPath = ctx.rootPath + GLOBAL_CONFIG.adventurePublication.pendingName;
		if (!new java.io.File(growthPendingPath).exists() && new java.io.File(growthPendingPath + ".rollback").exists()) return;
		if (new java.io.File(growthPendingPath).exists()) {
			var growthPending = readInfoPendingJson(growthPendingPath);
			if (!growthPending || growthPending.version !== 1 || !Object.prototype.hasOwnProperty.call(growthPending, "pending") || growthPending.pending !== null && !Array.isArray(growthPending.pending)) throw new Error("모험가 성장 게시 기록 오류");
			if (growthPending.pending !== null) return;
		}
		if (!runHalloweenInfoEntry("state", ctx)) return;
		var guildData = loadJsonFile(guildPath);
		if (isInfoCommandBlockedDuringGuildTerritoryWar(guildData, msg, ctx.isDev, false)) return;
		// 인형 저장 복구 전에는 부분 반영된 재화·매력 정보를 표시하지 않는다.
		if (new java.io.File(resolveActiveDataPath(DATA_ROOT_PATH + "dollIndex.json")).exists()) {
			var infoDollPending = readInfoPendingJson(DATA_ROOT_PATH + "dollPending.json");
			if (!infoDollPending || !Object.prototype.hasOwnProperty.call(infoDollPending, "pending")) throw new Error("인형 복구 기록 형식 오류");
			if (infoDollPending.pending !== null) return;
		}
		// 강탈 저장 복구가 끝나기 전에는 부분 반영된 포인트·펫 정보를 표시하지 않는다.
		var infoRobberyPendingPath = resolveActiveDataPath(DATA_ROOT_PATH + GLOBAL_CONFIG.miniPet.robberyHistory.pendingName);
		if (new java.io.File(infoRobberyPendingPath).exists()) {
			var infoRobberyPending = readInfoPendingJson(infoRobberyPendingPath);
			if (!infoRobberyPending || !Object.prototype.hasOwnProperty.call(infoRobberyPending, "pending") || (infoRobberyPending.pending !== null && !Array.isArray(infoRobberyPending.pending))) throw new Error("강탈 복구 기록 형식 오류");
			if (infoRobberyPending.pending !== null) return;
		}
		var infoAdventurePendingPath = resolveActiveDataPath(DATA_ROOT_PATH + GLOBAL_CONFIG.adventureQuest.historyPendingName);
		if (new java.io.File(infoAdventurePendingPath).exists()) {
			var infoAdventurePending = readInfoPendingJson(infoAdventurePendingPath);
			if (!infoAdventurePending || !Object.prototype.hasOwnProperty.call(infoAdventurePending, "pending") || (infoAdventurePending.pending !== null && !Array.isArray(infoAdventurePending.pending))) throw new Error("퀘스트 기록 복구 형식 오류");
			if (infoAdventurePending.pending !== null) return;
		}
		// 미니게임 지급 원문 게시가 끝나기 전에는 부분 반영된 포인트를 표시하지 않는다.
		var infoMiniPendingPath = resolveActiveDataPath(DATA_ROOT_PATH + "miniGamePending.json");
		if (new java.io.File(infoMiniPendingPath + ".rollback").exists() && !new java.io.File(infoMiniPendingPath).exists()) return;
		if (new java.io.File(infoMiniPendingPath).exists()) {
			var infoMiniPending = readInfoPendingJson(infoMiniPendingPath);
			if (!infoMiniPending || infoMiniPending.version !== 1 || !Object.prototype.hasOwnProperty.call(infoMiniPending, "pending") || infoMiniPending.pending !== null && !Array.isArray(infoMiniPending.pending)) throw new Error("미니게임 복구 기록 형식 오류");
			if (infoMiniPending.pending !== null) return;
		}
		let data = loadJsonFile(filePath);
		// 레이드 잠금은 MASTER·전역 정보 예외보다 우선하고 안내는 main.js에서만 출력한다.
		if (isInfoServerRaidLocked(data) && !isInfoServerRaidAdditionalCommand(msg)) return;
		if (data && data.member && data.member[sender] && !isInfoAttendanceFreeCommand(msg, sender)) {
			var attendanceMember = data.member[sender];
			if ((parseInt(attendanceMember.today, 10) || 0) <= 0) return;
		}
		var isGlobalInfoCommand = isGlobalInfoCommandAllowed(sender, msg);
		// 펫무쌍 제한 안내는 main.js에서 한 번 출력하고 Info 응답은 차단합니다.
		if (data && data.petMusou && data.petMusou.active && !isGlobalInfoCommand && !(isMaster(sender) || isAdmin(sender) || sender === "오픈채팅봇")) return;
		if (!isGlobalInfoCommand && !isGroupChat && !hasInfoPrivateChatPass(data, sender)) {
			return;
		}
		var isMatzangOperator = isMaster(sender) || isAdmin(sender) || sender === "오픈채팅봇"; // 맞짱필드 중 관리 정보 명령 사용 가능 대상
		var isMatzangInfoOperatorCommand = isMatzangOperator && isMatzangInfoOperatorCommandMessage(msg); // Info.js 관리 명령 여부
		if (data && data.matzangField && data.matzangField.active === true && data.matzangField.resting !== true && !isGlobalInfoCommand && !isMatzangInfoOperatorCommand) {
			return;
		}
		if (isAccountSuspensionBlockedMessage(msg) && isAccountSuspended(data, sender)) {
			replier.reply("계정정지 상태입니다 호월고객센터로 문의해주세요");
			return;
		}
		if (!isGlobalInfoCommand && !isOrderLogRoomBot(sender) && data && data.member && data.member[sender] && data.member[sender].agree != true) {
			return;
		}
		var petData, petSkillData, titleData, petTitleData; // 공통 제한 검사 후 실제 사용하는 명령에서만 로드

		if ((msg === "/정보" || /^\/정보 +.+$/.test(msg)) && (isAdminIdentity(sender) || isMasterIdentity(sender))) {
			petData = loadJsonFile(memberPetPath);
			titleData = loadJsonFile(memberTitlePath);
			var targetUser = msg.substring("/정보".length).trim();
			if (data.member[targetUser]) {
				let memberInfo = data.member[targetUser];
				let titleInfo = titleData.member[targetUser];
				if (memberInfo) {
					var targetEducationPath = resolveActiveDataPath(DATA_ROOT_PATH + GLOBAL_CONFIG.gmEducation.fileName);
					var targetEducationFile = new java.io.File(targetEducationPath);
					var targetEducationStamp = targetEducationFile.exists() ? String(targetEducationFile.lastModified()) + ":" + targetEducationFile.length() : "missing";
					var targetEducationCached = gmEducationInfoCache[targetEducationPath];
					if (!targetEducationCached || targetEducationCached.stamp !== targetEducationStamp) {
						var targetEducationStore = targetEducationFile.exists() ? requireGmEducationStore(loadJsonFile(targetEducationPath)) : { version: 1, users: {} };
						targetEducationCached = { stamp: targetEducationStamp, store: targetEducationStore };
						gmEducationInfoCache[targetEducationPath] = targetEducationCached;
					}
					var targetEducationPending = new java.io.File(resolveActiveDataPath(DATA_ROOT_PATH + GLOBAL_CONFIG.gmEducation.pendingName)).exists();
					var targetEducationPlan = getGmEducationPlan(targetEducationCached.store, memberInfo, targetEducationPending), targetEducationCount = targetEducationPlan.count; // 조회 대상자의 확정 교육 챕터 수
					let currentExp = memberInfo.exp;
					let nextLevelExp = getInfoLevelRequiredExperience(memberInfo.lv);
					let totallike = memberInfo.like;
					if (memberInfo.like0) {
						totallike += memberInfo.like0;
					}
					let activeTitle = getTitle(memberInfo, titleInfo);
					let bagItems = memberInfo.bag;
					let bagOutput = generateBagOutput(bagItems).bagOutput;

					let titleList = titleInfo ? titleInfo.title.list : [];
					let titleOutput = "";
					if (titleList && titleList.length > 0) {
						titleOutput = ".\n";
						titleList.forEach((title, index) => {
							if (titleInfo.title.num == index + 1) {
								titleOutput += "☞" + (index + 1) + ". " + title.name + "\n";
							} else {
								titleOutput += "   " + (index + 1) + ". " + title.name + "\n";
							}
						});
						titleOutput = titleOutput.trim();
					}
					var resultmsg = "";
					if (activeTitle) {
						resultmsg += "• " + activeTitle + "\n";
					}
					resultmsg += "• " + (data.member[targetUser].server ? formatInfoServerRaidServer(data, data.member[targetUser].server) + "\n" : "");
					if (petData[targetUser] && petData[targetUser].newimg) {
						petData[targetUser].petimg = petData[targetUser].newimg;
					}
					let voicecheck = "• 검색인증: " + (memberInfo.voicecheck ? "완료" : "미완료") + "\n";

					var myGuildInfo = getMyGuildInfo(data, guildData, targetUser);
					if (data.member[targetUser] && data.member[targetUser].firstSponsor === true) {
						resultmsg += "• 🐹호이월드 후원자🐹\n";
					} else {
						resultmsg += "• 🐹호월 미후원자🐹\n";
					}
					resultmsg +=
						"• [" +
						checkRank(data, petData, guildData, targetUser) +
						"] 님의 종합 정보\n" +
						voicecheck +
						"• 길드: " +
						(myGuildInfo ? myGuildInfo.guild.name + "(" + myGuildInfo.guild.mark + ")" : " 없음") +
						"\n" +
						"• 모험가 칭호: " + getInfoAdventureLevelTitle(memberInfo.lv) + "\n" +
						"• 레벨: " + memberInfo.lv + "\n" +
						(targetEducationCount === getGmEducationChapterCount() ? "🎓 호월 교육 수료자 · " + targetEducationCount + "/" + getGmEducationChapterCount() : "📘 호월 교육 " + targetEducationCount + "/" + getGmEducationChapterCount() + " · 다음 " + targetEducationPlan.next + "챕터") + "\n" +
						"• 가입일: " +
						formatDate(memberInfo.join) +
						"\n" +
						"• 최근 출석일: " +
						formatDate(memberInfo.recent) +
						"\n• 다이아💎: " +
						numberWithCommas(memberInfo.diamond || 0) +
						"개\n• 보유 포인트: 🅟" +
						numberWithCommas(memberInfo.point) +
						"\n" +
						allsee +
						"• 총 출석일: " +
						memberInfo.cnt +
						"일\n" +
						"• 타이틀 개수: " +
						titleList.length +
						"개\n" +
						"• 경험치: " +
						formatInfoAdventureExperience(currentExp) +
						" / " +
						formatInfoAdventureExperience(nextLevelExp) +
						" (" +
						Math.floor((currentExp / nextLevelExp) * 100) +
						"%)\n" +
						"• ♥ x " +
						memberInfo.like +
						" (누적 : " +
						totallike +
						")\n" +
						"• 펫: " +
						(petData[targetUser] ? petData[targetUser].petimg + petData[targetUser].petname + " 💕" + petData[targetUser].petexp : "없음") +
						"\n" +
						"• 가방: " +
						bagOutput +
						"\n" +
						"• 타이틀: " +
						titleOutput;
					if (
						sender != "호이 남" &&
						sender != "희재 남" &&
						sender != "메메 남" &&
						sender != "콘트 남" &&
						sender != "나나 남" &&
						sender != "감자 여" &&
						sender != "반지 여" &&
						sender != "성준 남" &&
						sender != "리리 여" &&
						sender != "맹구 여" &&
						sender != "쟈기 여" &&
						sender != "벨라 여" &&
						sender != "반지 여" &&
						sender != "라면 남" &&
						sender != "조사 남"
					) {
						Api.replyRoom(room91, "- 정보조회자: " + sender + "\n- 검색: " + targetUser + "");
					}
					replier.reply(resultmsg);
				}
			} else {
				replier.reply("[" + targetUser + "] 님은 등록되지 않은 유저입니다.");
			}
		}
		if (msg === "/포인트" || msg === "ㅍㅍㅍ") {
			if (data.member && data.member[sender]) {
				runHalloweenInfoEntry("view", ctx, data, sender);
				ctx.halloweenScreen = true;
				var pointDiamond = data.member[sender].diamond || 0;
				var pointMessage = getInfoHoiPassPremiumHeader(data, sender) + "[" + checkRank(data, petData, guildData, sender) + "] 님의 포인트\n🅟" + numberWithCommas(data.member[sender].point) + "\n💎: " + numberWithCommas(pointDiamond) + "개";
				if (ctx.halloweenState && ctx.halloweenState.active) pointMessage += "\n" + getHalloweenCandyLine(ctx, true).trim();
				if (hasInfoPrivateChatPass(data, sender)) {
					var pointActivityData = loadJsonFile(petHomeActivityFile);
					var pointUnreadAlertCount = getInfoUnreadPetHomeAlertCount(pointActivityData, sender);
					if (pointUnreadAlertCount > 0) pointMessage += "\n🔔: " + numberWithCommas(pointUnreadAlertCount) + "개";
				}
				replier.reply(pointMessage);
			}
		}
		if (msg === "/레벨") {
			if (data.member[sender]) {
				var levelInfo = buildInfoLevelMessage(data, petData, guildData, sender) + "\n📖 전체 매력 내역: /내정보 매력";
				replyInfoLevelCard(replier, data.member[sender].lv);
				replier.reply(levelInfo);
			}
		}
		if (msg === "/내정보 매력") {
			if (!data.member || !data.member[sender]) return;
			ctx.halloweenScreen = true;
			petData = loadJsonFile(memberPetPath);
			petSkillData = loadJsonFile(petSkillDataPath);
			titleData = loadJsonFile(memberTitlePath);
			var selfHome = loadJsonFile(homeDataFile);
			var selfTitle = titleData && titleData.member ? titleData.member[sender] : null;
			var dollDetails = readSelfInfoDollCharm(petData[sender], sender);
			replier.reply(buildSelfInfoCharm(data, petData, guildData, selfHome, petSkillData, selfTitle, sender, dollDetails));
			return;
		}
		if (msg === "/내정보") {
			ctx.halloweenScreen = true;
			if (!data.member || !data.member[sender]) {
				return;
			}
			petData = loadJsonFile(memberPetPath);
			titleData = loadJsonFile(memberTitlePath);
			petTitleData = loadJsonFile(petTitlePath);
			petSkillData = loadJsonFile(petSkillDataPath);
			var educationInfoPath = resolveActiveDataPath(DATA_ROOT_PATH + GLOBAL_CONFIG.gmEducation.fileName);
			var educationInfoFile = new java.io.File(educationInfoPath);
			var educationInfoStamp = educationInfoFile.exists() ? String(educationInfoFile.lastModified()) + ":" + educationInfoFile.length() : "missing";
			var educationCached = gmEducationInfoCache[educationInfoPath];
			if (!educationCached || educationCached.stamp !== educationInfoStamp) {
				var educationInfoStore = educationInfoFile.exists() ? requireGmEducationStore(loadJsonFile(educationInfoPath)) : { version: 1, users: {} };
				educationCached = { stamp: educationInfoStamp, store: educationInfoStore };
				gmEducationInfoCache[educationInfoPath] = educationCached;
			}
			var educationInfoPending = new java.io.File(resolveActiveDataPath(DATA_ROOT_PATH + GLOBAL_CONFIG.gmEducation.pendingName)).exists();
			var educationInfoPlan = getGmEducationPlan(educationCached.store, data.member[sender], educationInfoPending);

			var homeData = initSweetHomeUser(loadJsonFile(homeDataFile), sender);
			var titleInfo = titleData && titleData.member ? titleData.member[sender] : null;
			replier.reply(buildSelfInfoSummary(data, petData, guildData, homeData, petSkillData, titleInfo, petTitleData, sender, educationInfoPlan.count, educationInfoPlan.next));
			return;
		}

		if (msg === "/타이틀목록") {
			titleData = loadJsonFile(memberTitlePath);
			if (titleData.member[sender]) {
				let memberInfo = data.member[sender];
				if (memberInfo) {
					let titleList = titleData.member[sender].title.list;
					let titleNum = titleData.member[sender].title.num;
					if (titleList && titleList.length > 0) {
						let titleOutput = "[" + checkRank(data, petData, guildData, sender) + "]님의 타이틀 목록\n\n";
						if (titleList.length >= 10) {
							titleOutput += "타이틀 10개 이상 보유자\n" + allsee;
						}
						titleList.forEach((title, index) => {
							if (index + 1 == titleNum) {
								titleOutput += "☞ ";
							}
							titleOutput += index + 1 + ". " + title.name + "\n";
						});
						titleOutput = titleOutput.trim();
						replier.reply(titleOutput);
					} else {
						replier.reply("보유 타이틀이 없습니다.");
					}
				}
			}
		} else if (msg.startsWith("/타이틀목록 ") && (isAdmin(sender) || sender == "쌍팔 남")) {
			titleData = loadJsonFile(memberTitlePath);
			let regexTitleList = /\/타이틀목록\s+([^]+)/;
			let matchTitleList = msg.match(regexTitleList);
			if (matchTitleList) {
				var targetUser = matchTitleList[1].substr(0, 4);
				let memberInfo = data.member[targetUser];
				if (memberInfo) {
					let titleList = titleData.member[targetUser].title.list;
					let titleNum = titleData.member[targetUser].title.num;
					if (titleList && titleList.length > 0) {
						let titleOutput = "[" + checkRank(data, petData, guildData, targetUser) + "]님의 타이틀 목록\n\n";
						if (titleList.length >= 10) {
							titleOutput += "타이틀 10개 이상 보유자\n" + allsee;
						}
						titleList.forEach((title, index) => {
							if (index + 1 == titleNum) {
								titleOutput += "☞ ";
							}
							titleOutput += index + 1 + ". " + title.name + "/획득일:" + formatDateTime(title.inDate) + "/가격: 🅟" + numberWithCommas(title.price) + "\n";
						});
						titleOutput = titleOutput.trim();
						replier.reply(titleOutput);
					} else {
						replier.reply("보유 타이틀이 없습니다.");
					}
				} else {
					replier.reply(targetUser + "는(은) 존재하지 않는 사용자입니다.");
				}
			} else {
				replier.reply("올바른 사용법은 /타이틀목록 [유저명] 입니다.");
			}
		}
		if (msg === "/펫타이틀목록") {
			petTitleData = loadJsonFile(petTitlePath);
			if (petTitleData.member[sender]) {
				let petTitleList = petTitleData.member[sender].title.list;
				let petTitleNum = petTitleData.member[sender].title.num;

				if (petTitleList && petTitleList.length > 0) {
					let titleOutput = "[" + checkRank(data, petData, guildData, sender) + "]님의 펫 타이틀 목록\n\n";
					if (petTitleList.length > 10) {
						titleOutput += "펫 타이틀 10개 이상 보유자\n" + allsee;
					}
					petTitleList.forEach((title, index) => {
						if (index + 1 == petTitleNum) {
							titleOutput += "☞ ";
						}
						titleOutput += index + 1 + ". " + title.name + "\n";
					});
					replier.reply(titleOutput.trim());
				} else {
					replier.reply("보유한 펫 타이틀이 없습니다.");
				}
			} else {
				replier.reply("펫 타이틀 정보가 없습니다.");
			}
		} else if (msg.startsWith("/펫타이틀목록 ") && (isAdmin(sender) || sender == "쌍팔 남")) {
			petTitleData = loadJsonFile(petTitlePath);
			let regexPetTitleList = /\/펫타이틀목록\s+([^]+)/;
			let matchPetTitleList = msg.match(regexPetTitleList);
			if (matchPetTitleList) {
				var targetUser = matchPetTitleList[1].substr(0, 4);
				if (petTitleData.member[targetUser]) {
					let petTitleList = petTitleData.member[targetUser].title.list;
					let petTitleNum = petTitleData.member[targetUser].title.num;

					if (petTitleList && petTitleList.length > 0) {
						let titleOutput = "[" + checkRank(data, petData, guildData, targetUser) + "]님의 펫 타이틀 목록\n\n";
						if (petTitleList.length > 10) {
							titleOutput += "펫 타이틀 10개 이상 보유자\n" + allsee;
						}
						petTitleList.forEach((title, index) => {
							if (index + 1 == petTitleNum) {
								titleOutput += "☞ ";
							}
							titleOutput += index + 1 + ". " + title.name + "/획득일: " + formatDateTime(title.inDate) + "/가격: 🅟" + numberWithCommas(title.price) + "\n";
						});
						replier.reply(titleOutput.trim());
					} else {
						replier.reply("보유한 펫 타이틀이 없습니다.");
					}
				} else {
					replier.reply(targetUser + "님의 펫 타이틀 정보가 없습니다.");
				}
			} else {
				replier.reply("올바른 사용법은 /펫타이틀목록 [유저명] 입니다.");
			}
		}

		if (msg === "/출석목록") {
			let userList = data.attend_list || [];
			// 출석 유저 표시 문자열 생성 함수
			let formatAttendanceUser = function (user, index, startRank) {
				let memberInfo = data.member && data.member[user];
				let rankEmoji = getMemberRankEmojiForDisplay(memberInfo);
				return index + startRank + ". [" + rankEmoji + user + "]";
			};
			let userListText1 =
				userList.length > 0
					? userList
							.slice(0, 10)
							.map(function (user, index) {
								return formatAttendanceUser(user, index, 1);
							})
							.join("\n")
					: "출석한 유저가 없습니다.";
			let userListText2 =
				userList.length > 10
					? userList
							.slice(10)
							.map(function (user, index) {
								return formatAttendanceUser(user, index, 11);
							})
							.join("\n")
					: "";
			replier.reply("출석한 유저 목록:\n" + userListText1 + allsee + "\n" + userListText2);
		}
		if (msg === "/상점") {
			var shopPetSkillData = loadJsonFile(petSkillDataPath);
			var shopTaxRate = getPointShopTaxRate(data, shopPetSkillData);
			let itemList = getPointShopNumberedItems(data).map(function (row) {
                var itemName = row.name;
				let itemDetails = data.shop[itemName];
				let itemPrice = numberWithCommas(itemDetails);
				let itemTax = ""; //  세금
				if (shopTaxRate > 0) {
					// 세율이 존재하는 경우, 세금 계산 로직
					let taxRate = shopTaxRate; // 실제 적용 세율
					let taxAmount = itemDetails * (taxRate / 100); // 세금 계산
					itemTax = "\n(세금: 🅟" + numberWithCommas(taxAmount.toFixed(0)) + ")"; // 소수점 이하 버림
				}
				var itemDescription = itemName === GLOBAL_CONFIG.serverTransfer.itemName ? "\n└ " + GLOBAL_CONFIG.serverTransfer.description : "";
				return row.number + ". " + itemName + " : 🅟" + numberWithCommas(itemPrice) + itemTax + itemDescription;
			});
			if (itemList.length > 0) {
				var lordGuildText = "";

				if (data.HoiCastle && data.HoiCastle.lord) {
					var myGuildInfo = getMyGuildInfo(data, guildData, data.HoiCastle.lord);

					if (myGuildInfo && !myGuildInfo.error && myGuildInfo.guild) {
						lordGuildText = "\n점령중인 길드: " + myGuildInfo.guild.name;
						if (myGuildInfo.guild.mark) {
							lordGuildText += "(" + myGuildInfo.guild.mark + ")";
						}
					}
				}

				let taxRate = data.HoiCastle ? "\n호월킹덤 영주: 🏰" + data.HoiCastle.lord + lordGuildText + "\n(세금💲: " + shopTaxRate + "%)" : null;

				let responseMessage = "🛍호월킹덤 포인트 상점🛍\n" + (taxRate ? taxRate : "") + "\n\n(구매방법:/구매 [번호] [갯수])\n" + "※ 1회 최대 " + numberWithCommas(GLOBAL_CONFIG.pointShop.limits.maxPurchaseQuantity) + "개 구매 가능\n" + "※ 상품을 보시려면 전체보기를 눌러주세요\n";
				// ✅ 여기! 아이템 리스트 출력 직전에 allsee 삽입
				if (typeof allsee !== "undefined") {
					responseMessage += allsee + "\n";
				}

				responseMessage += itemList.join("\n");

				replier.reply(responseMessage);
			} else {
				replier.reply("상점에 아이템이 없습니다.");
			}
		}
		if (msg.startsWith("/미출석 ") && isAdmin(sender)) {
			const regexAttend = /\/미출석\s+(\d+)\s*$/;
			const matchAttend = msg.match(regexAttend);
			if (matchAttend) {
				const daysAgo = parseInt(matchAttend[1], 10);
				const currentDate = getCurrentDate();
				const Userlist = Object.keys(data.member) || [];
				const totalUsers = Userlist.length;
				const inactiveUsers = Userlist.filter((userName) => {
					const lastAttendanceDate = (data.member[userName] && data.member[userName].recent) || "";
					return lastAttendanceDate < currentDate - (daysAgo - 1);
				});
				const numInactiveUsers = inactiveUsers.length;
				replier.reply(
					"전체 등록인원 " + totalUsers + "중 " + numInactiveUsers + "명의 사용자가 최근" + daysAgo + "일 내에 ㅊㅊ하지 않았습니다.\n해당일자내 ㅊㅊ인원 : " + (totalUsers - numInactiveUsers)
				);
				const replyMessage2 = "미출첵 명단 \n\n" + inactiveUsers.join(", ");
				replier.reply(replyMessage2);
			}
		}
		if (msg === "/미니펫대전순위") {
			petData = loadJsonFile(memberPetPath);
			let ranking = [];
			for (let user in petData) {
				if (petData[user].miniPetBattle && petData[user].miniPetBattle.win >= 50) {
					ranking.push({
						user: user,
						win: petData[user].miniPetBattle.win,
						lose: petData[user].miniPetBattle.lose
					});
				}
			}

			// 정렬 : 승 많은 순 → 패 적은 순 → 이름 가나다
			ranking.sort((a, b) => {
				if (b.win !== a.win) return b.win - a.win;
				if (a.lose !== b.lose) return a.lose - b.lose;
				return a.user.localeCompare(b.user, "ko");
			});

			let resultMsg = "🐹 [ 미니펫 대전 순위 ] 🐹\n(승리 → 적은 패배 → 가나다, 50승 이상만 표시)\n\n";
			if (ranking.length === 0) {
				resultMsg += "아직 50승 이상 유저가 없습니다.";
			} else {
				for (let i = 0; i < ranking.length; i++) {
					if (i === 10 && typeof allsee !== "undefined") {
						resultMsg += allsee;
					}
					let total = ranking[i].win + ranking[i].lose;
					let rate = total > 0 ? Math.round((ranking[i].win / total) * 100) : 0;
					resultMsg += i + 1 + "등 [" + checkRank(data, petData, guildData, ranking[i].user) + "] : " + ranking[i].win + "승 " + ranking[i].lose + "패 (" + rate + "%)\n";
				}
			}

			replier.reply(resultMsg.trim());
			return;
		}

		if (msg === "/미니펫대전승률" || msg === "/미니펫승률순위") {
			petData = loadJsonFile(memberPetPath);
			let ranking = [];
			for (let user in petData) {
				let battle = petData[user].miniPetBattle;
				if (battle && battle.win + battle.lose >= 50) {
					let total = battle.win + battle.lose;
					let rate = total > 0 ? Math.round((battle.win / total) * 100) : 0;
					ranking.push({
						user: user,
						win: battle.win,
						lose: battle.lose,
						rate: rate
					});
				}
			}

			// 정렬 : 승률 높은 순 → 승 많은 순 → 패 적은 순 → 이름 가나다
			ranking.sort((a, b) => {
				if (b.rate !== a.rate) return b.rate - a.rate;
				if (b.win !== a.win) return b.win - a.win;
				if (a.lose !== b.lose) return a.lose - b.lose;
				return a.user.localeCompare(b.user, "ko");
			});

			let resultMsg = "🐹 [ 미니펫 대전 승률 ] 🐹\n(50판 이상, 승률 → 승리 → 적은 패배 → 가나다)\n\n";
			if (ranking.length === 0) {
				resultMsg += "아직 50판 이상 대전 기록을 가진 유저가 없습니다.";
			} else {
				for (let i = 0; i < ranking.length; i++) {
					if (i === 10 && typeof allsee !== "undefined") {
						resultMsg += allsee;
					}
					resultMsg += i + 1 + "등 [" + checkRank(data, petData, guildData, ranking[i].user) + "] : " + ranking[i].win + "승 " + ranking[i].lose + "패 (" + ranking[i].rate + "%)\n";
				}
			}

			replier.reply(resultMsg.trim());
			return;
		}

		if (msg === "/펫강순위") {
			petData = loadJsonFile(memberPetPath);
			let petUpgradeRanking = generatePetUpgradeRanking(petData, data.member);
			let resultMsg = "🐾 펫 강화 순위 🐾\n\n";
			resultMsg += petUpgradeRanking.rankingMsg1 + allsee + petUpgradeRanking.rankingMsg2;
			replier.reply(resultMsg);
		} else if (msg === "/누좋순위") {
			let like2Ranking = generatelike2Ranking(data.member);
			let resultMsg = "💓 누적 좋아요 순위 💓\n\n";
			resultMsg += like2Ranking.rankingMsg1 + allsee + like2Ranking.rankingMsg2;
			replier.reply(resultMsg);
		} else if (msg === "/영주수익순위") {
			let rankData = generateEarningsRanking(data.member);
			let resultMsg = "🏰 영주 수익 순위 🏰\n\n";
			resultMsg += rankData.rankingMsg1 + allsee + rankData.rankingMsg2;
			replier.reply(resultMsg);
		} else if (msg === "/반지순위") {
			replier.reply("반지순위는 펜던트 콘텐츠 전환으로 종료되었습니다.");
		} else if (msg === "/종합순위" || msg === "ㅈㅈㅈ") {
			petData = loadJsonFile(memberPetPath);
			petSkillData = loadJsonFile(petSkillDataPath) || {};
			let homeData = loadJsonFile(homeDataFile);
			homeData = initSweetHomeUser(homeData, sender);
			let rankData = generateRanking(data, petData, homeData, petSkillData, guildData);
			let serverRows = buildServerRankingRows(rankData.rows, data);
			replier.reply(buildCombinedServerRankingMessage(serverRows, sender, data, petData, guildData));
			replier.reply(buildWorldOverallRankingMessage(rankData.rows, sender, data, petData, guildData));
		} else if (msg === "/서버순위") {
			petData = loadJsonFile(memberPetPath);
			petSkillData = loadJsonFile(petSkillDataPath) || {};
			let homeData = loadJsonFile(homeDataFile);
			homeData = initSweetHomeUser(homeData, sender);
			let rankData = generateRanking(data, petData, homeData, petSkillData, guildData);
			replier.reply(buildCombinedServerRankingMessage(buildServerRankingRows(rankData.rows, data), sender, data, petData, guildData));
		}

		if (msg == "/티어순위") {
			let userPoints = {};
			let members = data.member;

			for (let user in members) {
				if (!members || !members[user]) continue;

				userPoints[user] = getTierRankingPoints(members[user]);
			}

			let sortedUsers = sortTierRankingUsers(userPoints);

			let rankingMsg1 = ""; // 상위 10위
			let rankingMsg2 = ""; // 나머지

			for (let i = 0; i < sortedUsers.length; i++) {
				let username = sortedUsers[i];
				let point = userPoints[username];
				let Rsender = getMemberRankEmojiForDisplay(members[username]) + username;
				let rankEmoji = getRankEmoji(i + 1);
				let line = rankEmoji + Rsender + " - pt: " + numberWithCommas(point) + "\n";

				if (i < 10) {
					rankingMsg1 += line;
				} else {
					rankingMsg2 += line;
				}
			}

			resultMsg = "🌟티어 순위🌟\n\n[🎟일반 1pt 🎫고급 300pt 적용]\n";
			resultMsg += rankingMsg1.trim();
			resultMsg += allsee + "\n";
			resultMsg += rankingMsg2;

			replier.reply(resultMsg);
		}

		if (msg === "/티어확인") {
			replier.reply(buildTierStatusMessage(data, guildData, sender));
			return;
		}

		if (/^\/티어가이드(?:\s|$)/.test(msg)) {
			var tierGuideNick = data.member[sender] ? checkRank(data, null, guildData, sender) : sender;
			replier.reply(buildTierGuideMessage(msg, tierGuideNick));
			return;
		}

		if (msg === "/펫상태") {
			petData = loadJsonFile(memberPetPath);
			let petInfo = petData[sender];
			if (petInfo.petname) {
				if (petInfo.newimg) {
					petInfo.petimg = petInfo.newimg;
				}
				replier.reply(petInfo.petimg);
			}
		}
		if (msg === "/미니펫통계") {
			petData = loadJsonFile(memberPetPath);
			var miniPetData = loadJsonFile(miniPetPath);
			let output = getMiniPetGradeStats(petData, miniPetData.gradeTable);
			if (!output.includes("등급")) {
				replier.reply("📦 보유 중인 미니펫이 없습니다.");
			} else {
				replier.reply(output);
			}
		}

		if (/^\/펫정보가이드(?:\s|$)/.test(msg)) {
			var petGuideNick = data.member[sender] ? checkRank(data, null, guildData, sender) : sender;
			var petGuideSent = replier.reply(buildPetInfoGuideMessage(msg, petGuideNick));
			if (/^\/펫정보가이드[ \t]+5$/.test(msg) && petGuideSent !== false) writeAdventureQuestPetInfoReceipt(data.member[sender], "petInfoGuideViewed");
			return;
		}

		if (msg === "/펫정보" || msg === "/ㅎ" || msg === "ㅁㅁㅁ") {
			petData = loadJsonFile(memberPetPath);
			petSkillData = loadJsonFile(petSkillDataPath) || {};
			var homeData = loadJsonFile(homeDataFile);
			homeData = initSweetHomeUser(homeData, sender);
			var petExploreData = loadJsonFile(petExplorePath);
			var trialTower = loadJsonFile(trialTowerPath);
			var petInfo = petData[sender];

			var castleBattleData = loadJsonFile(castleBattlePath);

			if (!petInfo || !petInfo.petname) {
				replier.reply("펫을 먼저 생성해주세요.");
				return;
			}
			petTitleData = loadJsonFile(petTitlePath);
			var equippedPetTitle = getTitle(null, petTitleData.member[sender]);

			// 이미지/기본값 보정
			if (petInfo.newimg) petInfo.petimg = petInfo.newimg;
			if (!petInfo.upgrade) petInfo.upgrade = 0;
			if (!petInfo.petexp) petInfo.petexp = 0;

			// 홈 매력
			var homeTotalExp = getHomeTotalExp(homeData, sender) || 0;

			// 치명타
			var effectivePetUpgrade = calculateEffectivePetUpgradeLevel(sender, data, petData);
			var critChance = getCritChance(effectivePetUpgrade);

			// 친밀도
			var intimacyRank = getIntimacyUserRank(data, sender); // 친밀도 랭킹

			// 레이드/캐슬 원본 수치(기존 /펫정보식)
			var castleRaidCommon = {}; // 같은 조회의 레이드→캐슬 순서를 유지하며 순수 입력만 공유
			var raidExpNum = calculateRaidExp(sender, data, petData, homeData, petSkillData, false, guildData, castleRaidCommon) || 0;
			var castleExpNum = calculateCastleExp(sender, data, petData, homeData, petSkillData, false, guildData, castleRaidCommon) || 0;

			// 종합매력(/종합순위 공식과 동일)
			var memberRankingTotalExp = castleExpNum + raidExpNum + calculatePetUpgradeCharm(sender, data, petData); // 순위 비교에는 반올림 전 기존 합산값 사용
			var totalExpNum = parseInt(memberRankingTotalExp, 10);
			if (isNaN(totalExpNum)) totalExpNum = 0;

			// 약식 표기
			var raidShort = formatKoreanShort(raidExpNum);
			var castleShort = formatKoreanShort(castleExpNum);

			// 랭킹/칭호
			var memberRank = getMemberRank(sender, data, petData, homeData, petSkillData, guildData, memberRankingTotalExp);

			// 펫강화 라인
			var critMul = getCritMultiplier(effectivePetUpgrade);

			var skillStore = initPetSkillUser(petSkillData, sender);
			var skillSlot = getPetSkillSlotCount(data, petSkillData, sender);

			// 일퀘 기록: 시련탑 목표
			var petQuests = getDailyQuestStatus(data, petData, guildData, sender);
			var towerUsed = petQuests.towerUsed, towerMax = petQuests.towerGoal;
			var towerFloor = trialTower.user && trialTower.user[sender] ? trialTower.user[sender].floor || 0 : 0;

			// 일퀘 기록: 캐슬대전 목표
			var battleObj = data.member[sender] && data.member[sender].battle ? data.member[sender].battle : null;
			var castleUsed = petQuests.castleUsed, castleMax = petQuests.castleGoal;
			var castleScore = battleObj ? battleObj.score || 0 : 0;
			var castleRankName = getCastleBattleRankEmoji(castleScore, castleBattleData);

			// 일퀘 기록: 미니펫대전 목표
			var miniBattle = petData[sender] && petData[sender].miniPetBattle ? petData[sender].miniPetBattle : { win: 0, lose: 0, count: 0 };
			var miniWin = miniBattle.win || 0;
			var miniLose = miniBattle.lose || 0;
			var miniTotal = miniWin + miniLose;
			var miniRate = miniTotal > 0 ? ((miniWin / miniTotal) * 100).toFixed(2) : "0.00";
			var miniUsed = petQuests.miniUsed, miniMax = petQuests.miniGoal;

			var rec = petExploreData.record && petExploreData.record[sender] ? petExploreData.record[sender] : null;
			var win = rec && typeof rec.win === "number" ? rec.win : 0;

			var dailyRewardText = "📋 일퀘 보상: " + (petQuests.dailyRewardDone ? "지급 완료" : petQuests.isComplete ? "수령 가능" : "미지급");
			var hasPassDailyQuest = petQuests.hasPassDailyQuest;
			var hasPremiumPass = petQuests.hasPremiumDailyQuest;
			var passHeartGiveUsed = petQuests.passHeartGiveUsed;
			var passDollDrawUsed = petQuests.passDollDrawUsed;
			var homeAlertOpenUsed = petQuests.homeAlertOpenUsed;
			var passDailyIconMsg = hasPassDailyQuest
				? (hasPremiumPass ? "[👑호프 전용]" : "[🐶호패 전용]") + "[💗" + getC(passHeartGiveUsed >= GLOBAL_CONFIG.daily.passHeartGiveMax) + "][🧸" + getC(passDollDrawUsed >= GLOBAL_CONFIG.daily.passDollDrawMax) + "][🔔" + getC(homeAlertOpenUsed >= GLOBAL_CONFIG.daily.passHomeAlertOpenMax) + "]\n"
				: ""; // 패스 회원에게만 전용 3종 완료 아이콘 표시
			var dailyLeft = petQuests.weeklyMax - petQuests.weeklyUsed; // 주간 목표까지 남은 일일 보상 횟수
			var exploreLeft = petQuests.weeklyExploreMax - petQuests.weeklyExplore;

			// 메신저봇전용: /펫정보의 몬스터 슬롯 잔량 표시 (공통 펫정보는 별도)
			var infoSlotState;
			if (data.monsterSlotStorage !== undefined) {
				var infoSlotStore = loadJsonFile(DATA_ROOT_PATH + GLOBAL_CONFIG.monsterSlotStorage.fileName);
				infoSlotState = getInfoMonsterSlotStorageState(data, sender, infoSlotStore);
			}
			var slot = buildInfoMonsterSlotStatus(data.member[sender], getEquippedPetSkillNames(petSkillData, sender), sender, hasPremiumPass, Date.now(), infoSlotState);
			var nick = checkRank(data, petData, guildData, sender);
			var resultMsg = "[" + nick + "] 님\n";
			if (typeof equippedPetTitle === "string" && equippedPetTitle.trim()) resultMsg += "🏷️ 「" + equippedPetTitle + "」\n";
			var displayPetName = (petInfo.petname + " " + (petInfo.petimg || "")).trim(); // 이름이 공백인 기존 펫은 외형만 표시
			resultMsg += "━━━ ✦ 펫정보 ✦ ━━━\n";
			resultMsg += "📝 이름: " + displayPetName + " · ♻️ " + petInfo.pettype + "\n😶 성격: " + petInfo.pettitle + "\n";
			resultMsg += "🐾 친밀도: Lv." + numberWithCommas(getUserIntimacyInfo(data, sender).level) + "\n";
			resultMsg += "👑 종합 " + (memberRank > 0 ? memberRank + "등" : "순위없음") + " · 🍼 친밀도 " + (intimacyRank > 0 ? intimacyRank + "등" : "순위없음");
			if (GLOBAL_CONFIG.petChallenge.enabled) {
				resultMsg += "\n" + buildInfoPetChallengeRankLine(data, sender, Date.now(), petQuests.challenge) + "\n";
			} else resultMsg += "\n\n";
			resultMsg += "━━━ ✦ 종합 스탯 ✦ ━━━\n👑 종합매력: " + formatKoreanShort(totalExpNum) + "💞\n└ ⚔️캐슬 " + castleShort + " · 👾레이드 " + raidShort + "\n";
			resultMsg += "⭐ 펫강화: " + effectivePetUpgrade + "강 · 💥" + Number(critChance).toFixed(2) + "% · " + critMul + "배\n📙 펫스킬: " + skillStore.equipped.length + "/" + skillSlot + " 장착\n\n";
			var challengeProgress = petQuests.challenge;
			resultMsg += "━━━ ✦ 일일·주간 현황 ✦ ━━━\n[😈" + getC(towerUsed >= towerMax) + "][🏆" + getC(castleUsed >= castleMax) + "][🐹" + getC(miniUsed >= miniMax) + "][👾" + getC(challengeProgress.done) + "]\n" + passDailyIconMsg;
			if (slot.summary) resultMsg += slot.summary + "\n";
			resultMsg += "📖 장비·활동 상세보기" + allsee + "\n\n━━━ ✦ 장비 정보 ✦ ━━━\n💎 펜던트: " + (petInfo.pendant ? formatPendantDisplayForInfo(petInfo.pendant) : "현재 펜던트가 없습니다.") + "\n";
			var miniPet = petInfo.miniPet;
			resultMsg += "🐹 미니: " + (miniPet ? formatPetInfo(miniPet) + (miniPet.upgrade ? "(" + getMiniPetUpgradeDisplay(miniPet) + "💫)" : "") : "펫 나만 없어..") + "\n";
			if (homeData[sender]) resultMsg += "🏡 펫홈: " + homeData[sender].houseName + "(+" + numberWithCommas(homeTotalExp) + "💞)[+" + homeData[sender].floor + "평]\n";
			var rankInfo = getPetExploreRank(data, petExploreData, sender);
			resultMsg += "\n━━━ ✦ 일일퀘스트 ✦ ━━━\n😈 시련탑 [" + Math.min(towerUsed, towerMax) + "/" + towerMax + "] · " + numberWithCommas(towerFloor) + "층 공략";
			resultMsg += "\n🏆 캐대전 [" + Math.min(castleUsed, castleMax) + "/" + castleMax + "] · " + numberWithCommas(castleScore) + "pt(" + castleRankName + ")";
			resultMsg += "\n🐹 미대전 [" + Math.min(miniUsed, miniMax) + "/" + miniMax + "] · " + numberWithCommas(miniWin) + "승(" + miniRate + "%)";
			resultMsg += challengeProgress.done ? "\n👾 펫도전 [1/1] · " + (challengeProgress.recorded ? "공격 기록 완료" : "일퀘 완료") :
				"\n👾 펫도전 [0/1] · " + (challengeProgress.joined ? "/펫도전" : "길드 가입 후 /펫도전 · /펫챌린지가이드 6");
			resultMsg += "\n" + dailyRewardText;
			resultMsg += "\n\n━━━ ✦ 주간퀘스트 ✦ ━━━";
			resultMsg += "\n📜 일반 일퀘 보상 [" + petQuests.weeklyUsed + "/" + petQuests.weeklyMax + "] · " + (dailyLeft ? dailyLeft + "회 남음" : "✅");
			resultMsg += "\n⛰️ 펫탐험 [" + petQuests.weeklyExplore + "/" + petQuests.weeklyExploreMax + "] · " + (exploreLeft ? exploreLeft + "회 남음" : "✅");
			resultMsg += "\n└ 탐험 전적 " + numberWithCommas(win) + "승(" + (rankInfo ? rankInfo.rank + "등" : "순위없음") + ")";
			resultMsg += "\n🔎 조건·보상 확인 · /ㅋ 또는 /퀘스트\n🎁 보상 받기 · ㅇ 또는 /일퀘완료";
			resultMsg += "\n\n━━━ ✦ 호이패스 전용 일퀘 ✦ ━━━\n";
			resultMsg += "💗 마음 주기 " + (hasPassDailyQuest ? getC(passHeartGiveUsed >= GLOBAL_CONFIG.daily.passHeartGiveMax) + " · /마음 닉네임" : "[호이패스 회원전용]") + "\n";
			resultMsg += "🧸 인형뽑기 " + (hasPassDailyQuest ? getC(passDollDrawUsed >= GLOBAL_CONFIG.daily.passDollDrawMax) + " · /인형뽑기" : "[호이패스 회원전용]") + "\n";
			resultMsg += "🔔 홈알림 열기 " + (hasPassDailyQuest ? getC(homeAlertOpenUsed >= GLOBAL_CONFIG.daily.passHomeAlertOpenMax) + " · /홈알림" : "[호이패스 회원전용]") + "\n";
			if (slot.detail) resultMsg += "\n━━━ ✦ 몬스터슬롯 ✦ ━━━\n" + slot.detail + "\n";
			petInfoReplyLock.lock();
			try {
				if (petInfo.petimg) replier.reply(petInfo.petimg);
				ctx.halloweenScreen = true;
				var petInfoSent = replier.reply(resultMsg + "\n📚 펫정보 가이드: /펫정보가이드");
				if (msg === "/펫정보" && petInfoSent !== false) writeAdventureQuestPetInfoReceipt(data.member[sender], "petInfoViewed");
			} finally { petInfoReplyLock.unlock(); }
			return;
		}

		if (msg === "/펫매력순위") {
			petData = loadJsonFile(memberPetPath);
			let petRanking = generatePetRanking(petData);
			let resultMsg = "🏆 [펫]매력 순위 🏆\n\n";
			resultMsg += petRanking.rankingMsg1 + allsee + petRanking.rankingMsg2;
			replier.reply(resultMsg);
		}
		if (msg === "/캐슬매력순위") {
            petData = loadJsonFile(memberPetPath);
            petSkillData = loadJsonFile(petSkillDataPath);
            var charmRankingHome = loadJsonFile(homeDataFile);
            replier.reply(buildInfoCharmRanking(petData, data, charmRankingHome, guildData, petSkillData, sender, false));
            return;
        }
		if (msg === "/레이드매력순위") {
            petData = loadJsonFile(memberPetPath);
            petSkillData = loadJsonFile(petSkillDataPath);
            var charmRankingHome = loadJsonFile(homeDataFile);
            var rankingSlotState;
            if (data.monsterSlotStorage !== undefined && data.member[sender]) {
                var rankingSlotStore = loadJsonFile(DATA_ROOT_PATH + GLOBAL_CONFIG.monsterSlotStorage.fileName);
                rankingSlotState = getInfoMonsterSlotStorageState(data, sender, rankingSlotStore);
            }
            replier.reply(buildInfoCharmRanking(petData, data, charmRankingHome, guildData, petSkillData, sender, true, rankingSlotState));
            return;
        }
		if (msg == "/시련의탑순위") {
			petData = loadJsonFile(memberPetPath);
			var trialTower = loadJsonFile(trialTowerPath);
			let rank = trialTowerRanking(data, petData, guildData, trialTower);
			let resultMsg = "😈 [펫] 시련의탑 순위 😈\n\n";
			resultMsg += rank.rankingMsg1 + allsee + rank.rankingMsg2;
			replier.reply(resultMsg);
		}
		if (msg == "/가구통계") {
			let homeData = loadJsonFile(homeDataFile);

			// 등급별 카운트 저장용
			let gradeCount = {};
			let total = 0;

			// 유저별 가구 확인
			let users = Object.keys(homeData);

			for (let i = 0; i < users.length; i++) {
				let user = users[i];
				let udata = homeData[user];

				if (!udata.furnitureBag || udata.furnitureBag.length == 0) continue;

				let bag = udata.furnitureBag;

				for (let j = 0; j < bag.length; j++) {
					let g = (bag[j] && bag[j].grade) || "기타";
					if (!gradeCount[g]) gradeCount[g] = 0;
					gradeCount[g]++;
					total++;
				}
			}

			if (total == 0) {
				replier.reply("📭 등록된 가구가 없습니다.");
				return;
			}

			// 출력 정렬: 개수 많은 순
			let grades = Object.keys(gradeCount).sort(function (a, b) {
				return gradeCount[b] - gradeCount[a];
			});

			let msgOut = "📊 전체 가구 등급별 통계 📊\n\n";
			msgOut += "총합: " + numberWithCommas(total) + "개\n\n" + allsee;

			for (let i = 0; i < grades.length; i++) {
				let g = grades[i];
				let count = gradeCount[g];
				let percent = ((count / total) * 100).toFixed(1);

				msgOut += "- " + g + " [" + percent + "%]: " + numberWithCommas(count) + "개\n";
			}

			replier.reply(msgOut);
			return;
		}
		if (msg === "/서버확인" || /^\/서버확인\s+\S(?:.*\S)?$/.test(msg)) {
			Admins = Object.keys(data.admin);
			Master = data.master;
			if (!(isAdmin(sender) || isMaster(sender))) {
				replier.reply("MASTER, ADMIN 전용 명령어입니다.");
				return;
			}
			var requestedServerName = msg.substring("/서버확인".length).trim();
			var serverMemberGroups = getServerMemberGroups(data.member || {});
			replier.reply(buildServerMemberListMessage(requestedServerName, serverMemberGroups));
			return;
		}
		if (msg === "/서버통계") {
			var serverStats = getServerMemberGroups(data.member || {});
			if (serverStats.memberCount === 0) {
				replier.reply("📭 등록된 유저가 없습니다.");
				return;
			}

			// 서버 이름 기준 정렬
			var serverNames = Object.keys(serverStats.usersByServer).sort(function (a, b) {
				return a.localeCompare(b, "ko");
			});

			var msgOut = "📊 서버유저 통계 📊\n\n";
			msgOut += "서버 전체인원: " + serverStats.total + "명\n\n" + allsee;
			msgOut += "가능 서버:\n";

			for (var j = 0; j < serverNames.length; j++) {
				var sName = serverNames[j];
				var cnt = serverStats.usersByServer[sName].length;
				msgOut += "- " + sName + ": " + cnt + "명\n";
			}

			if (serverStats.unknown > 0) {
				msgOut += "\n※ 서버 미등록 인원: " + serverStats.unknown + "명";
			}

			replier.reply(msgOut);
			return;
		}

		if (msg === "/펫주인" && ((sender == "호이 남" || isOrderLogRoomBot(sender)) || sender == "젤리 남")) {
			petData = loadJsonFile(memberPetPath);
			let ownermsg = "🐶펫 주인확인🐱\n\n";
			for (let user in data.member) {
				if (petData[user] && petData[user].petname) {
					if (petData[user].newimg) {
						petData[user].petimg = petData[user].newimg;
					}
					ownermsg += "[" + checkRank(data, petData, guildData, user) + "] - " + petData[user].petimg + petData[user].petname + "💕" + petData[user].petexp + "\n";
				}
			}
			replier.reply(ownermsg);
		}
		if (msg === "/포인트확인" && ((sender == "호이 남" || isOrderLogRoomBot(sender)) || sender == "젤리 남")) {
			let pointRank = pointRanking(data.member);
			let resultMsg = "🏆 포인트 잔액 순위 🏆\n\n";
			resultMsg += pointRank;
			replier.reply(resultMsg);
		}
		
		if (msg === "/캐슬전적") {
			petData = loadJsonFile(memberPetPath);
			var castleBattleData = loadJsonFile(castleBattlePath);

			let senderObj = data.member[sender];
			let totalGames = senderObj.battle.win + senderObj.battle.lose;
			let winRatio = totalGames > 0 ? (senderObj.battle.win / totalGames) * 100 : 0;
			let miniPetExp = getMiniPetModeCharm(sender, petData); // 대표·보조 미니펫 캐슬 매력

			let castleExpBase = calculateCastleItem(sender, data) + calculateItemInfoAll(sender, data, petData).castleExp + petData[sender].petexp + miniPetExp; // 캐슬아이템 + 아이템ll 캐슬매력 + 기본매력 미니펫 캐슬매력
			let castleExp = numberWithCommas(Math.floor(castleExpBase * (1 + getGuildContributionCubeMemberPercent(data, guildData, sender, "castle") / 100)));

			let message = "[" + checkRank(data, petData, guildData, sender) + "] 님의 캐슬전적\n\n";
			message += "이름 : " + petData[sender].petname + petData[sender].petimg + castleExp + "💕(" + calculateEffectivePetUpgradeLevel(sender, data, petData) + "⭐)\n";
			message += "전적 : " + (senderObj.battle.win || 0) + "승 " + (senderObj.battle.lose || 0) + "패" + "(" + winRatio.toFixed(2) + "%)\n";
			message += "등급 : " + getCastleBattleRankEmoji(senderObj.battle.score, castleBattleData) + "\n";
			message += "캐슬포인트(CP) : " + numberWithCommas(senderObj.battle.score) + "pt🏆";

			let rank = getCastleBattleRank(sender, data);
			if (rank) {
				message += "\n캐슬대전순위 : " + numberWithCommas(rank) + "위";
			}

			replier.reply(message);
		} else if (msg === "/캐슬대전순위") {
			var castleBattleData = loadJsonFile(castleBattlePath);
			let sortedMembers = sortCastleBattle(data);
			let message = "🏆 캐슬대전 순위 🏆\n\n";

			// 순위 출력
			sortedMembers.forEach((member, index) => {
				let rank = index + 1;
				let rankEmoji = getCastleBattleRankEmoji(member.score, castleBattleData);
				message += getRankEmoji(rank) + "[" + checkRank(data, petData, guildData, member.name) + "] " + rankEmoji + " : " + member.score + "pt\n";
				if (rank == 3) {
					message += allsee;
				}
			});

			replier.reply(message);
		}
	} catch (error) {
		if (error && error.monsterSlotPublicationPending === true) return; // 정상 게시 중에는 부분 조회·오류 알림 없이 종료
		let errorObj = { system: "info", error: error, msg: msg, room: room, sender: sender };
		if (msg.startsWith("/")) {
			Api.replyRoom(testRoom, "[ ERROR : Info error ]" + allsee + JSON.stringify(errorObj));
		}
		FileStream.write(errorLogPath, JSON.stringify(errorObj), "utf-8"); // 명시적으로 UTF-8 인코딩 사용
	} finally {
		exitCommandContext(prevCtx);
		applyItemInfoContext(productionItemInfoData);
	}
}

// 네 전투 아이템의 구 명칭을 수량·효과 변경 없이 현재 이름으로 바꾸는 함수
function normalizeGuildCombatName(value) {
    if (typeof value !== "string") return value;
    var items = GLOBAL_CONFIG.guildCombatItems.items;
    for (var i = 0; i < items.length; i++) value = value.split(items[i].legacy).join(items[i].name);
    return value;
}
// 기존 정수 문자열을 포함해 전투 아이템 수량과 보상 범위를 확인하는 함수
function requireGuildCombatCount(value) {
    if (typeof value === "string" && /^(?:0|[1-9]\d*)$/.test(value)) value = Number(value);
    if (typeof value !== "number" || !isFinite(value) || value < 0 || Math.floor(value) !== value || value > GLOBAL_CONFIG.guildCombatItems.maxSafe) { var error = new Error("전투 아이템 수량·보상 확인 필요"); error.guildCombatItemFailure = true; throw error; }
    return value;
}
// 가방·창고의 구 명칭만 병합하고 기부나 보상 없이 기존 수량을 보존하는 함수
function normalizeGuildCombatBag(bag) {
    if (bag === undefined) return false;
    if (!bag || typeof bag !== "object" || Array.isArray(bag)) { var error = new Error("전투 아이템 보관함 형식 오류"); error.guildCombatItemFailure = true; throw error; }
    var items = GLOBAL_CONFIG.guildCombatItems.items, pending = [], changed = false;
    for (var i = 0; i < items.length; i++) if (Object.prototype.hasOwnProperty.call(bag, items[i].legacy)) {
        var oldCount = requireGuildCombatCount(bag[items[i].legacy]);
        var newCount = Object.prototype.hasOwnProperty.call(bag, items[i].name) ? requireGuildCombatCount(bag[items[i].name]) : 0;
        pending.push({ item: items[i], count: requireGuildCombatCount(oldCount + newCount) });
    }
    for (var j = 0; j < pending.length; j++) { bag[pending[j].item.name] = pending[j].count; delete bag[pending[j].item.legacy]; changed = true; }
    return changed;
}
// 현재 상품·설명의 이름 참조를 변환하며 충돌한 항목은 임의 덮어쓰지 않는 함수
function normalizeGuildCombatCatalog(value) {
    if (typeof value === "string") return normalizeGuildCombatName(value);
    if (!value || typeof value !== "object") return value;
    var result = Array.isArray(value) ? [] : {};
    for (var key in value) if (Object.prototype.hasOwnProperty.call(value, key)) {
        var name = normalizeGuildCombatName(key), converted = normalizeGuildCombatCatalog(value[key]);
        if (Object.prototype.hasOwnProperty.call(result, name) && JSON.stringify(result[name]) !== JSON.stringify(converted)) { var error = new Error("전투 아이템 명칭 전환 충돌"); error.guildCombatItemFailure = true; throw error; }
        result[name] = converted;
    }
    return result;
}
// 읽은 현재 회원·창고·상품 자료만 변환하고 백업·파일 IO는 건드리지 않는 함수
function normalizeGuildCombatLoadedData(path, loaded) {
    if (!loaded) return loaded;
    var name = String(path).replace(/\\/g, "/").split("/").pop();
    if (name === "member.json" && loaded.member) {
        for (var user in loaded.member) if (Object.prototype.hasOwnProperty.call(loaded.member, user)) normalizeGuildCombatBag(loaded.member[user].bag);
    } else if (name === "guildData.json" && loaded.guilds) {
        for (var gid in loaded.guilds) if (Object.prototype.hasOwnProperty.call(loaded.guilds, gid)) normalizeGuildCombatBag(loaded.guilds[gid].warehouse);
        if (loaded.shop) loaded.shop = normalizeGuildCombatCatalog(loaded.shop);
    } else if (["itemInfo.json", "itemList.json", "packageInfo.json", "freeMarket.json"].indexOf(name) !== -1) loaded = normalizeGuildCombatCatalog(loaded);
    return loaded;
}

// 서버6의 이전 표기를 현재 명칭으로 맞추는 함수
function normalizeInfoServerLabel(serverName) {
	return serverName === "호이서버6[2030]" ? "호이서버6[30]" : (serverName || "");
}

// 회원 소속값을 최신 표기로 맞춰 통계와 조회 목록을 집계하는 함수
function getServerMemberGroups(members) {
	var names = Object.keys(members);
	var usersByServer = Object.create(null);
	var total = 0; // 서버 소속이 있는 전체 회원 수
	var unknown = 0; // 서버 소속값이 없거나 빈 회원 수
	for (var i = 0; i < names.length; i++) {
		var serverName = normalizeInfoServerLabel(members[names[i]].server);
		if (!serverName || serverName === "") {
			unknown++;
			continue;
		}
		if (!usersByServer[serverName]) usersByServer[serverName] = [];
		usersByServer[serverName].push(names[i]);
		total++;
	}
	return { usersByServer: usersByServer, total: total, unknown: unknown, memberCount: names.length };
}

// 요청한 서버의 전체 회원을 순번과 전체보기 형식으로 표시하는 함수
function buildServerMemberListMessage(serverName, groups) {
	if (!serverName) return "조회할 서버명을 입력해주세요. 사용법: /서버확인 서버명";
	serverName = normalizeInfoServerLabel(serverName);
	var knownServer = Object.prototype.hasOwnProperty.call(groups.usersByServer, serverName) ||
		GLOBAL_CONFIG.serverRanking.labels.indexOf(serverName) !== -1 ||
		GLOBAL_CONFIG.serverMemberList.additionalKnownNames.indexOf(serverName) !== -1;
	if (!knownServer) return "존재하지 않는 서버입니다. 서버명을 확인해주세요.";
	var users = (groups.usersByServer[serverName] || []).slice().sort(function (a, b) { return a.localeCompare(b, "ko"); });
	if (!users.length) return "해당 서버에 등록된 유저가 없습니다.";
	var lines = [serverName + " 유저리스트", allsee, ""];
	for (var i = 0; i < users.length; i++) lines.push((i + 1) + ". " + users[i]);
	return lines.join("\n");
}

// 스타터 회수 조회에서 없는 재화와 비정상 수량을 구분하는 함수
function getStarterRecoverableCount(raw, maximum) {
	if (raw === undefined || raw === null) return 0;
	var value = Number(raw);
	if (typeof raw === "boolean" || (typeof raw === "string" && !raw.trim()) || !isFinite(value) || Math.floor(value) !== value || value < 0 || value > 9007199254740991) return null;
	return Math.min(value, maximum);
}
// 퀘스트 스타터팩의 회수 대상 여부와 현재 보유 수량을 확인하는 함수
function getStarterRecoveryStatus(member) {
	var receipts = member && member.adventureQuest && member.adventureQuest.receipts;
	if (!receipts || receipts.starterMemberRewards !== true) return { label: "퀘스트 지급 없음", target: false, recovered: false, missing: [], invalid: [] };
	if (receipts.starterMemberRewardsRecovered === true) {
		var priorRecovery = receipts.starterMemberRewardsRecovery;
		var recordedMissing = []; // 완료된 회수에서 부족했던 항목과 수량
		if (priorRecovery && priorRecovery.missingPoints > 0) recordedMissing.push("포인트 " + priorRecovery.missingPoints);
		if (priorRecovery && priorRecovery.missingBoosters > 0) recordedMissing.push("가호 " + priorRecovery.missingBoosters);
		var recordedItems = priorRecovery && priorRecovery.missingItems ? priorRecovery.missingItems : {};
		var recordedNames = Object.keys(recordedItems);
		for (var recordedIndex = 0; recordedIndex < recordedNames.length; recordedIndex++) recordedMissing.push(recordedNames[recordedIndex] + " " + recordedItems[recordedNames[recordedIndex]]);
		var incomplete = priorRecovery && (priorRecovery.missingPoints > 0 || priorRecovery.missingBoosters > 0 || Object.keys(priorRecovery.missingItems || {}).length > 0);
		var recoveredAny = priorRecovery && (priorRecovery.points > 0 || priorRecovery.boosters > 0 || Object.keys(priorRecovery.items || {}).length > 0);
		return { label: priorRecovery && !recoveredAny ? "보유량 0 · 처리 완료" : (incomplete ? "부분 회수 완료" : "회수 완료"), target: true, recovered: true, missing: recordedMissing, invalid: [] };
	}
	var recovery = GLOBAL_CONFIG.starterRecovery;
	var missing = [];
	var invalid = []; // 수량이 음수·소수 등 비정상인 항목
	var points = getStarterRecoverableCount(member.point, recovery.points); // 실제 회수 가능한 포인트
	var boosters = getStarterRecoverableCount(member.boostercnt, recovery.boosters); // 실제 회수 가능한 가호
	var recoveredKinds = (points || 0) > 0 ? 1 : 0; // 보유량 0 이용자 구분용 항목 수
	if ((boosters || 0) > 0) recoveredKinds++;
	if (points === null) invalid.push("포인트");
	else if (points < recovery.points) missing.push("포인트 " + points + "/" + recovery.points);
	if (boosters === null) invalid.push("가호");
	else if (boosters < recovery.boosters) missing.push("가호 " + boosters + "/" + recovery.boosters);
	var bag = member.bag && typeof member.bag === "object" ? member.bag : {};
	if (member.bag !== undefined && member.bag !== null && typeof member.bag !== "object") invalid.push("가방");
	for (var i = 0; i < recovery.items.length; i++) {
		var item = recovery.items[i];
		if (member.drawTicketsConverted && (item[0] === "미니펫뽑기🐹(/미니펫오픈)" || item[0] === "펫스윗홈인테리어샵🖼️(/샵오픈)")) continue;
		var owned = getStarterRecoverableCount(bag[item[0]], item[1]); // 실제 회수 가능한 아이템 수량
		if (owned === null) invalid.push(item[0]);
		else {
			if (owned > 0) recoveredKinds++;
			if (owned < item[1]) missing.push(item[0] + " " + owned + "/" + item[1]);
		}
	}
	var label = invalid.length > 0 ? "데이터 오류 보류" : (recoveredKinds === 0 ? "보유량 0 · 처리 가능" : (missing.length > 0 ? "부분 회수 가능" : "전액 회수 가능"));
	return { label: label, target: true, recovered: false, missing: missing, invalid: invalid, recoveredKinds: recoveredKinds };
}
// 기존·퀘스트 스타터 지급 플래그별 이용자와 교집합을 조회하는 함수
function buildStarterDuplicateAuditMessages(members) {
	var names = Object.keys(members);
	var oldRecipients = []; // 기존 지급 플래그가 true인 이용자
	var questRecipients = []; // 퀘스트 지급 플래그가 true인 이용자
	var candidates = []; // 두 지급 플래그가 모두 true인 이용자
	var recoveryReady = []; // 현재 보유량만큼 처리 가능한 이용자
	var recoveryFull = 0; // 전액 회수 가능한 이용자 수
	var recoveryPartial = 0; // 일부만 회수 가능한 이용자 수
	var recoveryEmpty = 0; // 회수할 현재 보유량이 없는 이용자 수
	var recoveryInvalid = 0; // 데이터 오류로 보류되는 이용자 수
	var recoveryDone = 0; // 이미 회수 처리된 이용자 수
	for (var i = 0; i < names.length; i++) {
		var member = members[names[i]];
		var onboardingReceipts = member && member.adventureOnboarding && member.adventureOnboarding.receipts;
		var questReceipts = member && member.adventureQuest && member.adventureQuest.receipts;
		var hasOldReward = !!(onboardingReceipts && onboardingReceipts.memberRewards === true);
		var hasQuestReward = !!(questReceipts && questReceipts.starterMemberRewards === true);
		if (hasOldReward) oldRecipients.push(names[i]);
		if (hasQuestReward) {
			questRecipients.push(names[i]);
			var recoveryStatus = getStarterRecoveryStatus(member);
			if (recoveryStatus.recovered) recoveryDone++;
			else if (recoveryStatus.invalid.length > 0) recoveryInvalid++;
			else {
				recoveryReady.push(names[i]);
				if (recoveryStatus.recoveredKinds === 0) recoveryEmpty++;
				else if (recoveryStatus.missing.length > 0) recoveryPartial++;
				else recoveryFull++;
			}
		}
		if (hasOldReward && hasQuestReward) candidates.push(names[i]);
	}
	oldRecipients.sort();
	questRecipients.sort();
	candidates.sort();
	recoveryReady.sort();
	var messages = ["📋 스타터 지급 기록 조회\n기존 지급: " + oldRecipients.length + "명\n퀘스트 지급: " + questRecipients.length + "명\n두 플래그 모두: " + candidates.length + "명\n처리 가능: " + recoveryReady.length + "명\n전액 회수: " + recoveryFull + "명\n부분 회수: " + recoveryPartial + "명\n보유량 0: " + recoveryEmpty + "명\n데이터 오류 보류: " + recoveryInvalid + "명\n이미 회수: " + recoveryDone + "명\n※ 퀘스트 지급 기록이 있는 이용자는 현재 남은 수량만 회수합니다. 남은 수량만으로 지급 경로를 증명하지는 않습니다."];
	appendStarterAuditListMessages(messages, "기존 지급 플래그", oldRecipients, members);
	appendStarterAuditListMessages(messages, "퀘스트 지급 플래그", questRecipients, members);
	appendStarterAuditListMessages(messages, "두 플래그 모두", candidates, members);
	appendStarterAuditListMessages(messages, "처리 가능 명단", recoveryReady, members);
	return messages;
}
// 스타터 지급 플래그별 이용자 목록을 30명씩 나누어 출력하는 함수
function appendStarterAuditListMessages(messages, label, names, members) {
	if (names.length === 0) {
		messages.push("📋 " + label + ": 0명");
		return;
	}
	for (var start = 0; start < names.length; start += 30) {
		var lines = [];
		for (var i = start; i < Math.min(start + 30, names.length); i++) {
			var status = getStarterRecoveryStatus(members[names[i]]);
			var details = status.invalid.length > 0 ? status.invalid : status.missing;
			var missingDetails = details.length > 0 ? " · " + details.slice(0, 3).join(", ") + (details.length > 3 ? " 외" : "") : "";
			lines.push((i + 1) + ". " + names[i] + " — " + status.label + missingDetails);
		}
		messages.push("📋 " + label + ": " + names.length + "명\n" + (names.length > 5 ? allsee + "\n" : "") + lines.join("\n"));
	}
}
// JSON 파일 로드 함수
function isDevCommandMessage(msg) {
	return typeof msg === "string" && msg.indexOf("dev/") === 0;
}

// 맞짱필드 진행 중 Info.js에서 운영자에게 허용할 관리 명령인지 확인하는 함수
function isMatzangInfoOperatorCommandMessage(msg) {
	if (typeof msg !== "string") return false;
	var commandRoots = ["/정보", "/미출석", "/타이틀목록", "/펫타이틀목록", "/펫주인", "/포인트확인"];
	for (var i = 0; i < commandRoots.length; i++) {
		var commandRoot = commandRoots[i];
		if (msg === commandRoot || msg.indexOf(commandRoot + " ") === 0) return true;
	}
	return false;
}

function stripDevCommandPrefix(msg) {
	var command = String(msg || "").substring("dev/".length).trim();
	if (!command) return "";
	return command.charAt(0) === "/" ? command : "/" + command;
}

function createCommandContext(isDev, room) {
	var rootPath = isDev ? DEV_DATA_ROOT_PATH : DATA_ROOT_PATH;
	var previousContext = commandContextThreadLocal.get();
	var permissionRoom = typeof room === "string" ? room : (previousContext ? previousContext.permissionRoom : null);
	return {
		isDev: !!isDev,
		rootPath: rootPath,
		permissionRoom: permissionRoom,
		path: function (fileName) {
			fileName = String(fileName || "");
			var dataFileName = getDataFileName(fileName);
			if (!dataFileName && fileName.indexOf("/") === -1 && fileName.indexOf("\\") === -1) {
				dataFileName = fileName;
			}
			if (this.isDev && dataFileName && !COMMON_DATA_FILE_MAP[dataFileName]) {
				return this.rootPath + dataFileName;
			}
			if (dataFileName && fileName === dataFileName) {
				return DATA_ROOT_PATH + dataFileName;
			}
			return fileName;
		},
		header: function (message) {
			return this.isDev ? "[DEV 테스트환경]\n" + message : message;
		}
	};
}

function getCurrentContext() {
	var ctx = commandContextThreadLocal.get();
	return ctx || createCommandContext(false);
}

function enterCommandContext(ctx) {
	var previous = commandContextThreadLocal.get();
	commandContextThreadLocal.set(ctx || createCommandContext(false));
	return previous;
}

function exitCommandContext(previous) {
	if (previous) {
		commandContextThreadLocal.set(previous);
	} else {
		commandContextThreadLocal.remove();
	}
}

function createContextReplier(replier, ctx) {
	return {
		reply: function (message) {
            message = normalizeGuildCombatName(message);
			return replier.reply(ctx.header(formatHalloweenMessage(formatNicknameRankMessage(message), ctx)));
		}
	};
}

// 현재 교육의 최대 챕터 수를 표시 설정에서 읽는 함수
function getGmEducationChapterCount() {
    return GLOBAL_CONFIG.gmEducation.chapters ? GLOBAL_CONFIG.gmEducation.chapters.length : GLOBAL_CONFIG.gmEducation.chapterCount;
}

// 이수 당시의 과정에서 사용한 수업 번호를 현재 번호로 읽는 함수
function getGmEducationLesson(entry) {
    var max = getGmEducationChapterCount(), config = GLOBAL_CONFIG.gmEducation;
    if (!entry || typeof entry.chapter !== "number" || Math.floor(entry.chapter) !== entry.chapter || entry.chapter < 1 || entry.chapter > max) throw new Error("교육 지급 순번 오류");
    if (entry.curriculum !== undefined && entry.curriculum !== config.curriculum) throw new Error("교육 과정 번호 오류");
    if (!Object.prototype.hasOwnProperty.call(entry, "lesson")) {
        if (entry.curriculum !== undefined || entry.chapter > 12) throw new Error("신규 교육 챕터 번호 누락");
        return entry.chapter;
    }
    if (typeof entry.lesson !== "number" || Math.floor(entry.lesson) !== entry.lesson || entry.lesson < 1 || entry.lesson > max) throw new Error("교육 챕터 번호 오류");
    return entry.curriculum === config.curriculum ? entry.lesson : config.previousLessonOrder[entry.lesson - 1];
}

// 당시 과정의 순서를 검증하고 현재 과정의 다음 미이수 수업을 계산하는 함수
function getGmEducationSequence(chapters) {
    var config = GLOBAL_CONFIG.gmEducation, max = getGmEducationChapterCount();
    var done = {}, next = 1, previousDone = {}, previousNext = 1;
    var previousCourse = false, currentCourse = false;
    var legacyChapters = {}; // 구 12챕터 이수를 인정받은 수업 번호
    for (var i = 0; i < chapters.length; i++) {
        var entry = chapters[i], lesson = getGmEducationLesson(entry);
        if (entry.chapter !== i + 1 || done[lesson]) throw new Error("교육 지급 순서 또는 중복 오류");
        if (entry.curriculum === config.curriculum) {
            currentCourse = true;
            if (lesson !== next) throw new Error("미이수 챕터 순서 오류");
        } else {
            if (currentCourse) throw new Error("신규 교육 뒤에 구 교육 기록이 있습니다.");
            var previousLesson;
            if (Object.prototype.hasOwnProperty.call(entry, "lesson")) {
                previousCourse = true;
                previousLesson = entry.lesson;
                if (previousLesson !== previousNext) throw new Error("미이수 챕터 순서 오류");
            } else {
                if (previousCourse) throw new Error("신규 교육 뒤에 구 교육 기록이 있습니다.");
                previousLesson = config.previousLessonOrder.indexOf(lesson) + 1;
                legacyChapters[lesson] = entry.chapter;
            }
            previousDone[previousLesson] = true;
            while (previousDone[previousNext]) previousNext++;
        }
        done[lesson] = true;
        while (done[next]) next++;
    }
    var legacyGraduate = chapters.length >= 12 && !Object.prototype.hasOwnProperty.call(chapters[11], "lesson");
    return { count: chapters.length, next: next > max ? 0 : next, done: done, legacyChapters: legacyChapters, legacyGraduate: legacyGraduate };
}

// 지급 영수증이 확인된 이수 기록으로 진도를 계산
function getGmEducationPlan(store, member, allowPending) {
    var count = getGmEducationProgress(store, member, allowPending);
    var chapters = count ? store.users["$" + member.serverRaidAccount.id].chapters : [];
    return getGmEducationSequence(chapters);
}

// Main과 동일한 교육 원본 검증 및 지급 영수증 대조 함수
function requireGmEducationStore(store, pending) {
    if (!store || store.version !== 1 || !store.users || typeof store.users !== "object" || Array.isArray(store.users)) throw new Error("교육 저장소 형식 오류");
    var names = Object.keys(store.users), seen = {};
    for (var i = 0; i < names.length; i++) {
        var row = store.users[names[i]];
        if (names[i].charAt(0) !== "$" || !row || typeof row.user !== "string" || !Array.isArray(row.chapters) || row.chapters.length > getGmEducationChapterCount()) throw new Error("교육 계정 기록 오류");
        for (var j = 0; j < row.chapters.length; j++) {
            var chapter = row.chapters[j];
            if (!chapter || chapter.chapter !== j + 1 || typeof chapter.txId !== "string" || !chapter.txId || typeof chapter.gmId !== "string" || !chapter.gmId || typeof chapter.gmUser !== "string" || !chapter.gmUser || (chapter.completedAt !== undefined && chapter.completedAt !== null && chapter.completedAt !== "" && (typeof chapter.completedAt !== "string" || !isFinite(Date.parse(chapter.completedAt)))) || seen["$" + chapter.txId]) throw new Error("교육 챕터 기록 오류");
            if (pending && chapter.txId === pending.txId && (names[i] !== "$" + pending.accountId || chapter.chapter !== pending.chapter)) throw new Error("교육 지급 키 중복");
            seen["$" + chapter.txId] = true;
        }
        getGmEducationSequence(row.chapters);
    }
    return store;
}

// 회원 지급 영수증과 일치하는 확정 교육 진행도만 반환하는 함수
function getGmEducationProgress(store, member, allowPending) {
    var id = member && member.serverRaidAccount && member.serverRaidAccount.id;
    var row = id && store.users["$" + id], chapters = row ? row.chapters : [];
    var compact = member && member.gmEducationReceipt;
    if (compact !== undefined) {
        if (!compact || typeof compact !== "object" || Array.isArray(compact) || typeof compact.chapter !== "number" || Math.floor(compact.chapter) !== compact.chapter || compact.chapter < 1 || compact.chapter > getGmEducationChapterCount() || typeof compact.txId !== "string" || !compact.txId || (compact.completedAt !== null && (typeof compact.completedAt !== "string" || !isFinite(Date.parse(compact.completedAt))))) throw new Error("교육 요약 영수증 형식 오류");
        if (member.gmEducationRewards !== undefined || member.gmEducationRewardTimes !== undefined) throw new Error("교육 영수증 형식이 혼재되어 있습니다.");
        if (compact.chapter < chapters.length || compact.chapter > chapters.length + (allowPending ? 1 : 0)) throw new Error("교육 완료와 요약 지급 기록 불일치");
        var lastChapter = chapters[compact.chapter - 1];
        if (lastChapter && (lastChapter.txId !== compact.txId || (compact.completedAt !== null && lastChapter.completedAt !== compact.completedAt))) throw new Error("교육 요약 영수증 불일치");
        return chapters.length;
    }
    var receipts = member && member.gmEducationRewards;
    if (receipts !== undefined && (!Array.isArray(receipts) || receipts.length > getGmEducationChapterCount())) throw new Error("교육 지급 영수증 형식 오류");
    receipts = receipts || [];
    if (receipts.length > chapters.length && (!allowPending || receipts.length !== chapters.length + 1)) throw new Error("교육 완료 원본이 지급 기록보다 부족합니다.");
    for (var i = 0; i < receipts.length; i++) if (typeof receipts[i] !== "string" || !receipts[i]) throw new Error("교육 지급 영수증 값 오류");
    for (var j = 0; j < chapters.length; j++) if (receipts[j] !== chapters[j].txId) throw new Error("교육 완료와 지급 기록 불일치");
    var times = member && member.gmEducationRewardTimes;
    if (times !== undefined) {
        if (!Array.isArray(times) || times.length !== receipts.length) throw new Error("교육 확정 시각 영수증 형식 오류");
        for (var t = 0; t < times.length; t++) if (times[t] !== null && (typeof times[t] !== "string" || !isFinite(Date.parse(times[t])) || (chapters[t] && chapters[t].completedAt !== times[t]))) throw new Error("교육 확정 시각 영수증 불일치");
    }
    return chapters.length;
}

// 기존 아이디 외곽 괄호와 무쌍 접두어를 화면에서 각각 한 번만 출력하는 함수
function formatNicknameRankMessage(message) {
	if (typeof message !== "string") return message;
	return message.replace(/\[(\[무쌍⚔️\])([^\[\]\r\n]+)\]/g, "$1[$2]");
}

function getDataFileName(path) {
	path = String(path || "");
	if (path.indexOf(DATA_ROOT_PATH) !== 0) return null;
	return path.substring(DATA_ROOT_PATH.length);
}

function resolveActiveDataPath(path) {
	return getCurrentContext().path(path);
}

function getMissingDevDataFiles() {
	var missing = [];
	var sourceRoot = new java.io.File(DATA_ROOT_PATH);
	var sourceFiles = sourceRoot.listFiles();
	if (!sourceFiles) return ["운영 데이터 폴더를 읽을 수 없습니다."];

	for (var i = 0; i < sourceFiles.length; i++) {
		var sourceFile = sourceFiles[i];
		if (!sourceFile || !sourceFile.isFile()) continue;
		var fileName = String(sourceFile.getName());
		if (COMMON_DATA_FILE_MAP[fileName] || /\.tmp$/.test(fileName)) continue;
		if (/^monsterSlot(?:Pending)?\.json(?:\.rollback)?$/.test(fileName)) continue; // DEV의 슬롯 분리 여부는 Main에서 독립 검증
		if (/^(?:petChallengeQuestionHistory|(?:petChallengeAccount|guildWarArchive)_[a-f0-9]{64})(?:_back2?)?\.json(?:\.rollback)?$/.test(fileName)) continue;
        var devFile = new java.io.File(DEV_DATA_ROOT_PATH + fileName);
		if (!devFile.exists()) missing.push(fileName);
	}
	return missing;
}

// 큰 활성 복구 저널은 헤더만 확인해 부분 데이터 표시를 차단하고, 나머지는 기존처럼 엄격히 파싱하는 함수
function readInfoPendingJson(path) {
    var activePath = resolveActiveDataPath(path), file = new java.io.File(activePath);
    if (file.length() > GLOBAL_CONFIG.storage.pendingHeaderThresholdBytes) {
        var reader = new java.io.InputStreamReader(new java.io.FileInputStream(file), "UTF-8");
        try {
            var buffer = java.lang.reflect.Array.newInstance(java.lang.Character.TYPE, GLOBAL_CONFIG.storage.pendingHeaderChars);
            var count = reader.read(buffer), prefix = count > 0 ? String(new java.lang.String(buffer, 0, count)) : "";
            var match = prefix.match(/^\s*\{\s*(?:"(version|schemaVersion)"\s*:\s*(\d+)\s*,\s*)?"pending"\s*:\s*\[/);
            if (match) {
                var blocked = { pending: [] };
                if (match[1]) blocked[match[1]] = Number(match[2]);
                return blocked;
            }
        } finally { reader.close(); }
    }
    return JSON.parse(FileStream.read(activePath, "utf-8"));
}

// 슬롯 게시 중 정보봇의 공통 조회가 부분 저장본을 읽지 않도록 차단하는 함수
function assertMonsterSlotStorageReady() {
    var slotPath = resolveActiveDataPath(DATA_ROOT_PATH + GLOBAL_CONFIG.monsterSlotStorage.pendingName);
    var slotRollback = !new java.io.File(slotPath).exists() && new java.io.File(slotPath + ".rollback").exists();
    if (new java.io.File(slotPath).exists() || slotRollback) {
        var slotPending = readInfoPendingJson(slotRollback ? slotPath + ".rollback" : slotPath);
        if (!slotPending || slotPending.version !== 1 || !Object.prototype.hasOwnProperty.call(slotPending, "pending") ||
            slotPending.pending !== null && (!slotPending.pending || typeof slotPending.pending !== "object" || Array.isArray(slotPending.pending) ||
                typeof slotPending.pending.memberText !== "string" || slotPending.pending.slotText !== null && typeof slotPending.pending.slotText !== "string")) throw new Error("몬스터 슬롯 게시 기록 형식 오류");
        if (slotRollback || slotPending.pending !== null) {
            var slotBusy = new Error("몬스터 슬롯 게시 복구 대기");
            slotBusy.monsterSlotPublicationPending = true;
            throw slotBusy;
        }
    }
}

function loadJsonFile(path) {
    assertMonsterSlotStorageReady();
	try {
		path = resolveActiveDataPath(path);
		let file = new java.io.File(path);
		if (file.exists()) {
			let fileContent = FileStream.read(path, "utf-8"); // 명시적으로 UTF-8 인코딩 사용
			return normalizeGuildCombatLoadedData(path, JSON.parse(fileContent));
		}
	} catch (error) {
        if (error.guildCombatItemFailure) throw error;
		// const randomNumber = Math.floor(Math.random() * 90 + 10);
		// save("호이랜드/로그", "Log_Load_" + randomNumber + ".txt", "Error while saving JSON file: " + error.message);
		// replier.reply(error.message);
	}
}

// 특정 유저가 계정정지 상태인지 확인하는 함수
function isAccountSuspended(data, userName) {
	if (!data || typeof data !== "object") return false;
	if (!data.accountSuspensions || typeof data.accountSuspensions !== "object" || Array.isArray(data.accountSuspensions)) return false;
	if (!data.accountSuspensions.users || typeof data.accountSuspensions.users !== "object" || Array.isArray(data.accountSuspensions.users)) return false;
	return !!(userName && data.accountSuspensions.users[userName]);
}

// 계정정지 상태에서 차단할 정보봇 명령/트리거 메시지인지 확인하는 함수
function isAccountSuspensionBlockedMessage(msg) {
	if (typeof msg !== "string") return false;
	if (msg.indexOf("/") === 0) return true;
	return ACCOUNT_SUSPENSION_BLOCKED_PLAIN_MESSAGES.indexOf(msg) !== -1;
}
function save(folderName, fileName, str) {
	var c = new java.io.File(sdcard + "/" + folderName + "/" + fileName);
	var d = new java.io.FileOutputStream(c);
	var e = new java.lang.String(str);
	d.write(e.getBytes());
	d.close();
}

// 누적 좋아요 순위
function generatelike2Ranking(data) {
	let sortedUsrs = Object.keys(data).sort((a, b) => {
		const totalLvA = data[a].like + (data[a].like0 || 0);
		const totalLvB = data[b].like + (data[b].like0 || 0);
		return totalLvB - totalLvA;
	});
	let rankingMsg1 = "";
	let rankingMsg2 = "";
	for (let i = 0; i < 10 && i < sortedUsrs.length; i++) {
		var username1 = sortedUsrs[i];
		let Rsender1 = getMemberRankEmojiForDisplay(data[username1]) + username1;
		let UsrInfo1 = data[username1];
		let rankEmoji1 = getRankEmoji(i + 1);
		let totalLv1 = UsrInfo1.like + (UsrInfo1.like0 || 0);
		rankingMsg1 += rankEmoji1 + Rsender1 + " - 💕:" + totalLv1 + "\n";
	}
	for (let i = 10; i < sortedUsrs.length; i++) {
		var username2 = sortedUsrs[i];
		let Rsender2 = getMemberRankEmojiForDisplay(data[username2]) + username2;
		let UsrInfo2 = data[username2];
		let rankEmoji2 = getRankEmoji(i + 1);
		let totalLv2 = UsrInfo2.like + (UsrInfo2.like0 || 0);
		rankingMsg2 += rankEmoji2 + Rsender2 + " - 💕:" + totalLv2 + "\n";
	}
	return {
		rankingMsg1: rankingMsg1,
		rankingMsg2: rankingMsg2
	};
}


/**
 * 영주수익순위
 * @param  data
 * @returns {String} 순위
 */
function generateEarningsRanking(data) {
	let sortedUsrs = Object.keys(data)
		.filter((key) => (data[key].earnings || 0) > 0)
		.sort((a, b) => (data[b].earnings || 0) - (data[a].earnings || 0));
	let rankingMsg1 = "";
	let rankingMsg2 = "";
	for (let i = 0; i < 10; i++) {
		let username1 = sortedUsrs[i];
		let Rsender1 = getMemberRankEmojiForDisplay(data[username1]) + username1;
		let UsrInfo1 = data[username1];
		if (!UsrInfo1.earnings) UsrInfo1.earnings = 0;
		let rankEmoji1 = getRankEmoji(i + 1);
		rankingMsg1 += rankEmoji1 + Rsender1 + " - 👑: " + numberWithCommas(UsrInfo1.earnings) + "\n";
	}
	for (let i = 10; i < sortedUsrs.length; i++) {
		let username2 = sortedUsrs[i];
		let Rsender2 = getMemberRankEmojiForDisplay(data[username2]) + username2;
		let UsrInfo2 = data[username2];
		if (!UsrInfo2.earnings) UsrInfo2.earnings = 0;
		let rankEmoji2 = getRankEmoji(i + 1);
		rankingMsg2 += rankEmoji2 + Rsender2 + " - 👑: " + numberWithCommas(UsrInfo2.earnings) + "\n";
	}
	return {
		rankingMsg1: rankingMsg1,
		rankingMsg2: rankingMsg2
	};
}


// 회원 데이터의 대표·보조 홈뱃지 슬롯을 기존 단일 필드와 호환되게 반환하는 함수
function getInfoHomeBadgeCubeEquippedBadgeIds(store) {
	if (!store) return [null, null];
	var ids = store.equippedBadgeIds instanceof Array && store.equippedBadgeIds.length === 2
		? [store.equippedBadgeIds[0] || null, store.equippedBadgeIds[1] || null]
		: [store.equippedBadgeId || null, null];
	if (ids[0] && ids[0] === ids[1]) ids[1] = null;
	if (!ids[0] && ids[1]) {
		ids[0] = ids[1];
		ids[1] = null;
	}
	return ids;
}

// 장착 홈뱃지 한 슬롯의 실제 큐브 옵션 수치를 반환하는 함수
function getInfoHomeBadgeCubeSlotOptionPercent(data, user, slotIndex, optionKey) {
	if (slotIndex === 1 && optionKey !== "castle" && optionKey !== "raid") return 0;
	var member = data && data.member ? data.member[user] : null;
	var store = member && member.homeBadgeCube && typeof member.homeBadgeCube === "object" ? member.homeBadgeCube : null;
	var equippedBadgeIds = getInfoHomeBadgeCubeEquippedBadgeIds(store);
	var badgeId = equippedBadgeIds[slotIndex];
	if (!store || !badgeId) return 0;
	var record = store.badges && store.badges[badgeId] ? store.badges[badgeId] : null;
	var optionKeys = ["castle", "raid", "petUpgrade", "explore"];
	var total = 0;
	for (var i = 0; i < optionKeys.length; i++) {
		total += record ? (parseFloat(record[optionKeys[i]]) || 0) : 0;
	}
	var value = record ? (parseFloat(record[optionKey]) || 0) : 0;
	var appliedValue = total >= 100 ? Math.round(value * 11) / 10 : value;
	if (isInfoSupportPassActive(data, user, "premium")) appliedValue += GLOBAL_CONFIG.supportPass.premium.cubeOptionBonusPercent;
	return appliedValue;
}

// 대표·보조 홈뱃지의 실제 적용 큐브 옵션 합계를 반환하는 함수
function getHomeBadgeCubeActiveOptionPercent(data, user, optionKey) {
	var total = getInfoHomeBadgeCubeSlotOptionPercent(data, user, 0, optionKey);
	if (optionKey === "castle" || optionKey === "raid") total += getInfoHomeBadgeCubeSlotOptionPercent(data, user, 1, optionKey);
	return total;
}

// 대표와 보조가 캐슬·레이드 각각에 더하는 매력을 계산하는 함수
function getMiniPetModeCharm(user, petData) {
	var pet = petData && petData[user] ? petData[user] : null;
	if (!pet) return 0;
	var primary = Math.max(0, Number(pet.miniPet && pet.miniPet.battleExp) || 0); // 대표 원본 매력
	var support = Math.floor(Math.max(0, Number(pet.miniPetSupport && pet.miniPetSupport.battleExp) || 0) / 2); // 보조 적용 매력
	return primary + support;
}

// 회원에 저장한 몬스터슬롯 도감 단계 점수를 MAIN과 같은 영구 비율로 계산하는 함수
function getMonsterSlotCodexScore(member) {
	if (!member || member.monsterSlotCodex === undefined) return 0;
	var config = GLOBAL_CONFIG.monsterSlotCodex;
	var totalScore = member.monsterSlotCodex && member.monsterSlotCodex.version === 2 ? config.totalScore : config.effectScoreBase;
	if (!member.monsterSlotCodex || (member.monsterSlotCodex.version !== 1 && member.monsterSlotCodex.version !== 2)) throw new Error("몬스터 슬롯 도감 버전 확인 필요");
	var score = member.monsterSlotCodex.score;
	if (typeof score !== "number" || !isFinite(score) || score < 0 || score > totalScore || Math.floor(score) !== score) {
		throw new Error("몬스터 슬롯 도감 누적 점수 원본 확인 필요");
	}
	return score;
}

// 매력 계산의 실제 입력을 조회 요청이 지정한 경우에만 출처별로 보관하는 함수
function recordSelfInfoCharmBreakdown(common, mode, baseTotal, mini, skill, royalSkill, home, homeSkill, doll, badge, guild) {
	if (!common || !common.breakdown) return;
	var equipment = common.breakdown.equipment, castle = mode === "castle";
	var pendant = castle ? equipment.pendant.castleExp : equipment.pendant.raidExp;
	var pendantGem = castle ? equipment.pendantGem.castle : equipment.pendantGem.raid;
	var gem = castle ? equipment.gem.castle : equipment.gem.raid;
	common.breakdown[mode] = {
		base: baseTotal - mini - skill - home - homeSkill - doll - pendant - gem,
		mini: mini, skill: skill - royalSkill, home: home, homeSkill: homeSkill + royalSkill,
		doll: doll, badge: badge, guild: guild, pendantBody: pendant - pendantGem, pendantGem: pendantGem, gem: gem
	};
}

// 정보 화면의 캐슬 기본 매력과 퍼센트 보너스를 계산하는 함수
function calculateCastleExp(memberName, data, petData, homeData, petSkillData, excludeHomeBadgeCube, guildData, commonCalculation) {
	var commonInputs = commonCalculation ? commonCalculation.inputs : null;
	if (commonCalculation) commonCalculation.inputs = null; // 같은 계산 구간의 반대 모드 입력을 한 번만 사용
	if (commonInputs && (commonInputs.mode !== "raid" || commonInputs.user !== memberName || commonInputs.data !== data || commonInputs.petData !== petData || commonInputs.homeData !== homeData || commonInputs.petSkillData !== petSkillData)) commonInputs = null;
	let castleItem = calculateCastleItem(memberName, data) || 0;
	var rawItemInfo = commonInputs ? commonInputs.itemInfo : calculateItemInfoAll(memberName, data, petData, commonCalculation && commonCalculation.breakdown);
	let itemInfo = rawItemInfo || { castleExp: 0 };
	let petExp = (petData[memberName] && petData[memberName].petexp) || 0;
	let miniPetExp = commonInputs ? commonInputs.miniPetExp : getMiniPetModeCharm(memberName, petData);
	let homeExp = commonInputs ? commonInputs.homeExp : (getHomeTotalExp(homeData, memberName) || 0);
	var commonHomeExp = homeExp; // 인테리어·별채를 적용하기 전의 순수 집 매력만 공유

	var rankPair = commonCalculation && commonCalculation.rankPair; // 펫정보 순위에서 바로 이어지는 같은 회원의 레이드 계산용
	var equippedSkillNames = commonInputs ? commonInputs.equippedSkillNames : getEquippedPetSkillNames(petSkillData, memberName, rankPair && rankPair.skillNames);
	if (equippedSkillNames.indexOf("인테리어 장인") !== -1) {
		homeExp = Math.floor(homeExp * 1.1); // 인테리어 장인 스킬 보유 시 가구 매력 10% 추가
	}

	var bagItems = data && data.member && data.member[memberName] && data.member[memberName].bag ? data.member[memberName].bag : null;
	var intimacyExp = getIntimacyExpFromBag(bagItems);

	var homeCharm = commonInputs ? commonInputs.homeCharm : getPetHomeFurnitureCharm(homeData, petSkillData, memberName, equippedSkillNames); // 평수와 분리해 계산한 별채 추가분
	homeExp += homeCharm.bonus + homeCharm.floor; // 기존 집·가구 배율 계산 뒤 평수 기본분을 한 번 가산

	// 펫 스킬
	var skillExp = getEquippedNonTierPetSkillExp(petSkillData, petData, homeData, memberName, "castleExp", equippedSkillNames, rankPair);
	var royalSkillExp = commonInputs ? commonInputs.royalSkillExp : 0;
	if (!commonInputs && equippedSkillNames.indexOf("로열 하우스") !== -1 &&
		getPlacedFurnitureCountByGrade(homeData, memberName, "로열 루미에르") >= 10) royalSkillExp = 150000;
	skillExp += royalSkillExp;
	var tierSkillExp = getEquippedTierPetSkillExp(petSkillData, memberName, equippedSkillNames);
	if (rankPair) rankPair.tierSkillExp = tierSkillExp;
	skillExp += tierSkillExp;
	var dollCharm = petData && petData[memberName] && petData[memberName].dollCharm !== undefined ? petData[memberName].dollCharm : 0; // 별도 도감의 누적 종합매력 요약
	if (typeof dollCharm !== "number" || !isFinite(dollCharm) || dollCharm < 0 || Math.floor(dollCharm) !== dollCharm || dollCharm > 9007199254740991) throw new Error("인형 매력 값 오류");
	var castleTotal = castleItem + itemInfo.castleExp + petExp + miniPetExp + homeExp + intimacyExp + skillExp + dollCharm / 2; // 큐브 적용 전 캐슬 매력 합계
	var badgePercent = excludeHomeBadgeCube === true ? 0 : getHomeBadgeCubeActiveOptionPercent(data, memberName, "castle");
	var guildPercent = getGuildContributionCubeMemberPercent(data, guildData, memberName, "castle");
	var castleCubePercent = badgePercent + guildPercent;
	var castleMember = data && data.member ? data.member[memberName] : null;
	var levelPercent = getInfoAdventureLevelSummary(castleMember ? castleMember.lv : 1).charmPercent;
	if (rankPair) {
		rankPair.levelPercent = levelPercent;
		rankPair.statState = getAdventureStatState(castleMember);
	}
	castleCubePercent += levelPercent;
	castleCubePercent += getAdventureStatBonus(castleMember, 0, rankPair && rankPair.statState);
	var castleQuestState = data && data.member && data.member[memberName] ? data.member[memberName].adventureQuest : null;
	castleCubePercent += castleQuestState && castleQuestState.totals ? Number(castleQuestState.totals.castlePercent) || 0 : 0;
	recordSelfInfoCharmBreakdown(commonCalculation, "castle", castleTotal, miniPetExp, skillExp, royalSkillExp, commonHomeExp + homeCharm.floor, homeExp - commonHomeExp - homeCharm.floor, dollCharm / 2, badgePercent, guildPercent);
	var codexScore = getMonsterSlotCodexScore(castleMember);
	if (rankPair) rankPair.codexScore = codexScore;
	var castleResult = applyInfoPercentWithExactFloor(castleTotal, castleCubePercent, codexScore);
	if (commonCalculation && !commonInputs) commonCalculation.inputs = { mode: "castle", user: memberName, data: data, petData: petData, homeData: homeData, petSkillData: petSkillData, rankPair: rankPair,
		itemInfo: rawItemInfo, miniPetExp: miniPetExp, homeExp: commonHomeExp, equippedSkillNames: equippedSkillNames, homeCharm: homeCharm, royalSkillExp: royalSkillExp };
	return castleResult;
}

function calculateRaidExp(memberName, data, petData, homeData, petSkillData, excludeHomeBadgeCube, guildData, commonCalculation) {
	var commonInputs = commonCalculation ? commonCalculation.inputs : null;
	if (commonCalculation) commonCalculation.inputs = null; // 같은 계산 구간의 반대 모드 입력을 한 번만 사용
	if (commonInputs && (commonInputs.mode !== "castle" || commonInputs.user !== memberName || commonInputs.data !== data || commonInputs.petData !== petData || commonInputs.homeData !== homeData || commonInputs.petSkillData !== petSkillData)) commonInputs = null;
	var rawItemInfo = commonInputs ? commonInputs.itemInfo : calculateItemInfoAll(memberName, data, petData, commonCalculation && commonCalculation.breakdown);
	let itemInfo = rawItemInfo || { raidExp: 0 }; // `null` 또는 `undefined` 방지
	let petExp = (petData[memberName] && petData[memberName].petexp) || 0; // `petData` 값이 없을 때 `0` 반환
	let miniPetExp = commonInputs ? commonInputs.miniPetExp : getMiniPetModeCharm(memberName, petData); // 대표·보조 미니펫 레이드 매력
	let homeExp = commonInputs ? commonInputs.homeExp : (getHomeTotalExp(homeData, memberName) || 0);
	var commonHomeExp = homeExp; // 인테리어·별채를 적용하기 전의 순수 집 매력만 공유

	var equippedSkillNames = commonInputs ? commonInputs.equippedSkillNames : getEquippedPetSkillNames(petSkillData, memberName);
	if (equippedSkillNames.indexOf("인테리어 장인") !== -1) {
		homeExp = Math.floor(homeExp * 1.1); // 인테리어 장인 스킬 보유 시 가구 매력 10% 추가
	}

	var homeCharm = commonInputs ? commonInputs.homeCharm : getPetHomeFurnitureCharm(homeData, petSkillData, memberName, equippedSkillNames); // 평수와 분리해 계산한 별채 추가분
	homeExp += homeCharm.bonus + homeCharm.floor; // 기존 집·가구 배율 계산 뒤 평수 기본분을 한 번 가산

	// 펫스킬
	var rankPair = commonInputs && commonInputs.rankPair;
	let skillExp = rankPair ? rankPair.raidSkillExp : getEquippedNonTierPetSkillExp(petSkillData, petData, homeData, memberName, "raidExp", equippedSkillNames);
	var royalSkillExp = commonInputs ? commonInputs.royalSkillExp : 0;
	if (!commonInputs && equippedSkillNames.indexOf("로열 하우스") !== -1 &&
		getPlacedFurnitureCountByGrade(homeData, memberName, "로열 루미에르") >= 10) royalSkillExp = 150000;
	skillExp += royalSkillExp;
	skillExp += rankPair ? rankPair.tierSkillExp : getEquippedTierPetSkillExp(petSkillData, memberName, equippedSkillNames);
	var dollCharm = petData && petData[memberName] && petData[memberName].dollCharm !== undefined ? petData[memberName].dollCharm : 0; // 별도 도감의 누적 종합매력 요약
	if (typeof dollCharm !== "number" || !isFinite(dollCharm) || dollCharm < 0 || Math.floor(dollCharm) !== dollCharm || dollCharm > 9007199254740991) throw new Error("인형 매력 값 오류");
	var raidTotal = itemInfo.raidExp + petExp + miniPetExp + homeExp + skillExp + dollCharm / 2; // 큐브 적용 전 레이드 매력 합계
	var badgePercent = excludeHomeBadgeCube === true ? 0 : getHomeBadgeCubeActiveOptionPercent(data, memberName, "raid");
	var guildPercent = getGuildContributionCubeMemberPercent(data, guildData, memberName, "raid");
	var raidCubePercent = badgePercent + guildPercent;
	raidCubePercent += rankPair ? rankPair.levelPercent : getInfoAdventureLevelSummary(data && data.member && data.member[memberName] ? data.member[memberName].lv : 1).charmPercent;
	raidCubePercent += getAdventureStatBonus(data && data.member ? data.member[memberName] : null, 1, rankPair && rankPair.statState);
	var raidQuestState = data && data.member && data.member[memberName] ? data.member[memberName].adventureQuest : null;
	raidCubePercent += raidQuestState && raidQuestState.totals ? Number(raidQuestState.totals.raidPercent) || 0 : 0;
	recordSelfInfoCharmBreakdown(commonCalculation, "raid", raidTotal, miniPetExp, skillExp, royalSkillExp, commonHomeExp + homeCharm.floor, homeExp - commonHomeExp - homeCharm.floor, dollCharm / 2, badgePercent, guildPercent);
	var raidResult = applyInfoPercentWithExactFloor(raidTotal, raidCubePercent, rankPair ? rankPair.codexScore : getMonsterSlotCodexScore(data && data.member ? data.member[memberName] : null));
	if (commonCalculation && !commonInputs) commonCalculation.inputs = { mode: "raid", user: memberName, data: data, petData: petData, homeData: homeData, petSkillData: petSkillData,
		itemInfo: rawItemInfo, miniPetExp: miniPetExp, homeExp: commonHomeExp, equippedSkillNames: equippedSkillNames, homeCharm: homeCharm, royalSkillExp: royalSkillExp };
	return raidResult;
}

function generateRanking(data, petData, homeData, petSkillData, guildData) {
	let userScores = buildNicknameWorldRanks(data, petData, homeData, petSkillData, guildData);

	let rankingMsg1 = ""; // 상위 5명 메시지
	let rankingMsg2 = ""; // 나머지 메시지

	// 순위 메시지 생성
	for (let i = 0; i < userScores.length; i++) {
		let memberName = userScores[i].key;
		let Rsender = checkRank(data, petData, guildData, memberName);
		let rankEmoji = getRankEmoji(i + 1);
		let message = rankEmoji + "[" + Rsender + "] - 👑 " + numberWithCommas(userScores[i].totalExp) + "\n";

		if (i < 5) {
			rankingMsg1 += message;
		} else {
			rankingMsg2 += message;
		}
	}

	return {
		rankingMsg1: rankingMsg1,
		rankingMsg2: rankingMsg2,
		rows: userScores
	};
}

// 기존 소속값을 현재 서버 순위의 최종 표시 명칭으로 변환하는 함수
function normalizeRankServerName(serverName) {
	if (serverName === "호이서버1-2[30]") return "호이서버1[30]";
	return normalizeInfoServerLabel(serverName);
}

// 준비·진행·정산 중 정보 명령의 응답을 차단하는 함수
function isInfoServerRaidLocked(data) {
	var round = data && data.serverRaid && data.serverRaid.current;
	return !!(round && (round.state === "PREP" || round.state === "ACTIVE" || round.state === "SETTLING"));
}

// 대전 중 기존 권한·출석 검사를 거쳐 사용할 Info 명령의 정확한 형식을 확인하는 함수
function isInfoServerRaidAdditionalCommand(msg) {
    return GLOBAL_CONFIG.serverRaid.commands.additionalExact.indexOf(msg) !== -1 || /^\/정보\s+\S(?:.*\S)?\s*$/.test(msg);
}

// 기존 서버명 뒤에 같은 원본의 누적 우승 횟수를 덧붙이는 함수
function formatInfoServerRaidServer(data, server) {
	var name = normalizeRankServerName(server);
	if (GLOBAL_CONFIG.serverRanking.labels.indexOf(name) === -1) return name || "미등록";
	var wins = data && data.serverRaid && data.serverRaid.wins[name];
	return name + "⭐" + (wins || 0);
}

// 개인 종합매력 결과를 소속 서버별로 합산하는 함수
function buildServerRankingRows(userScores, data) {
	var labels = GLOBAL_CONFIG.serverRanking.labels;
	var servers = [];
	var serverMap = {};
	for (var i = 0; i < labels.length; i++) {
		var server = { name: labels[i], totalExp: 0, users: [] };
		servers.push(server);
		serverMap[labels[i]] = server;
	}
	for (var j = 0; j < userScores.length; j++) {
		var row = userScores[j];
		var member = data.member[row.key];
		var name = normalizeRankServerName(member && member.server);
		if (!serverMap[name]) continue;
		serverMap[name].totalExp += row.totalExp;
		serverMap[name].users.push(row);
	}
	servers.sort(function (a, b) { return b.totalExp - a.totalExp || labels.indexOf(a.name) - labels.indexOf(b.name); });
	return servers;
}

// 상위 3위 메달과 그 밖의 순위 번호를 표시하는 함수
function formatOverallRankPosition(rank) {
	return rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : rank + "위";
}

// 개인 종합순위의 한 줄을 출력하는 함수
function formatOverallUserRow(row, rank, data, petData, guildData, sender) {
	return formatOverallRankPosition(rank) + " " + formatRankNickname(data, petData, guildData, row.key) + " · 👑 " + numberWithCommas(row.totalExp) + (row.key === sender ? " ← 나" : "");
}

// 공통 닉네임의 접두어와 아이디 괄호를 각각 한 번씩 출력하는 함수
function formatRankNickname(data, petData, guildData, user) {
	var text = checkRank(data, petData, guildData, user);
	var parts = text.match(/^(\[무쌍⚔️\])?([\s\S]*)$/);
	return (parts[1] || "") + "[" + parts[2] + "]";
}

// 서버 합산 순위의 두 줄을 출력하는 함수
function formatOverallServerRow(server, rank, myServer, data) {
	return formatOverallRankPosition(rank) + " " + formatInfoServerRaidServer(data, server.name) + "\n└ 👑 " + numberWithCommas(server.totalExp) + (server.name === myServer ? " 🏠" : "");
}

// 월드 개인 종합순위 메시지를 생성하는 함수
function buildWorldOverallRankingMessage(rows, sender, data, petData, guildData) {
	var myIndex = -1;
	for (var i = 0; i < rows.length; i++) if (rows[i].key === sender) { myIndex = i; break; }
	var lines = ["👑 월드 종합순위", "━━━━━━━━━━━━━", formatRankNickname(data, petData, guildData, sender) + "님", "", "🏆 월드 순위: " + (myIndex < 0 ? "순위없음" : (myIndex + 1) + "위"), "👑 종합매력: " + numberWithCommas(myIndex < 0 ? 0 : rows[myIndex].totalExp), ""];
	if (myIndex === 0 && rows.length > 1) {
		var lead = rows[0].totalExp - rows[1].totalExp; // 2위와 실제 매력 차이
		lines.push(lead === 0 ? "👑 2위와 같은 종합매력입니다." : "👑 정상의 자리를 지키는 중!\n2위 [" + checkRank(data, petData, guildData, rows[1].key) + "]님 보다\n종합매력💞 " + numberWithCommas(lead) + " 앞서 있어요!");
	} else if (myIndex > 0) {
		var needed = rows[myIndex - 1].totalExp - rows[myIndex].totalExp + 1; // 바로 윗순위 추월에 필요한 매력
		lines.push("🎯 한 단계 위까지!\n" + myIndex + "위 [" + checkRank(data, petData, guildData, rows[myIndex - 1].key) + "]님 추월까지\n종합매력💞 +" + numberWithCommas(needed) + " 필요해요!");
	}
	lines.push("", "━━━━━━━━━━━━━");
	for (var j = 0; j < rows.length; j++) {
		if (j === 3) lines.push(allsee);
		lines.push(formatOverallUserRow(rows[j], j + 1, data, petData, guildData, sender));
	}
	lines.push("", "━━━━━━━━━━━━━", "📊 종합매력 집계 기준", "캐슬⚔️ + 레이드👾 + 펫강화⭐️", "└ 펫강화 1강당 1,000 합산", "", "🎁 매일 월드 1~150위 차등 보상", "└ 자세히 보기: /종합순위보상");
	return lines.join("\n");
}

// 소속 서버 현황과 서버 내 TOP 10을 한 메시지로 출력하는 함수
function buildCombinedServerRankingMessage(servers, sender, data, petData, guildData) {
	var myServerName = normalizeRankServerName(data.member[sender] && data.member[sender].server);
	var myServer = null;
	var serverRank = 0;
	for (var i = 0; i < servers.length; i++) if (servers[i].name === myServerName) { myServer = servers[i]; serverRank = i + 1; break; }
	var myUserRank = 0;
	if (myServer) for (var k = 0; k < myServer.users.length; k++) if (myServer.users[k].key === sender) { myUserRank = k + 1; break; }
	var lines = ["🏰 서버 종합순위", "🌐 전체 " + servers.length + "개 서버 /서버순위", "━━━━━━━━━━━━━", formatRankNickname(data, petData, guildData, sender) + "님", "", "🏠 소속 서버: " + formatInfoServerRaidServer(data, myServerName), "🏆 서버 순위: " + (serverRank ? serverRank + "위" : "순위없음") + " · 👤 서버 내 순위: " + (myUserRank ? myUserRank + "위" : "순위없음"), "👑 서버 합산 매력: " + numberWithCommas(myServer ? myServer.totalExp : 0), "━━━━━━━━━━━━━", "🏠 우리 서버 개인 종합순위", allsee, ""];
	var users = myServer ? myServer.users : [];
	for (var j = 0; j < users.length && j < 10; j++) {
		lines.push(formatOverallUserRow(users[j], j + 1, data, petData, guildData, sender));
	}
	lines.push("", "📋 서버 내 상위 10위까지 표시됩니다.", "━━━━━━━━━━━━━", "🌐 서버별 종합매력 합산 순위", "");
	for (var s = 0; s < servers.length; s++) lines.push(formatOverallServerRow(servers[s], s + 1, myServerName, data), "");
	lines.push("━━━━━━━━━━━━━", "🏠 내 소속 서버", "⭐ 서버 레이드대전 누적 우승 횟수", "📊 소속 유저들의 종합매력 합산 기준");
	return lines.join("\n");
}

// 전체 서버의 종합매력 순위만 출력하는 함수
function buildStandaloneServerRankingMessage(servers, sender, data) {
	var myServerName = normalizeRankServerName(data.member[sender] && data.member[sender].server);
	var lines = ["🏰 서버 종합순위", "🌐 전체 " + servers.length + "개 서버", "━━━━━━━━━━━━━"];
	for (var i = 0; i < servers.length; i++) {
		if (i === 3) lines.push(allsee);
		lines.push(formatOverallServerRow(servers[i], i + 1, myServerName, data), "");
	}
	lines.push("━━━━━━━━━━━━━", "🏠 내 소속 서버", "⭐ 서버 레이드대전 누적 우승 횟수", "📊 소속 유저들의 종합매력 합산 기준");
	return lines.join("\n");
}

// 종합순위에서 본인 기준 다음 순위 격차 안내 문구 생성
function buildTotalRankingGapGuide(userScores, sender, data, petData, guildData, homeData, petSkillData) {
	if (!userScores || !userScores.length) return "";

	var myIndex = -1;
	for (var i = 0; i < userScores.length; i++) {
		if (userScores[i] && userScores[i].key === sender) {
			myIndex = i;
			break;
		}
	}
	if (myIndex < 0) return "";

	var myNick = checkRank(data, petData, guildData, sender);
	if (myIndex === 0) {
		if (userScores.length < 2) return "";
		var secondUser = userScores[1].key;
		var secondNick = checkRank(data, petData, guildData, secondUser);
		var firstGap = Math.max(0, userScores[0].totalExp - userScores[1].totalExp);
		return "👀 뒤를 조심하세요!\n" + myNick + "님은 현재 🏆 1등!\n" + secondNick + "님이 ☆ " + numberWithCommas(firstGap) + " 차이로 바짝 추격 중! 👣\n\n";
	}

	var prevRow = userScores[myIndex - 1];
	var myRow = userScores[myIndex];
	var prevNick = checkRank(data, petData, guildData, prevRow.key);
	var needGap = Math.max(0, prevRow.totalExp - myRow.totalExp + 1);
	return "앗, 간발의 차이!\n" + myNick + "님의 순위는 " + (myIndex + 1) + "등!\n종합매력을 ☆ " + numberWithCommas(needGap) + "만 더 모으면\n" + prevNick + "님을 제치고 순위가 상승합니다! 🚀\n\n";
}

// 현재 응답의 본인 매력만 재사용하고 기존 엔진 정렬 순서를 그대로 보존하는 함수
function getMemberRank(memberName, data, petData, homeData, petSkillData, guildData, knownMemberTotalExp) {
	let members = data.member;
	let userScores = [];
	var rankSkillNames = Object.create(null); // 한 번의 순위 계산 안에서 동일한 스킬명 변환 결과만 공유

	// 사용자별 점수 계산 후 배열에 저장
	for (let key in members) {
		if (petData[key]) {
			var totalExp;
			if (key === memberName && typeof knownMemberTotalExp === "number" && isFinite(knownMemberTotalExp)) totalExp = knownMemberTotalExp;
			else {
				var castleRaidCommon = { rankPair: { skillNames: rankSkillNames } }; // 한 회원의 캐슬·레이드 계산이 끝나면 폐기
				let castleExp = calculateCastleExp(key, data, petData, homeData, petSkillData, false, guildData, castleRaidCommon) || 0;
				let raidExp = calculateRaidExp(key, data, petData, homeData, petSkillData, false, guildData, castleRaidCommon) || 0;
				let upgradeBonus = calculatePetUpgradeCharm(key, data, petData);
				totalExp = castleExp + raidExp + upgradeBonus;
			}

			userScores.push({ key: key, totalExp: totalExp });
		}
	}

	// 점수를 기준으로 정렬
	userScores.sort((a, b) => b.totalExp - a.totalExp);

	// 특정 멤버의 순위 찾기
	for (let i = 0; i < userScores.length; i++) {
		if (userScores[i].key === memberName) {
			return i + 1; // 순위는 1부터 시작
		}
	}

	return -1; // 해당 멤버가 순위에 없음
}

// function generateRanking(data, petData) {
//   let members = data.member;
//   let sortedUsrs = Object.keys(members)
//     .filter(key => petData[key] && petData[key].ring)
//     .sort((a, b) => {
//       let A = calculateCastleExp(a, data, petData) + calculateRaidExp(a, data, petData) + (petData[a].upgrade * 1000);
//       let B = calculateCastleExp(b, data, petData) + calculateRaidExp(b, data, petData) + (petData[b].upgrade * 1000);
//       return B - A;
//     });

//   let rankingMsg1 = '';  // 상위 10명의 순위 메시지
//   let rankingMsg2 = '';  // 나머지 사용자들의 순위 메시지

//   // 상위 10명의 사용자 메시지
//   for (let i = 0; i < 10 && i < sortedUsrs.length; i++) {
//     let memberName = sortedUsrs[i];
//     let Rsender1 = members[memberName].rank.emoji + memberName;
//     let rankEmoji1 = getRankEmoji(i + 1);
//     rankingMsg1 += rankEmoji1 + Rsender1 + ' - 👑 ' + numberWithCommas(calculateCastleExp(memberName, data, petData) + calculateRaidExp(memberName, data, petData) + (petData[memberName].upgrade * 1000)) + '\n';
//   }

//   // 나머지 사용자들에 대해 순위 메시지를 작성합니다.
//   for (let i = 10; i < sortedUsrs.length; i++) {
//     let memberName = sortedUsrs[i];
//     let Rsender2 = members[memberName].rank.emoji + memberName;
//     let rankEmoji2 = getRankEmoji(i + 1);
//     rankingMsg2 += rankEmoji2 + Rsender2 + ' - 👑 ' + numberWithCommas(calculateCastleExp(memberName, data, petData) + calculateRaidExp(memberName, data, petData) + (petData[memberName].upgrade * 1000)) + '\n';
//   }

//   // 상위 10명과 나머지 사용자들의 순위 메시지를 반환합니다.
//   return {
//     rankingMsg1: rankingMsg1,
//     rankingMsg2: rankingMsg2
//   };
// };

function generateRingRanking(petData, members) {
	let gradeArray = Object.keys(itemInfoData.ring);

	let sortedUsrs = Object.keys(members)
		.filter((key) => petData[key] && petData[key].ring)
		.sort((a, b) => {
			return (gradeArray.indexOf(petData[b].ring.grade) + 1) * 100 + petData[b].ring.upgrade - ((gradeArray.indexOf(petData[a].ring.grade) + 1) * 100 + petData[a].ring.upgrade);
		});

	let rankingMsg1 = ""; // 상위 10명의 순위 메시지
	let rankingMsg2 = ""; // 나머지 사용자들의 순위 메시지

	// 상위 10명의 사용자 메시지
	for (let i = 0; i < 10 && i < sortedUsrs.length; i++) {
		let username1 = sortedUsrs[i];
		let Rsender1 = getMemberRankEmojiForDisplay(members[username1]) + username1;
		let rankEmoji1 = getRankEmoji(i + 1);
		rankingMsg1 += rankEmoji1 + Rsender1 + " - 강화 레벨: " + (gradeArray.indexOf(petData[username1].ring.grade) * 100 + petData[username1].ring.upgrade) + "💍\n";
	}

	// 나머지 사용자들에 대해 순위 메시지를 작성합니다.
	for (let i = 10; i < sortedUsrs.length; i++) {
		let username2 = sortedUsrs[i];
		let Rsender2 = getMemberRankEmojiForDisplay(members[username2]) + username2;
		let rankEmoji2 = getRankEmoji(i + 1);
		rankingMsg2 += rankEmoji2 + Rsender2 + " - 강화 레벨: " + (gradeArray.indexOf(petData[username2].ring.grade) * 100 + petData[username2].ring.upgrade) + "💍\n";
	}

	// 상위 10명과 나머지 사용자들의 순위 메시지를 반환합니다.
	return {
		rankingMsg1: rankingMsg1,
		rankingMsg2: rankingMsg2
	};
}
// 펫강화순위 생성 함수
function generatePetUpgradeRanking(petData, members) {
	// 필터링: 펫이 있고 강화 레벨이 1 이상인 사용자만 포함
	let sortedUsrs = Object.keys(members)
		.filter((key) => petData[key] && petData[key].upgrade && petData[key].upgrade > 0)
		.sort((a, b) => {
			if (petData[b].upgrade === petData[a].upgrade) {
				// 강화 레벨이 동일하면 강화 성공 시간을 비교
				return new Date(petData[a].upgradeDateTime) - new Date(petData[b].upgradeDateTime);
			}
			// 강화 레벨이 다르면 강화 레벨을 기준으로 정렬
			return petData[b].upgrade - petData[a].upgrade;
		});

	let rankingMsg1 = ""; // 상위 10명의 순위 메시지
	let rankingMsg2 = ""; // 나머지 사용자들의 순위 메시지

	// 상위 10명의 사용자 메시지
	for (let i = 0; i < 10 && i < sortedUsrs.length; i++) {
		let username1 = sortedUsrs[i];
		let Rsender1 = getMemberRankEmojiForDisplay(members[username1]) + username1;
		let rankEmoji1 = getRankEmoji(i + 1);
		rankingMsg1 += rankEmoji1 + Rsender1 + " - 강화 레벨: " + petData[username1].upgrade + "⭐\n";
	}

	// 나머지 사용자들에 대해 순위 메시지를 작성합니다.
	for (let i = 10; i < sortedUsrs.length; i++) {
		let username2 = sortedUsrs[i];
		let Rsender2 = getMemberRankEmojiForDisplay(members[username2]) + username2;
		let rankEmoji2 = getRankEmoji(i + 1);
		rankingMsg2 += rankEmoji2 + Rsender2 + " - 강화 레벨: " + petData[username2].upgrade + "⭐\n";
	}

	// 상위 10명과 나머지 사용자들의 순위 메시지를 반환합니다.
	return {
		rankingMsg1: rankingMsg1,
		rankingMsg2: rankingMsg2
	};
}

// 펫 순위 생성 함수
function generatePetRanking(petData) {
	let sortedPets = Object.keys(petData).sort((a, b) => petData[b].petexp - petData[a].petexp);
	let rankingMsg1 = "";
	let rankingMsg2 = "";
	for (let i = 0; i < sortedPets.length; i++) {
		let username = sortedPets[i];
		let petInfo = petData[username];
		if (petInfo.petexp > 5) {
			let rankEmoji = getRankEmoji(i + 1);
			let rankingMsg = rankEmoji + petInfo.petimg + petInfo.pettitle + " " + petInfo.petname + " 💕 " + numberWithCommas(petInfo.petexp) + "\n";
			if (i < 10) {
				rankingMsg1 += rankingMsg;
			} else {
				rankingMsg2 += rankingMsg;
			}
		}
	}
	return {
		rankingMsg1: rankingMsg1,
		rankingMsg2: rankingMsg2
	};
}
// 캐슬매력순위 생성 함수
function generateCastleRanking(petData, data, homeData, guildData, petSkillData) {
	var castleScores = {}; // 정렬과 출력이 함께 사용하는 최종 캐슬 매력
	for (var user in petData) {
		if (petData.hasOwnProperty(user)) castleScores[user] = calculateCastleExp(user, data, petData, homeData, petSkillData, false, guildData);
	}
	let sortedCastlePets = Object.keys(petData).sort((a, b) => {
		return castleScores[b] - castleScores[a];
	});
	let rankingMsg1 = "";
	let rankingMsg2 = "";
	for (let i = 0; i < sortedCastlePets.length; i++) {
		let username = sortedCastlePets[i];
		let petInfo = petData[username];
		let totalCastleExp = castleScores[username];

		if (totalCastleExp > 5) {
			let rankEmoji = getRankEmoji(i + 1);
			let rankingMsg = rankEmoji + petInfo.petimg + petInfo.pettitle + " " + petInfo.petname + " ⚔ " + numberWithCommas(totalCastleExp) + "\n";
			if (i < 10) {
				rankingMsg1 += rankingMsg;
			} else {
				rankingMsg2 += rankingMsg;
			}
		}
	}
	return {
		rankingMsg1: rankingMsg1,
		rankingMsg2: rankingMsg2
	};
}

// 레이드매력순위 생성 함수
function generateRaidRanking(petData, data, homeData, guildData, petSkillData) {
	var raidScores = {}; // 정렬과 출력이 함께 사용하는 최종 레이드 매력
	for (var user in petData) {
		if (petData.hasOwnProperty(user)) raidScores[user] = calculateRaidExp(user, data, petData, homeData, petSkillData, false, guildData);
	}
	var sortedRaidPets = Object.keys(petData).sort(function (a, b) {
		return raidScores[b] - raidScores[a];
	});

	var rankingMsg1 = "";
	var rankingMsg2 = "";

	for (var i = 0; i < sortedRaidPets.length; i++) {
		var username = sortedRaidPets[i];
		var petInfo = petData[username];
		var totalRaidExp = raidScores[username];

		if (totalRaidExp > 5) {
			var rankEmoji = getRankEmoji(i + 1);
			var rankingMsg = rankEmoji + petInfo.petimg + petInfo.pettitle + " " + petInfo.petname + " 👾 " + numberWithCommas(totalRaidExp) + "\n";
			if (i < 10) {
				rankingMsg1 += rankingMsg;
			} else {
				rankingMsg2 += rankingMsg;
			}
		}
	}

	return {
		rankingMsg1: rankingMsg1,
		rankingMsg2: rankingMsg2
	};
}

// 시련의탑 생성 함수
function trialTowerRanking(data, petData, guildData, trialTower) {
	// 유저 데이터가 없으면 빈 값 반환
	if (!trialTower.user || Object.keys(trialTower.user).length === 0) {
		return {
			rankingMsg1: "🚀 시련의 탑 랭킹 데이터가 없습니다.",
			rankingMsg2: ""
		};
	}

	// 유저 데이터를 배열로 변환하여 정렬 준비
	let sortedUsers = Object.keys(trialTower.user)
		.filter((username) => data.member[username])
		.map((username) => ({
			name: username,
			floor: trialTower.user[username].floor,
			lastWinTime: new Date(trialTower.user[username].lastWinTime)
		}))
		.sort((a, b) => {
			// 1. 층수 내림차순 정렬
			if (b.floor !== a.floor) {
				return b.floor - a.floor;
			}
			// 2. 같은 층이면 lastWinTime 오름차순 (먼저 도착한 사람이 상위)
			return a.lastWinTime - b.lastWinTime;
		});

	let rankingMsg1 = "";
	let rankingMsg2 = "";

	for (let i = 0; i < sortedUsers.length; i++) {
		let user = sortedUsers[i];
		let rankEmoji = getRankEmoji(i + 1);
		let rankingMsg = rankEmoji + " " + checkRank(data, petData, guildData, user.name) + " | 층수: " + user.floor + "층\n";

		if (i < 10) {
			rankingMsg1 += rankingMsg;
		} else {
			rankingMsg2 += rankingMsg;
		}
	}

	return {
		rankingMsg1: rankingMsg1,
		rankingMsg2: rankingMsg2
	};
}

function getDiceEmoji(number) {
	var diceEmojis = ["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "6️⃣", "7️⃣", "8️⃣", "9️⃣", "🔟"];
	return diceEmojis[number - 1];
}
// 날짜 형식 변환 함수
// 내정보의 대상별 공통 머리말을 승인된 순서로 만드는 함수
function buildSelfInfoHeader(data, petData, guildData, titleInfo, sender, heading) {
	var member = data.member[sender];
	var lines = [];
	var title = getTitle(member, titleInfo);
	var premium = isInfoSupportPassActive(data, sender, "premium");
	if (premium && heading === "종합 정보") lines.push("[👑호이패스 프리미엄👑]");
	if (title) lines.push(title);
	if (premium && heading !== "종합 정보") lines.push("👑호이패스 프리미엄👑");
	lines.push("[" + checkRank(data, petData, guildData, sender) + "] 님의 " + heading);
	if (member.server) lines.push(formatInfoServerRaidServer(data, member.server));
	if (member.firstSponsor === true) lines.push("🐹호이월드 후원자🐹");
	return lines;
}

// 검증된 구버전 목록을 사용하는 경우 매력 조회에 필요한 새 인형의 등급만 보완하는 함수
function getInfoDollCharmRows(dolls, legacy) {
	var digestExpected = legacy.prefixHashes[dolls.length];
	if (!digestExpected) return dolls;
	var rows = dolls.map(function (doll) {
		if (!doll || typeof doll !== "object") return null;
		return [doll.id, doll.name, doll.grade, doll.minTenths, doll.maxTenths, doll.largeTenths, doll.giantTenths, doll.special === true];
	});
	var digest = java.security.MessageDigest.getInstance("SHA-256").digest(new java.lang.String(JSON.stringify(rows)).getBytes("UTF-8"));
	var hex = "";
	for (var i = 0; i < digest.length; i++) hex += ("0" + ((digest[i] & 255).toString(16))).slice(-2);
	if (hex !== digestExpected) throw new Error("인형 고정 목록 기존 ID 정의 불일치: " + dolls.length + "종");
	var out = dolls.slice();
	for (var n = dolls.length - legacy.extensionStart; n < legacy.extensionGrades.length; n++) {
		var code = legacy.extensionGrades.charCodeAt(n), special = code >= 97;
		out.push({ id: "D" + ("0000" + (legacy.extensionStart + n + 1)).slice(-4), grade: code - (special ? 97 : 48), special: special });
	}
	return out;
}

// 인형도감 개인 기록에서 최초·중복 수집 매력과 실제 수집 종수를 계산하는 함수
function getSelfInfoDollCharm(catalog, shard, user, expectedCharm) {
	var config = GLOBAL_CONFIG.doll;
	if (!catalog || catalog.schemaVersion !== 1 || !Array.isArray(catalog.dolls) ||
		!shard || shard.schemaVersion !== 1 || !shard.users || typeof shard.users !== "object" || Array.isArray(shard.users)) {
		throw new Error("인형도감 원본 형식 오류");
	}
	var record = Object.prototype.hasOwnProperty.call(shard.users, user) ? shard.users[user] : null;
	var catches = record ? record.catches : {};
	if (!catches || typeof catches !== "object" || Array.isArray(catches)) throw new Error("인형도감 획득 기록 오류");
	var dolls = getInfoDollCharmRows(catalog.dolls, config.legacyCatalog);
	var totalSpecial = 0;
	for (var i = 0; i < dolls.length; i++) if (dolls[i].special === true) totalSpecial++;
	var ids = Object.keys(catches);
	var first = 0, duplicate = 0, special = 0;
	for (var i = 0; i < ids.length; i++) {
		var id = ids[i], doll = dolls[Number(id.substring(1)) - 1], count = catches[id] && catches[id].count;
		if (!doll || doll.id !== id || !isAdventureGemInteger(count, 1) || !isAdventureGemInteger(config.charm[doll.grade], 1)) {
			throw new Error("인형도감 획득 기록 오류");
		}
		var base = config.charm[doll.grade] * (doll.special === true ? config.specialMultiplier : 1);
		first += base;
		duplicate += (count - 1) * (base / 100);
		if (doll.special === true) special++;
	}
	if (!isAdventureGemInteger(first + duplicate, 0)) throw new Error("인형도감 누적 매력 범위 초과");
	// 동시에 뽑기가 저장된 경우 서로 다른 시점의 소계는 표시하지 않는다.
	if (first + duplicate !== expectedCharm) return null;
	return { collected: ids.length, total: dolls.length, special: special, totalSpecial: totalSpecial, first: first, duplicate: duplicate };
}

// 설치된 도감의 목록과 대상 계정의 분할 기록만 현재 환경에서 읽는 함수
function readSelfInfoDollCharm(pet, user) {
	var config = GLOBAL_CONFIG.doll;
	var indexPath = resolveActiveDataPath(DATA_ROOT_PATH + config.paths.index);
	if (!new java.io.File(indexPath).exists()) return null;
	var shard = 0;
	for (var i = 0; i < user.length; i++) shard = (shard * 31 + user.charCodeAt(i)) % config.shardCount;
	var catalogPath = resolveActiveDataPath(DATA_ROOT_PATH + config.paths.catalog);
	var shardPath = resolveActiveDataPath(DATA_ROOT_PATH + config.paths.shardPrefix + shard + ".json");
	return getSelfInfoDollCharm(JSON.parse(FileStream.read(catalogPath, "utf-8")), JSON.parse(FileStream.read(shardPath, "utf-8")),
		user, pet && pet.dollCharm !== undefined ? pet.dollCharm : 0);
}

// 실제 매력 계산이 사용한 구성·비율만 내정보 매력 화면에 표시하는 함수
function buildSelfInfoCharm(data, petData, guildData, homeData, petSkillData, titleInfo, sender, dollDetails) {
	var member = data.member[sender];
	var stats = getAdventureStatState(member);
	var level = Math.max(1, parseInt(member.lv, 10) || 1);
	var promotion = getInfoAdventureLevelSummary(level);
	var levelBonus = (level - 1) * GLOBAL_CONFIG.level.baseCharmPercent;
	var promotionBonus = promotion.charmPercent - levelBonus;
	var pet = petData && petData[sender];
	var breakdown = {};
	var common = { breakdown: breakdown };
	var castle = pet ? calculateCastleExp(sender, data, petData, homeData, petSkillData, false, guildData, common) : 0;
	var raid = pet ? calculateRaidExp(sender, data, petData, homeData, petSkillData, false, guildData, common) : 0;
	var effectiveUpgrade = calculateEffectivePetUpgradeLevel(sender, data, petData);
	var upgradeCharm = effectiveUpgrade * GLOBAL_CONFIG.pet.totalCharmPerUpgrade;
	var total = castle + raid + upgradeCharm;
	var top = buildSelfInfoHeader(data, petData, guildData, titleInfo, sender, "매력 정보");
	top.push("━━━━━━━━━━━━", "💞 종합매력 " + numberWithCommas(total), "⚔️ 캐슬 " + numberWithCommas(castle),
		"👾 레이드 " + numberWithCommas(raid), "🐾 펫강화 기여 +" + numberWithCommas(upgradeCharm), "━━━━━━━━━━━━", "📖 내 매력이 올라간 이유");
	var c = breakdown.castle, r = breakdown.raid;
	var quest = member.adventureQuest && member.adventureQuest.totals;
	var details = [
		"📈 레벨·스탯·퀘스트",
		"레벨업 누적", formatSelfInfoCharmPair(levelBonus, levelBonus, true, true),
		"일반 승급·대승급 누적", formatSelfInfoCharmPair(promotionBonus, promotionBonus, true, true),
		"💪 힘 " + stats.strength[0], "└ ⚔️ +" + formatSelfInfoCharmValue(getAdventureStatBonus(member, 0), true) + "%",
		"🎯 집중 " + stats.focus[0], "└ 👾 +" + formatSelfInfoCharmValue(getAdventureStatBonus(member, 1), true) + "%",
		"🤝 교감 " + stats.bond[0], "└ 펫강화 +" + numberWithCommas(getAdventureStatBonus(member, 2)) + "강 · 현재 강화에 포함",
		"📜 퀘스트 완료 효과", formatSelfInfoCharmPair(quest && Number(quest.castlePercent) || 0, quest && Number(quest.raidPercent) || 0, true, true),
		"📌 미사용 스탯 " + numberWithCommas(stats.points) + "개"
	];
	if (c && r) {
		details.push("━━━━━━━━━━━━", "💟 적용 중인 매력 버프", "홈뱃지 대표·보조 합계", formatSelfInfoCharmPair(c.badge, r.badge, true, true),
			"🏰 길드공헌 큐브", formatSelfInfoCharmPair(c.guild, r.guild, true, true),
			"━━━━━━━━━━━━", "🧩 매력의 구성", "기본 매력", formatSelfInfoCharmPair(c.base, r.base, false, false),
			"🐹 미니펫", formatSelfInfoCharmPair(c.mini, r.mini, false, true),
			"📙 장착 펫스킬", formatSelfInfoCharmPair(c.skill, r.skill, false, true),
			"📿 펜던트 본체", formatSelfInfoCharmPair(c.pendantBody, r.pendantBody, false, true),
			"💚 펜던트 보석", formatSelfInfoCharmPair(c.pendantGem, r.pendantGem, false, true),
			"🪽 모험가 보석", formatSelfInfoCharmPair(c.gem, r.gem, false, true),
			"🏡 펫홈·평수·가구", formatSelfInfoCharmPair(c.home, r.home, false, true),
			"🏘️ 별채·가구 스킬", formatSelfInfoCharmPair(c.homeSkill, r.homeSkill, false, true),
			"━━━━━━━━━━━━", "🧸 인형도감");
		if (dollDetails) {
			details.push("📚 수집 " + numberWithCommas(dollDetails.collected) + "/" + numberWithCommas(dollDetails.total) + "종",
				"🌟 스페셜 " + numberWithCommas(dollDetails.special) + "/" + numberWithCommas(dollDetails.totalSpecial) + "종",
				"최초 수집 매력 +" + numberWithCommas(dollDetails.first), "중복 수집 매력 +" + numberWithCommas(dollDetails.duplicate));
		}
		details.push(formatSelfInfoCharmPair(c.doll, r.doll, false, true));
	}
	var codexPercent = (getMonsterSlotCodexScore(member) * 100 / GLOBAL_CONFIG.monsterSlotCodex.effectScoreBase).toFixed(2);
	var complete = member.monsterSlotCodex && member.monsterSlotCodex.version === 2 ? member.monsterSlotCodex.complete : 0;
	details.push("━━━━━━━━━━━━", "📖 몬스터슬롯 도감", "🏅 완성 " + complete + "/275종",
		"⚔️ 캐슬 +" + codexPercent + "%", "👾 레이드 +" + codexPercent + "%", "└ 영구 적용", "👉 /몬스터슬롯도감");
	details.push("━━━━━━━━━━━━", "📊 종합매력 계산", "캐슬 " + numberWithCommas(castle), "+ 레이드 " + numberWithCommas(raid),
		"+ 펫강화 " + numberWithCommas(effectiveUpgrade) + "강 × " + numberWithCommas(GLOBAL_CONFIG.pet.totalCharmPerUpgrade), "= 💞 " + numberWithCommas(total),
		"📌 기본 수치·증가율·적용 결과는 계산 단계가 달라요.", "최종 매력에 이미 반영된 내역이며 다시 더하지 않아요.",
		"━━━━━━━━━━━━", "📖 목차로: /내정보");
	return top.join("\n") + allsee + "\n" + details.join("\n");
}

// 매력의 정수와 퀘스트 소수 비율을 원래 단위로 표시하는 함수
function formatSelfInfoCharmValue(value, percent) {
	return percent ? String(Math.round(value * 1000) / 1000) : numberWithCommas(value);
}

// 승인된 캐슬·레이드 한 쌍 형식으로 출처별 수치를 표시하는 함수
function formatSelfInfoCharmPair(castle, raid, percent, added) {
	var plus = added ? "+" : "", suffix = percent ? "%" : "";
	return "└ ⚔️ " + plus + formatSelfInfoCharmValue(castle, percent) + suffix + " · 👾 " + plus + formatSelfInfoCharmValue(raid, percent) + suffix;
}

// 회원의 안정 계정 ID를 펫 챌린지 저장 키와 같은 형태로 읽는 함수
function getInfoPetChallengeAccountKey(data, sender) {
	var account = data.member[sender].serverRaidAccount;
	return account && typeof account.id === "string" && account.id ? "$" + account.id : "";
}

// /리셋으로 확정된 도전 회차의 요일과 등수·동점 여부를 조회하는 함수
function buildInfoPetChallengeRankLine(data, sender, now, challenge) {
	var config = GLOBAL_CONFIG.petChallenge;
	var game = data.petChallenge;
	challenge = challenge || getQuestChallengeProgress(data, null, sender);
	var day = challenge.day != null ? challenge.day : Math.floor((now + 32400000) / 86400000);
	var weekday = config.weekdays[new Date(day * 86400000).getUTCDay()];
	var key = getInfoPetChallengeAccountKey(data, sender);
	var records = game && game.records;
	var current = records && key ? records[key] : null;
	var prefix = "👾 " + weekday + " 펫 챌린지 · ";
	if (!challenge.recorded) return prefix + "미참여(/펫도전)";
	if (!current) return prefix + "공격 기록 완료";
	var rank = 1, tied = false;
	Object.keys(records).forEach(function (id) {
		if (id === key) return;
		if (records[id].attack > current.attack) rank++;
		else if (records[id].attack === current.attack) tied = true;
	});
	return prefix + "현재 " + (tied ? "공동 " : "") + rank + "등";
}

// 승인된 내정보 요약에 기존 레벨·매력·활동 계산 결과를 표시하는 함수
function buildSelfInfoSummary(data, petData, guildData, homeData, petSkillData, titleInfo, petTitleData, sender, educationInfoCount, educationNext) {
	var member = data.member[sender];
	var pet = petData && petData[sender];
	var home = homeData[sender] || {};
	var head = buildSelfInfoHeader(data, petData, guildData, titleInfo, sender, "종합 정보");
	var sponsor = member.firstSponsor === true ? head.pop() : "";
	if (member.server) {
		var community = head.length - 1;
		head[community] = "└ " + head[community];
	}
	var level = member.lv || 1, exp = member.exp || 0;
	var nextExp = getInfoLevelRequiredExperience(level);
	var percentage = nextExp > 0 ? Math.floor(exp / nextExp * 100) : 0;
	var common = {}; // 최종 캐슬·레이드 계산에 쓰이는 공통 입력 공유
	var castle = pet ? calculateCastleExp(sender, data, petData, homeData, petSkillData, false, guildData, common) || 0 : 0;
	var raid = pet ? calculateRaidExp(sender, data, petData, homeData, petSkillData, false, guildData, common) || 0 : 0;
	var total = parseInt(castle + raid + (pet ? calculatePetUpgradeCharm(sender, data, petData) : 0), 10) || 0;
	var guildInfo = getMyGuildInfo(data, guildData, sender);
	var challenge = GLOBAL_CONFIG.petChallenge && GLOBAL_CONFIG.petChallenge.enabled;
	var guildLabel = guildInfo && guildInfo.guild && !guildInfo.error ? guildInfo.guild.name + "(" + (guildInfo.guild.mark || "") + ")" : (challenge ? "미가입" : "없음");
	var chapterCount = getGmEducationChapterCount();
	var education = educationInfoCount === chapterCount ? "🎓 호월 교육 수료자 · " + educationInfoCount + "/" + chapterCount :
		"📘 호월 교육 " + educationInfoCount + "/" + chapterCount + " · 다음 " + educationNext + "챕터";
	var memberTitles = titleInfo && titleInfo.title && titleInfo.title.list || [];
	var petTitles = petTitleData && petTitleData.member && petTitleData.member[sender] && petTitleData.member[sender].title;
	var body = ["━━━━━━━━━━━━"];
	if (sponsor) body.push(sponsor);
	body.push(education, "🧭 " + getInfoAdventureLevelTitle(level) + " · Lv." + level,
		"└ 📊 EXP " + formatInfoAdventureExperience(exp) + " / " + formatInfoAdventureExperience(nextExp) + " (" + percentage + "%)",
		"🐾 동행펫 · " + (pet && pet.petname ? pet.petname : "없음"));
	if (challenge) {
		var key = getInfoPetChallengeAccountKey(data, sender);
		var player = key && data.petChallenge && data.petChallenge.players ? data.petChallenge.players[key] : null;
		body.push("└ 🏆 펫 챌린지 · 누적 우승 " + numberWithCommas(player && player.wins || 0) + "회");
	}
	body.push("", "💞 종합매력 " + numberWithCommas(total), "└ ⚔️ 캐슬 " + numberWithCommas(castle), "└ 👾 레이드 " + numberWithCommas(raid),
		"━━━━━━━━━━━━", "💎 다이아 " + numberWithCommas(member.diamond || 0) + "개", "🅟 " + numberWithCommas(member.point || 0),
		"━━━━━━━━━━━━", "📖 상세 메뉴·활동 보기");
	var details = ["📖 내정보 카테고리", "⚔️ 매력·성장: /내정보 매력", "💟 장비·스킬: /내정보 장비", "🎯 성공확률: /내정보 확률",
		"👑 이용 혜택: /내정보 혜택", "📚 전체 정보: /내정보 전체", "━━━━━━━━━━━━", "📌 소속·자격", "🏰 길드 " + guildLabel,
		"━━━━━━━━━━━━", "📖 활동 현황", "📅 가입일 " + formatDate(member.join), "✅ 총 출석 " + (member.cnt || 0) + "일", ""];
	var likes = member.like || 0;
	var activities = [
		"좋아홈💌 ×" + (home.likeCnt || 0) + " · 순위 " + getHomeLikeRank(sender, homeData) + "위",
		"좋아요💕 ×" + likes + " · 누적 " + (likes + (member.like0 || 0)),
		"🏷️ 타이틀 " + memberTitles.length + "개 · 펫타이틀 " + (petTitles && petTitles.list ? petTitles.list.length : 0) + "개"
	];
	return head.concat(body).join("\n") + allsee + "\n" + details.concat(activities).join("\n");
}

function formatDate(dateString) {
	if (!dateString) {
		return "-";
	} else {
		let year = dateString.substr(0, 4);
		let month = dateString.substr(4, 2);
		let day = dateString.substr(6, 2);
		return year + "년 " + month + "월 " + day + "일";
	}
}
function formatDate2(dateString) {
	if (!dateString) {
		return "-";
	} else {
		let month = dateString.substr(4, 2);
		let day = dateString.substr(6, 2);
		return month + "월 " + day + "일";
	}
}
// 날짜와 시간 형식 변환 함수
function formatDateTime(dateString) {
	var date = new Date(dateString);
	var year = date.getFullYear();
	var month = (date.getMonth() + 1).toString().padStart(2, "0"); // 월은 0부터 시작하므로 +1
	var day = date.getDate().toString().padStart(2, "0");
	var hours = date.getHours().toString().padStart(2, "0");
	var minutes = date.getMinutes().toString().padStart(2, "0");
	return year + "-" + month + "-" + day + " " + hours + ":" + minutes;
}
// active 값에 따라 해당하는 title 가져오기
function getTitle(memberInfo, titleInfo) {
	if (!titleInfo || !titleInfo.title) {
		return "";
	}
	let activeTitleNum = titleInfo.title.num;
	let titleList = titleInfo.title.list;
	if (activeTitleNum > 0 && titleList && titleList[activeTitleNum - 1]) {
		return titleList[activeTitleNum - 1].name;
	} else {
		return "";
	}
}
// 펫스킬 이름 정규화 함수
function normalizePetSkillName(skillName) {
	skillName = String(skillName || "")
		.replace(/^\[펫스킬북\]/, "")
		.replace(/📙/g, "")
		.replace(/✨/g, "")
		.trim();
	if (skillName.replace(/\s/g, "") === "대머리대장장이") return "대머리 대장장이";
	if (skillName === "하느님위에갓물주") return "하느님 위에 갓물주";
	if (skillName === "종의본능") return "종의 본능";
	if (skillName === "로열하우스") return "로열 하우스";
	if (skillName === "전투형지휘관") return "전투형 지휘관";
	if (skillName === "기사단증원") return "기사단 증원";
	if (skillName === "티어상승론") return "티어 상승론";
	if (skillName === "지휘관의재량") return "지휘관의 재량";
	if (skillName === "망한건맞아") return "망한건 맞아";
	return skillName;
}
// 펫스킬 데이터 초기화 함수
function initPetSkillUser(petSkillData, user) {
	if (!petSkillData[user]) petSkillData[user] = {};
	if (!petSkillData[user].petSkills || typeof petSkillData[user].petSkills !== "object") {
		petSkillData[user].petSkills = { equipped: [], bag: {} };
	}
	if (!(petSkillData[user].petSkills.equipped instanceof Array)) petSkillData[user].petSkills.equipped = [];
	if (!petSkillData[user].petSkills.bag || typeof petSkillData[user].petSkills.bag !== "object") petSkillData[user].petSkills.bag = {};
	return petSkillData[user].petSkills;
}

// 대표 또는 보조에 창조 미니펫이 장착되어 있는지 확인하는 함수
function hasEquippedCreationMiniPet(petData, user) {
	return getMiniPetSkillCharmRate(petData, user, "creationMiniPet") > 0;
}
// 한 순위 조회에서 같은 문자열의 정규화만 재사용하고 비문자 입력은 원래 규칙을 따른다.
function getRankPetSkillName(name, cache) {
	if (!cache || typeof name !== "string") return normalizePetSkillName(name);
	if (cache[name] === undefined) cache[name] = normalizePetSkillName(name);
	return cache[name];
}

// 장착된 펫스킬 이름 배열 반환 함수
function getEquippedPetSkillNames(petSkillData, user, nameCache) {
	if (!petSkillData || !petSkillData[user]) return [];
	var skills = initPetSkillUser(petSkillData, user);
	var names = nameCache ? skills.equipped.map(function (name) { return getRankPetSkillName(name, nameCache); }) : skills.equipped.map(normalizePetSkillName);
	return names.filter(function (name) {
		return !!name;
	});
}
// 영주가 명시한 저장 세율을 조회하고 미점령 징수를 구분하는 함수
function getHoiCastleTaxRate(data, petSkillData) {
    var castle = data.HoiCastle;
    if (!castle || !castle.lord) return 0;
    return castle.taxRate === undefined ? (hasPetSkill(petSkillData, castle.lord, "악덕한 영주") ? GLOBAL_CONFIG.guildWar.lordTaxRate : 0) : Number(castle.taxRate || 0);
}

// 미점령 포인트 상점의 기본 과세와 점령 영주의 기존 세율을 구분하는 함수
function getPointShopTaxRate(data, petSkillData) {
    return !data.HoiCastle || !data.HoiCastle.lord ? GLOBAL_CONFIG.pointShop.vacantTaxRate : getHoiCastleTaxRate(data, petSkillData);
}

// 특정 스킬이 장착되어 있는지 확인하는 함수
function hasPetSkill(petSkillData, user, skillName) {
	skillName = normalizePetSkillName(skillName);
	var equipped = getEquippedPetSkillNames(petSkillData, user);
	return equipped.indexOf(skillName) !== -1;
}
// 등급 조건부 펫스킬의 대표 100%와 보조 50% 기여분을 합산하는 함수
function getMiniPetSkillCharmRate(petData, user, condition) {
	var pet = petData && petData[user] ? petData[user] : null;
	if (!pet) return 0;
	var primaryMatches = condition === "creationMiniPet" ? !!(pet.miniPet && pet.miniPet.grade === "창조") : condition === "eliteMiniPet" && !!isElite(pet.miniPet);
	var supportMatches = condition === "creationMiniPet" ? !!(pet.miniPetSupport && pet.miniPetSupport.grade === "창조") : condition === "eliteMiniPet" && !!isElite(pet.miniPetSupport);
	return (primaryMatches ? 1 : 0) + (supportMatches ? GLOBAL_CONFIG.petSkill.miniPetSupportCharmRate : 0);
}
// 조건형 종합매력 펫스킬의 현재 발동 여부를 확인하는 함수
function isInfoPetSkillCharmConditionActive(skillData, petData, homeData, user) {
	if (!skillData || !skillData.condition) return true;
	if (skillData.condition === "eliteMiniPet" || skillData.condition === "creationMiniPet") {
		return getMiniPetSkillCharmRate(petData, user, skillData.condition) > 0;
	}
	if (skillData.condition === "arcanaFurniture") {
		return getOwnedFurnitureCountByGrade(homeData, user, "아르카나 루미에르") >= 5;
	}
	return false;
}
// 장착 중인 비티어 종합매력 펫스킬의 레이드 또는 캐슬 보너스를 합산하는 함수
function getEquippedNonTierPetSkillExp(petSkillData, petData, homeData, user, expType, equippedSkillNames, rankPair) {
	if (rankPair) rankPair.raidSkillExp = 0;
	var equipped = equippedSkillNames || getEquippedPetSkillNames(petSkillData, user);
	var charmSkills = GLOBAL_CONFIG.petSkill.charmSkills;
	var counted = {};
	var totalExp = 0;
	for (var i = 0; i < equipped.length; i++) {
		var skillName = getRankPetSkillName(equipped[i], rankPair && rankPair.skillNames);
		if (counted[skillName]) continue;
		counted[skillName] = true;
		var skillData = charmSkills[skillName];
		if (!skillData || !isInfoPetSkillCharmConditionActive(skillData, petData, homeData, user)) continue;
		var slotRate = skillData.condition === "eliteMiniPet" || skillData.condition === "creationMiniPet" ? getMiniPetSkillCharmRate(petData, user, skillData.condition) : 1; // 조건 충족 슬롯의 합산 반영률
		totalExp += Math.floor((parseInt(skillData[expType], 10) || 0) * slotRate);
		if (rankPair) rankPair.raidSkillExp += Math.floor((parseInt(skillData.raidExp, 10) || 0) * slotRate);
	}
	return totalExp;
}
// 장착된 티어 전용 펫스킬의 레이드·캐슬 공통 매력 보너스 합산 함수
function getEquippedTierPetSkillExp(petSkillData, user, equippedSkillNames) {
	var equipped = equippedSkillNames || getEquippedPetSkillNames(petSkillData, user);
	var totalExp = 0;
	for (var i = 0; i < equipped.length; i++) {
		totalExp += TIER_PET_SKILL_EXP[equipped[i]] || 0;
	}
	return totalExp;
}
// 펫스킬 슬롯 개수 계산 함수


// 계산된 채크랭크의 외곽 표기를 현재 응답에만 등록하는 함수
function rememberHalloweenRank(rank) {
    var ctx = getCurrentContext();
    if (ctx.halloweenState && ctx.halloweenState.active) {
        if (!ctx.halloweenRanks) ctx.halloweenRanks = {};
        ctx.halloweenRanks[formatNicknameRankMessage("[" + rank + "]")] = true;
    }
    return rank;
}

// 원본 닉네임을 건드리지 않고 현재 응답의 장식·최상단 배너를 적용하는 함수
function formatHalloweenMessage(message, ctx) {
    if (typeof message !== "string" || !ctx.halloweenState || !ctx.halloweenState.active) return message;
    var labels = Object.keys(ctx.halloweenRanks || {}), suffix = GLOBAL_CONFIG.halloween.decoration;
    labels.sort(function (a,b) { return b.length - a.length; });
    for (var i = 0; i < labels.length; i++) {
        var label = labels[i];
        message = message.split(label + suffix).join(label).split(label).join(label + suffix);
    }
    if (ctx.halloweenScreen) {
        message = GLOBAL_CONFIG.halloween.banner + "\n" + message;
        ctx.halloweenScreen = false;
    }
    return message;
}

// 표시용 계정 ID에서 안전한 이벤트 파일 이름을 만드는 함수
function getHalloweenAccountName(id) {
    if (typeof id !== "string" || !/^[A-Za-z0-9_-]{1,128}$/.test(id)) throw new Error("할로윈 공통 계정 ID 오류");
    return GLOBAL_CONFIG.halloween.accountPrefix + id + ".json";
}

// 기존 화면에 덧붙일 사탕 표시 한 줄을 만드는 함수
function getHalloweenCandyLine(ctx, pointScreen) {
    if (!ctx.halloweenState || !ctx.halloweenState.active) return "";
    return (pointScreen ? "🍬: " : "🍬 할로윈 사탕: ") + numberWithCommas(ctx.halloweenBalance || 0) + "개\n";
}

// Main과 같은 이벤트 수량 검증을 조회 경로에도 적용하는 함수
function requireHalloweenInteger(value) {
    if (typeof value !== "number" || !isFinite(value) || value < 0 || Math.floor(value) !== value || value > 9007199254740991) throw new Error("할로윈 수량 형식 오류");
    return value;
}
// Main과 같은 이벤트 활성 상태 원본을 검증하는 함수
function requireHalloweenState(state) {
    if (!state || state.version !== 1 || typeof state.active !== "boolean" || typeof state.lastResetDay !== "string" || !Array.isArray(state.logs)) throw new Error("할로윈 이벤트 원본 형식 오류");
    requireHalloweenInteger(state.epoch);
    if (state.resetCycle !== undefined) requireHalloweenInteger(state.resetCycle);
    if (state.candyClearEpoch !== undefined) {
        requireHalloweenInteger(state.candyClearEpoch);
        if (state.candyClearEpoch > state.epoch) throw new Error("할로윈 사탕 종료 세대 오류");
    }
    return state;
}
// Main과 같은 이벤트 계정 원본을 검증하는 함수
function requireHalloweenAccount(account, id) {
    if (!account || account.version !== 1 || account.id !== id || typeof account.day !== "string" || !Array.isArray(account.purchases) || account.purchases.length !== 6 ||
        !Array.isArray(account.titles) || !Array.isArray(account.history) || !Array.isArray(account.orders) || !account.requests || typeof account.requests !== "object" || Array.isArray(account.requests)) throw new Error("할로윈 계정 원본 형식 오류");
    var values = [account.epoch, account.used, account.extra];
    for (var i = 0; i < values.length; i++) requireHalloweenInteger(values[i]);
    if (account.candy !== undefined) {
        if (account.free !== undefined || account.paid !== undefined) throw new Error("할로윈 사탕 잔액 형식 혼합");
        requireHalloweenInteger(account.candy);
    } else {
        requireHalloweenInteger(account.free); requireHalloweenInteger(account.paid);
        requireHalloweenInteger(account.free + account.paid);
    }
    if (account.resetCycle !== undefined) requireHalloweenInteger(account.resetCycle);
    for (var p = 0; p < account.purchases.length; p++) requireHalloweenInteger(account.purchases[p]);
    for (var t = 0; t < account.titles.length; t++) if (typeof account.titles[t] !== "number" || account.titles[t] < 0 || account.titles[t] >= 5 || Math.floor(account.titles[t]) !== account.titles[t] || account.titles.indexOf(account.titles[t]) !== t) throw new Error("할로윈 칭호 기록 오류");
    if (account.run !== null) {
        var run = account.run;
        var config = GLOBAL_CONFIG.halloween;
        if (!run || typeof run.id !== "string" || typeof run.day !== "string" || !Array.isArray(run.rooms) || !Array.isArray(run.results) || typeof run.resolved !== "boolean") throw new Error("할로윈 탐험 원본 오류");
        requireHalloweenInteger(run.epoch); requireHalloweenInteger(run.step); requireHalloweenInteger(run.total);
        if (run.step >= run.rooms.length || run.results.length !== run.step + (run.resolved ? 1 : 0)) throw new Error("할로윈 탐험 진행 오류");
        var rewardVersion = run.rewardVersion === undefined ? (run.rooms.length === config.previousRoomCount ? 2 : run.rooms.length === config.legacyRoomCount ? 1 : 0) : run.rewardVersion;
        var roomCount = rewardVersion === 1 ? config.legacyRoomCount : rewardVersion === 2 ? config.previousRoomCount : rewardVersion === 3 ? config.expandedRoomCount : rewardVersion === config.rewardVersion ? config.roomCount : 0;
        var placeCount = rewardVersion === 1 ? config.legacyPlaceCount : rewardVersion === 2 ? config.previousPlaceCount : config.placeCount; // Main과 같은 입장 당시 장소 범위 검증
        if (roomCount === 0 || run.rooms.length !== roomCount) throw new Error("할로윈 탐험 보상 기준 오류");
        for (var r = 0; r < run.rooms.length; r++) if (typeof run.rooms[r] !== "number" || run.rooms[r] < 0 || run.rooms[r] >= placeCount || Math.floor(run.rooms[r]) !== run.rooms[r] || run.rooms.indexOf(run.rooms[r]) !== r) throw new Error("할로윈 장소 기록 오류");
    }
    return account;
}

// 구 잔액과 단일 사탕 잔액에 같은 종료 소멸 기준을 적용하는 함수
function getHalloweenBalance(state, account) {
    if (!account) return 0;
    if (account.epoch > state.epoch) throw new Error("할로윈 계정과 이벤트 상태의 세대가 일치하지 않습니다.");
    if (account.candy !== undefined) return account.epoch === state.epoch ? requireHalloweenInteger(account.candy) : 0;
    var legacyPaid = state.candyClearEpoch === undefined || account.epoch >= state.candyClearEpoch ? account.paid : 0;
    return requireHalloweenInteger(legacyPaid + (account.epoch === state.epoch ? account.free : 0));
}

// Info 명령 진입점에서 복구 대기와 이벤트 표시용 원본만 읽는 함수
function runHalloweenInfoEntry(mode, ctx, data, user) {
    var config = GLOBAL_CONFIG.halloween, pendingPath = ctx.rootPath + config.pendingName;
    if (mode === "state") {
        if (!new java.io.File(pendingPath).exists() && new java.io.File(pendingPath + ".rollback").exists()) return false;
        if (new java.io.File(pendingPath).exists()) {
            var pending = readInfoPendingJson(pendingPath);
            if (!pending || pending.version !== 1 || !Object.prototype.hasOwnProperty.call(pending, "pending")) throw new Error("할로윈 복구 기록 오류");
            if (pending.pending !== null) return false;
        }
        var statePath = ctx.rootPath + config.stateName;
        ctx.halloweenState = new java.io.File(statePath).exists() ? requireHalloweenState(loadJsonFile(statePath)) : null;
        return true;
    }
    ctx.halloweenBalance = 0;
    var member = data.member && data.member[user], id = member && member.serverRaidAccount && member.serverRaidAccount.id;
    if (ctx.halloweenState && ctx.halloweenState.active && id) {
        var path = ctx.rootPath + getHalloweenAccountName(id);
        if (new java.io.File(path).exists()) {
            var account = requireHalloweenAccount(loadJsonFile(path), id);
            ctx.halloweenBalance = getHalloweenBalance(ctx.halloweenState, account);
        }
    }
    return true;
}

// 펫스킬 슬롯 개수 계산 함수
function getPetSkillSlotCount(data, petSkillData, user) {
	var info = getUserIntimacyInfo(data, user);
	var base = Math.max(0, Math.min(PET_SKILL_MAX_EQUIP_SLOT, Math.floor((info && info.level ? info.level : 0) / GLOBAL_CONFIG.petSkill.slots.intimacyLevelsPerSlot))); // 친밀도 100레벨당 1칸, 기본 최대 30칸
	var member = data && data.member ? data.member[user] : null;
	var extra = Math.max(0, parseInt(member && member.petSkillExtraSlots, 10) || 0); // 누적 사용한 확장권 수
	var intro = hasPetSkill(petSkillData, user, "펫스킬 학개론") ? GLOBAL_CONFIG.petSkill.slots.introBonus : 0;
	var premiumSlotBonus = isInfoSupportPassActive(data, user, "premium") ? GLOBAL_CONFIG.supportPass.premium.skillSlotBonus : 0;
	return Math.min(GLOBAL_CONFIG.petSkill.slots.maxCount, base + intro + premiumSlotBonus + extra);
}
// 숫자 3자리마다 쉼표 추가 함수
function numberWithCommas(x) {
	return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
// 주간 목표를 조회 시 진행도로, 수령 시 남은 횟수로 표시한다.
function buildWeeklyQuestSummary(status, remaining) {
	var daily = remaining ? (status.weeklyMax - status.weeklyUsed) + "회 남음" : "[" + status.weeklyUsed + "/" + status.weeklyMax + "]";
	var explore = remaining ? (status.weeklyExploreMax - status.weeklyExplore) + "회 남음" : "[" + status.weeklyExplore + "/" + status.weeklyExploreMax + "]";
	return "🦋 주간 퀘스트" + (status.weeklyReady ? " · 수령 가능" : "") +
		"\n├ 📜 일퀘 보상 수령 " + daily + "\n└ ⛰️ 펫탐험 " + explore;
}

// 조회와 보상 화면의 주간 조건을 같은 순서로 표시한다.
function buildWeeklyQuestDetails(status) {
	return ["【🦋 주간 퀘스트 】",
		"일퀘 보상 수령📜[" + status.weeklyUsed + "/" + status.weeklyMax + "][" + getC(status.weeklyUsed >= status.weeklyMax) + "]",
		"펫탐험⛰️[" + status.weeklyExplore + "/" + status.weeklyExploreMax + "][" + getC(status.weeklyExplore >= status.weeklyExploreMax) + "] · /탐 숫자",
		"└ 두 조건을 채우면 기본 1,000 EXP · 리본🎀 15개"].join("\n");
}

// 일퀘와 자동 전투의 완료 수만큼 왼쪽부터 채운다.
function buildQuestProgressBar(done, goal) {
	var cells = "";
	for (var i = 0; i < goal; i++) cells += i < done ? "🟩" : "⬜";
	return "[" + done + "/" + goal + "] " + cells;
}

// 펫도전을 포함한 일반 일퀘 네 종만 집계한다.
function getDailyQuestCompletedCount(status) {
	return Number(status.towerUsed >= status.towerGoal) + Number(status.castleUsed >= status.castleGoal) +
		Number(status.miniUsed >= status.miniGoal) + Number(status.challenge.done);
}

// 일반 일퀘 네 종과 이용 중인 패스 세 종의 달성 수 및 실제 지급 상태를 요약한다.
function buildQuestTodaySummary(status, remaining) {
	var done = getDailyQuestCompletedCount(status);
	var lines = ["☀️ 일일 퀘스트"];
	var daily = remaining ? (4 - done) + "개 남음" : buildQuestProgressBar(done, 4);
	if (status.dailyRewardDone) daily = remaining ? "지급 완료" : daily + " · 지급 완료";
	else if (status.isComplete) daily += " · 수령 가능";
	lines.push((status.hasPassDailyQuest ? "├" : "└") + " 일반 일퀘 " + daily);
	if (status.hasPassDailyQuest) {
		var count = Number(status.passHeartGiveUsed >= status.passHeartGiveMax) +
			Number(status.passDollDrawUsed >= status.passDollDrawMax) + Number(status.homeAlertOpenUsed >= status.homeAlertOpenMax);
		var pass = remaining ? (3 - count) + "개 남음" : buildQuestProgressBar(count, 3);
		var paid = (!status.hasBasePassDailyQuest || status.passDailyRewardDone) && (!status.hasPremiumDailyQuest || status.premiumDailyRewardDone);
		if (paid) pass = remaining ? "지급 완료" : pass + " · 지급 완료";
		else if (count === 3) pass += " · 수령 가능";
		lines.push("└ 호패 일퀘 " + pass);
	}
	return lines.join("\n");
}

// 패스 자격별 전용 조건과 보상 내역을 표시한다.
function buildQuestPassDetails(status) {
	var lines = ["【 🐶호이패스 전용 일퀘 조건 】"];
	if (status.hasPassDailyQuest) {
		lines.push("마음 주기💗(/마음 닉네임)[" + status.passHeartGiveUsed + "/" + status.passHeartGiveMax + "][" + getC(status.passHeartGiveUsed >= status.passHeartGiveMax) + "]");
		lines.push("인형뽑기🧸(/인형뽑기)[" + status.passDollDrawUsed + "/" + status.passDollDrawMax + "][" + getC(status.passDollDrawUsed >= status.passDollDrawMax) + "]");
		lines.push("홈알림 열기🔔(/홈알림)[" + status.homeAlertOpenUsed + "/" + status.homeAlertOpenMax + "][" + getC(status.homeAlertOpenUsed >= status.homeAlertOpenMax) + "]");
		if (status.hasBasePassDailyQuest) {
			lines.push("");
			lines.push("《🎁 호이패스 퀘스트 보상》");
			lines.push("1억포인트상자🪙(/포인트상자오픈) " + GLOBAL_CONFIG.daily.passDailyPointBoxReward + "개");
			if (status.passDailyRewardDone) lines.push("[✅ 금일 호이패스 일퀘 보상 지급 완료]");
		}
		if (status.hasPremiumDailyQuest) {
			lines.push("");
			lines.push("《👑 호이패스 프리미엄 추가 보상》");
			lines.push("📊 기본 경험치 +" + GLOBAL_CONFIG.supportPass.premium.questExperienceReward + " EXP");
			lines.push("다이아상자💎(/다이아상자오픈) " + GLOBAL_CONFIG.supportPass.premium.questDiamondBoxCount + "개");
			lines.push(GLOBAL_CONFIG.howolGift.ribbon + " " + GLOBAL_CONFIG.howolGift.premiumRibbon + "개");
			if (status.premiumDailyRewardDone) lines.push("[✅ 금일 프리미엄 일퀘 보상 지급 완료]");
		}
	} else {
		lines.push("마음 주기💗(/마음 닉네임)[호이패스 회원전용]");
		lines.push("인형뽑기🧸(/인형뽑기)[호이패스 회원전용]");
		lines.push("홈알림 열기🔔(/홈알림)[호이패스 회원전용]");
	}
	return lines.join("\n");
}

// 조회한 계정의 진행도와 보상 안내를 한 번만 접어 보낸다.
function buildDailyQuestInfoMessage(data, petData, guildData, sender) {
	var status = getDailyQuestStatus(data, petData, guildData, sender);
	var divider = "━━━━━━━━━━━━━━━━";
	var lines = ["[" + checkRank(data, petData, guildData, sender) + "] 님 📜 퀘스트 진행 현황", "━━━━━━━━━━━━━━",
		buildQuestTodaySummary(status), "", buildWeeklyQuestSummary(status), "━━━━━━━━━━━━━━",
		"🎁 보상 받기 · ㅇ 또는 /일퀘완료", "📖 조건·보상 상세보기" + allsee, divider];
	lines.push("【📜일일 퀘스트 조건 】");
	lines.push("시련탑😈[" + Math.min(status.towerUsed, status.towerGoal) + "/" + status.towerGoal + "][" + getC(status.towerUsed >= status.towerGoal) + "]");
	lines.push("캐대전🏆[" + Math.min(status.castleUsed, status.castleGoal) + "/" + status.castleGoal + "][" + getC(status.castleUsed >= status.castleGoal) + "]");
	lines.push("미대전🐹[" + Math.min(status.miniUsed, status.miniGoal) + "/" + status.miniGoal + "][" + getC(status.miniUsed >= status.miniGoal) + "]");
	lines.push(status.challenge.line);
	lines.push("");
	lines.push("《🎁 일일 퀘스트 보상》");
	lines.push("📊 기본 경험치 +" + GLOBAL_CONFIG.daily.dailyQuestExperienceReward + " EXP");
	lines.push("다이아상자💎(/다이아상자오픈) 1개");
	lines.push("1억포인트상자🪙(/포인트상자오픈) 1개");
	lines.push("펫 강화석⭐ 30개");
	lines.push(GLOBAL_CONFIG.sealedVault.vaultItemName + " 1개");
	lines.push("인형뽑기이용권🧸(/인형뽑기) " + GLOBAL_CONFIG.daily.dailyQuestDollTicketReward + "개");
	lines.push("펫던전 입장권🌋 " + GLOBAL_CONFIG.daily.dailyQuestDungeonTicketReward + "개");
	lines.push(GLOBAL_CONFIG.howolGift.ribbon + " " + GLOBAL_CONFIG.howolGift.dailyRibbon + "개");
	if (status.dailyRewardDone) lines.push("✅ 오늘의 일일 보상 지급 완료");
	lines.push(divider);
	lines.push(buildWeeklyQuestDetails(status), "");
	lines.push("《🎁 주간 퀘스트 보상》");
	lines.push("📊 기본 경험치 +" + numberWithCommas(GLOBAL_CONFIG.daily.weeklyQuestExperienceReward) + " EXP");
	lines.push(GLOBAL_CONFIG.petSkill.bookItemName + " 1개");
	lines.push("다이아상자💎(/다이아상자오픈) 2개");
	lines.push("땅문서📜 1개");
	lines.push("🎟️ 미니펫·가구 뽑기권 각 " + GLOBAL_CONFIG.daily.weeklyDrawTickets + "개");
	lines.push(GLOBAL_CONFIG.howolGift.ribbon + " " + GLOBAL_CONFIG.howolGift.weeklyRibbon + "개");
	lines.push(divider, buildQuestPassDetails(status), divider);
	lines.push("📝 자동일퀘권이 있다면 /자동일퀘\n시탑·캐대전·미대전 각 5판 추가 보상\n👾 펫도전은 길드 가입 후 /펫도전으로 진행해요.\n⛰️ 펫탐험은 주간 퀘스트에만 반영돼요.");
	lines.push("");
	lines.push(status.dailyRewardDone ? "일반 일퀘 4종과 패스 전용 3종은 각각 완료한 뒤 받아요.\n주간 보상은 일반 일퀘 보상 7회와 펫탐험 100회를 모두 채우면 받아요." : "일일·주간·패스 보상은 각각 받을 수 있어요.");
	lines.push("└ /정리 또는 ㅇㅇㅇ로도 받을 수 있어요.");
	return lines.join("\n");
}

// 해당 /리셋 회차의 공격 기록과 일퀘 전용 정정값으로 완료 여부를 판단한다.
function getQuestChallengeProgress(data, guildData, sender) {
	var game = data.petChallenge, member = data.member[sender];
	var id = member && member.serverRaidAccount && member.serverRaidAccount.id;
	var guildId = getMyGuildId(data, sender);
	var guild = guildId && guildData && guildData.guilds && guildData.guilds[guildId];
	var reset = data.rewardPayoutReset; // /리셋이 확정한 회차를 그대로 사용
	var day = reset && reset.at > 0 ? Math.floor((reset.at + 32400000) / 86400000) : game && game.day;
	var player = game && game.players && id && game.players["$" + id];
	var result = player && player.lastResult; // 첫 공격은 두 번째 도전 중에도 유지된다.
	var recorded = !!(game && game.day === day && result && result.day === day && typeof result.attack === "number" && isFinite(result.attack) && result.attack >= 0 &&
		/^(success|wrong|timeout)$/.test(result.status));
	var done = recorded;
	var joined = !!(guild && guild.members && guild.members[sender]);
	if (member && member.dailyChallengeOverride !== undefined) done = member.dailyChallengeOverride === 1;
	return { done: done, recorded: recorded, day: day, joined: joined, line: done ? "펫도전👾[1/1][✅]" : joined ? "펫도전👾[0/1][❌] · /펫도전" :
		"펫도전👾[0/1][❌]\n└ 길드 가입 후 /펫도전 · /펫챌린지가이드 6" };
}

// 전환 전 남은 주간 보상과 당일 탐험을 조회 시 저장 없이 계산한다.
function getWeeklyQuestProgress(member) {
	var daily = GLOBAL_CONFIG.daily;
	var used = Math.max(0, Math.min(parseInt(member.weeklyQuestCnt, 10) || 0, daily.weeklyQuestMax));
	var legacy = member.weeklyExploreCnt === undefined;
	var explore = parseInt(legacy ? member.exploreCnt : member.weeklyExploreCnt, 10) || 0;
	explore = Math.max(0, Math.min(explore, daily.weeklyExploreMax));
	return {
	    weeklyUsed: used, weeklyMax: daily.weeklyQuestMax,
	    weeklyExplore: explore, weeklyExploreMax: daily.weeklyExploreMax,
	    weeklyReady: used >= daily.weeklyQuestMax && (legacy || member.weeklyLegacyReady === true || explore >= daily.weeklyExploreMax)
	};
}

// 일반 4종과 패스 전용 3종의 진행 상태를 구분한다.
function getDailyQuestStatus(data, petData, guildData, sender) {
	var member = data.member[sender]; // 일퀘 상태를 확인할 회원 데이터
	var challenge = getQuestChallengeProgress(data, guildData, sender);
	var towerUsed = data.member[sender] && data.member[sender].towerCnt ? data.member[sender].towerCnt : 0;
	var towerMax = GLOBAL_CONFIG.daily.trialTowerMax;

	var battleObj = data.member[sender] && data.member[sender].battle ? data.member[sender].battle : null;
	var castleUsed = battleObj ? battleObj.count || 0 : 0;
	var castleMax = GLOBAL_CONFIG.daily.castleBattleMax;

	var miniBattle = petData[sender] && petData[sender].miniPetBattle ? petData[sender].miniPetBattle : { win: 0, lose: 0, count: 0 };
	var miniUsed = miniBattle.count || 0;
	var miniMax = GLOBAL_CONFIG.daily.miniPetBattleMax;

	var weekly = getWeeklyQuestProgress(member);
	var dailyRewardDone = member.dailyQuestPaid === true || (member.dailyQuestCnt || 0) >= 1;
	var hasBasePassDailyQuest = hasInfoBasePass(data, sender); // 호이·초보패스 포인트상자 일퀘 적용 여부
	var hasPremiumDailyQuest = isInfoSupportPassActive(data, sender, "premium"); // 프리미엄 다이아상자 일퀘 적용 여부
	var hasPassDailyQuest = hasBasePassDailyQuest || hasPremiumDailyQuest;
	var passHeartGiveUsed = Math.min(GLOBAL_CONFIG.daily.passHeartGiveMax, Math.max(0, parseInt(member.passHeartGiveCnt, 10) || 0));
	var passDollDrawUsed = Math.min(GLOBAL_CONFIG.daily.passDollDrawMax, Math.max(0, parseInt(member.passDollDrawCnt, 10) || 0));
	var homeAlertOpenUsed = Math.min(GLOBAL_CONFIG.daily.passHomeAlertOpenMax, Math.max(0, parseInt(member.homeAlertOpenCnt, 10) || 0));
	var passQuestConditionsComplete =
		passHeartGiveUsed >= GLOBAL_CONFIG.daily.passHeartGiveMax &&
		passDollDrawUsed >= GLOBAL_CONFIG.daily.passDollDrawMax &&
		homeAlertOpenUsed >= GLOBAL_CONFIG.daily.passHomeAlertOpenMax; // 패스 전용 3종 완료 여부
	var passDailyComplete = hasBasePassDailyQuest && passQuestConditionsComplete;
	var premiumDailyComplete = hasPremiumDailyQuest && passQuestConditionsComplete;
	var passDailyRewardDone = (parseInt(member.passDailyQuestCnt, 10) || 0) >= 1;
	var premiumDailyRewardDone = (parseInt(member.premiumDailyQuestCnt, 10) || 0) >= 1;

	return {
		towerUsed: towerUsed,
		towerMax: towerMax,
		towerGoal: GLOBAL_CONFIG.daily.questTargets.tower,
		castleUsed: castleUsed,
		castleMax: castleMax,
		castleGoal: GLOBAL_CONFIG.daily.questTargets.castle,
		miniUsed: miniUsed,
		miniMax: miniMax,
		miniGoal: GLOBAL_CONFIG.daily.questTargets.mini,
		weeklyUsed: weekly.weeklyUsed,
		weeklyMax: weekly.weeklyMax,
		weeklyExplore: weekly.weeklyExplore,
		weeklyExploreMax: weekly.weeklyExploreMax,
		weeklyReady: weekly.weeklyReady,
		dailyRewardDone: dailyRewardDone,
		hasPassDailyQuest: hasPassDailyQuest,
		hasBasePassDailyQuest: hasBasePassDailyQuest,
		hasPremiumDailyQuest: hasPremiumDailyQuest,
		passHeartGiveUsed: passHeartGiveUsed,
		passHeartGiveMax: GLOBAL_CONFIG.daily.passHeartGiveMax,
		passDollDrawUsed: passDollDrawUsed,
		passDollDrawMax: GLOBAL_CONFIG.daily.passDollDrawMax,
		homeAlertOpenUsed: homeAlertOpenUsed,
		homeAlertOpenMax: GLOBAL_CONFIG.daily.passHomeAlertOpenMax,
		passDailyComplete: passDailyComplete,
		passDailyRewardDone: passDailyRewardDone,
		premiumDailyComplete: premiumDailyComplete,
		premiumDailyRewardDone: premiumDailyRewardDone,
		challenge: challenge,
		isComplete: towerUsed >= GLOBAL_CONFIG.daily.questTargets.tower && castleUsed >= GLOBAL_CONFIG.daily.questTargets.castle && miniUsed >= GLOBAL_CONFIG.daily.questTargets.mini && challenge.done
	};
}

// 현재 날짜 문자열 반환 함수
function getCurrentDate() {
	let now = new Date();
	let year = now.getFullYear();
	let month = now.getMonth() + 1;
	let day = now.getDate();
	// 월과 일이 한 자리 숫자인 경우 앞에 0을 붙여 두 자리로 만듭니다.
	month = month < 10 ? "0" + month : month;
	day = day < 10 ? "0" + day : day;
	return year + "" + month + "" + day;
}
function checkFee(data, user) {
	var tierName = data.member[user].rank.tier || "새싹";
	var tierData = ticketTierData[tierName] || ticketTierData["새싹"];

	var LowFeeR = tierData.low || 0.95;
	var HighFeeR = tierData.high || 0.7;
	var emoji = tierData.emoji || "";

	var FeeInfo = "(" + emoji + "수수료: " + ((1 - LowFeeR) * 100).toFixed(0) + "% / 고액수수료: " + ((1 - HighFeeR) * 100).toFixed(0) + "%)";

	return {
		FeeInfo: FeeInfo,
		LowFeeR: LowFeeR,
		HighFeeR: HighFeeR
	};
}

function pointRanking(data) {
	let sorted = Object.keys(data).sort((a, b) => data[b].point - data[a].point);
	let rankingMsg = "";
	for (let i = 0; i < sorted.length; i++) {
		let username = sorted[i];
		let Rsender = getMemberRankEmojiForDisplay(data[username]) + username;
		let rankEmoji = getRankEmoji(i + 1);
		rankingMsg += rankEmoji + "[" + Rsender + "]" + " 🅟" + numberWithCommas(data[username].point) + "\n";
	}
	return rankingMsg;
}
// 순위에 따른 이모지 반환 함수
function getRankEmoji(rank) {
	switch (rank) {
		case 1:
			return "🥇. ";
		case 2:
			return "🥈. ";
		case 3:
			return "🥉. ";
		default:
			return addsingle(rank) + ". ";
	}
}
// 숫자가 1자리 수면 앞에 띄어쓰기를 추가하는 함수
function addsingle(number) {
	return number < 10 ? "  " + number : " " + number;
}

// 회원의 저장 티어에 해당하는 최신 이모지를 반환하는 함수
// 티어순위와 최고 티어 보유자 정렬에 쓰는 티켓 점수를 계산합니다.
function getTierRankingPoints(member) {
	var bag = member.bag || {};
	return (bag["티어 승급티켓🎟"] || 0) + (bag["고급 티어 승급티켓🎫"] || 0) * 300;
}

// 티어순위의 티켓 점수 내림차순과 기존 동점 순서를 사용합니다.
function sortTierRankingUsers(userPoints) {
	return Object.keys(userPoints).sort(function (a, b) {
		return userPoints[b] - userPoints[a];
	});
}

// 기존 티어 마스터의 이름과 이모지를 함께 표시합니다.
function formatTierStatusName(tier) {
	return ticketTierData[tier].emoji + tier;
}

// 티어 현황의 요약 및 전체 보유 명단을 만듭니다.
function buildTierStatusMessage(data, guildData, sender) {
	var members = data.member;
	var tierNames = Object.keys(ticketTierData);
	var tierUsers = Object.create(null);
	var userPoints = {};
	var count = 0;
	for (var user in members) {
		var member = members[user];
		if (!member) return user + " 정보 내 데이터가 없습니다.";
		if (!member.rank || !Object.prototype.hasOwnProperty.call(ticketTierData, member.rank.tier)) {
			return user + "님의 정보에 티어데이터가 없습니다.";
		}
		var tier = member.rank.tier;
		if (!tierUsers[tier]) tierUsers[tier] = [];
		tierUsers[tier].push(user);
		userPoints[user] = getTierRankingPoints(member);
		count++;
	}

	if (!members[sender]) return sender + " 정보 내 데이터가 없습니다.";
	var myTier = members[sender].rank.tier;
	var myIndex = tierNames.indexOf(myTier); // 내 티어의 0부터 시작하는 순서
	var topIndex = tierNames.length - 1;
	while (!tierUsers[tierNames[topIndex]]) topIndex--;
	var topTier = tierNames[topIndex];
	var topUsers = sortTierRankingUsers(userPoints).filter(function (user) {
		return members[user].rank.tier === topTier;
	});
	var total = tierNames.length;
	var summary = [
		"[" + checkRank(data, null, guildData, sender) + "] 님",
		"🏅 호이월드 티어 현황",
		"━━━━━━━━━━━━",
		"👥 명단 등록 " + numberWithCommas(count) + "명 · 전체 " + total + "단계",
		"",
		"📍 내 티어 · " + formatTierStatusName(myTier) + " (" + (myIndex + 1) + "/" + total + ")",
		"⬆️ 내 위로 " + (total - myIndex - 1) + "단계",
		myIndex + 1 === total ? "🌟 최상위 티어 달성" : "🎯 다음 티어 · " + formatTierStatusName(tierNames[myIndex + 1]),
		"━━━━━━━━━━━━",
		"🏆 현재 최고 보유자 · " + formatTierStatusName(topTier),
		"└ " + (topIndex + 1) + "/" + total + "단계 · " + topUsers[0],
		"━━━━━━━━━━━━",
		"🔎 내 승급 준비 /티어",
		"📘 티어 안내 /티어가이드",
		"",
		"📋 전체 " + total + "단계 · 티어별 명단"
	];
	var details = ["📚 전체 티어 · 높은 단계부터", "📍 내 티어 · 🏆 현재 최고 보유 티어", ""];
	for (var index = total - 1; index >= 0; index--) {
		var name = tierNames[index];
		var users = index === topIndex ? topUsers : (tierUsers[name] || []);
		var marker = (index === myIndex ? "📍 " : "") + (index === topIndex ? "🏆 " : "");
		details.push(marker + (index + 1) + "단계 · " + formatTierStatusName(name) + " · " + users.length + "명");
		if (index > topIndex) details.push("↗ 현재 최고 보유 티어보다 " + (index - topIndex) + "단계 위");
		if (users.length) details.push(users.join(", "));
		details.push("────────────");
		if (index > 0) details.push("");
	}
	return summary.join("\n") + allsee + "\n" + details.join("\n");
}

// 선택한 티어 가이드 챕터와 승인된 접기 위치를 적용합니다.
function buildTierGuideMessage(message, nickname) {
	var match = /^\/티어가이드\s+([1-4])$/.exec(message);
	var index = message === "/티어가이드" ? 0 : (match ? Number(match[1]) : -1);
	if (index < 0) return "🏅 티어 가이드\n1~4 중 원하는 번호를 입력해주세요.\n예: /티어가이드 1\n📚 전체 목차 /티어가이드";
	var text = "[" + nickname + "] 님\n" + TIER_GUIDE_CHAPTERS[index];
	if (index === 3) return text + allsee + "\n" + TIER_GUIDE_BENEFITS;
	if (index !== 4) return text;
	var names = Object.keys(ticketTierData);
	var lines = ["📚 전체 티어 · 낮은 단계부터"];
	for (var i = 0; i < names.length; i++) lines.push((i + 1) + ". " + formatTierStatusName(names[i]));
	return text + allsee + "\n" + lines.join("\n");
}

function getTierEmojiForMember(member) {
	if (!member || !member.rank) return "";
	var tierName = member.rank.tier === "벚꽃" ? "벛꽃" : member.rank.tier;
	var tier = ticketTierData[tierName];
	return tier && tier.emoji ? tier.emoji : (member.rank.emoji || "");
}

// 저장 티어를 기준으로 닉네임에 표시할 이모지를 반환하는 함수
function getCheckRankTierEmoji(data, user) {
	return getTierEmojiForMember(data && data.member ? data.member[user] : null);
}

// 순위 이모지 감추기 상태에서는 티어 이모지로 전환하는 함수
function getVisibleRankEmoji(data, user, emoji) {
	var member = data && data.member ? data.member[user] : null;
	return member && member.displaySettings && member.displaySettings.hideRankEmoji === true ? getTierEmojiForMember(member) : emoji;
}

// 회원의 직접 저장된 티어 이모지를 표시 설정에 맞춰 반환하는 함수
function getMemberRankEmojiForDisplay(member) {
	if (!member || !member.rank) return "";
	return member.displaySettings && member.displaySettings.hideRankEmoji === true ? getTierEmojiForMember(member) : (member.rank.emoji || "");
}

// 월드·서버 종합순위에서 함께 사용하는 점수·동률 순서의 순위표를 생성하는 함수
function buildNicknameWorldRanks(data, petData, homeData, petSkillData, guildData) {
    var rows = [];
    for (var name in data.member) {
        if (!Object.prototype.hasOwnProperty.call(data.member, name)) continue;
        var castleRaidCommon = {}; // 회원별 한 쌍 안에서만 공유하며 순위의 원본 합산값은 그대로 유지
        var score = petData[name] ? (calculateCastleExp(name, data, petData, homeData, petSkillData, false, guildData, castleRaidCommon) || 0) +
            (calculateRaidExp(name, data, petData, homeData, petSkillData, false, guildData, castleRaidCommon) || 0) + calculatePetUpgradeCharm(name, data, petData) : 0;
        rows.push({ key: name, totalExp: score });
    }
    rows.sort(function (a, b) { return b.totalExp - a.totalExp; });
    return rows;
}

function checkRank(data, petData, guildData, user) {
	let userwithrank = user;

	if (data.member[user]) {
		var isCastleGuildMember = false;

		if (data.HoiCastle && data.HoiCastle.lord) {
			var lordGuildInfo = getMyGuildInfo(data, guildData, data.HoiCastle.lord);
			var userGuildInfo = getMyGuildInfo(data, guildData, user);

			if (lordGuildInfo && !lordGuildInfo.error && lordGuildInfo.guild && userGuildInfo && !userGuildInfo.error && userGuildInfo.guild) {
				if (lordGuildInfo.guild.name === userGuildInfo.guild.name) {
					isCastleGuildMember = true;
				}
			}
		}

		var rankPrefix = ""; // 닉네임 앞 순위·칭호 이모지
		if (isCastleGuildMember) {
			// 성주 또는 성주와 같은 길드원
			rankPrefix = "🏰";
		} else if (user == data.star) {
			//좋아요
			rankPrefix = "💞";
		} else if (user == data.miniPetTop) {
			//미니펫
			rankPrefix = "✨";
		} else if (user == data.toplv) {
			//최고 레벨
			rankPrefix = "🌟";
		} else if (user == data.mc) {
			//mc
			rankPrefix = "💬";
		} else if (user == data.intimacyTop) {
			//친밀도
			rankPrefix = "🍼";
		} else {
			rankPrefix = getCheckRankTierEmoji(data, user);
		}
		userwithrank = getVisibleRankEmoji(data, user, rankPrefix) + userwithrank;

		// 길드 계급 이모지 추가
		var myGuildInfo = getMyGuildInfo(data, guildData, user);
		if (myGuildInfo && !myGuildInfo.error && myGuildInfo.guild) {
			var g = myGuildInfo.guild;
			var guildRank = g.rank;

			if (typeof guildRank === "number" && guildRank >= 1 && guildRank <= 20) {
				var guildEmoji = getGuildMasterRankEmoji(guildRank);
				if (guildEmoji) {
					userwithrank += "_" + guildEmoji;
				}
			}
		}

		var musouChampion = data.petMusou && data.petMusou.currentChampion ? data.petMusou.currentChampion : null;
		if (musouChampion && musouChampion.user === user && musouChampion.expiresAt > new Date().getTime()) {
			userwithrank = "[무쌍⚔️]" + userwithrank;
		}

		return rememberHalloweenRank(userwithrank);
	} else {
		return rememberHalloweenRank(userwithrank);
	}
}
/**
 * 가방의 아이템 목록을 정렬하고 출력 형식으로 변환하는 함수
 * @param {Object} bagItems - 가방에 있는 아이템 객체
 * @returns {Object} - 정렬된 아이템 목록과 출력 문자열
 */
// 전제: normalizeItemName(itemName) 함수가 이미 존재해야 함.
//  - 펫 친밀도🐾(숫자/1000)+숫자💕  => "펫 친밀도🐾" 로 정규화
// 설정에 있는 특수 아이템과 구형 인형상자 이름의 표시 순서만 스크립트별로 한 번 구성한다.
function getBagSpecialOrder() {
    if (getBagSpecialOrder.cached) return getBagSpecialOrder.cached;
    var specialItems = [
	           GLOBAL_CONFIG.sealedVault.vaultItemName,
	           GLOBAL_CONFIG.sealedVault.keyItemName,
	           "자동탐험권🌄",
	           "자동일퀘권📝",
	           GLOBAL_CONFIG.freeMarket.memberTicketItemName,
	           GLOBAL_CONFIG.howolGift.ribbon,
	           "확성기📢(/알림 내용 30자)",
	           "티어 승급티켓🎟",
	           "고급 티어 승급티켓🎫",
	           "인형뽑기이용권🧸(/인형뽑기)",
	           "인형뽑기확률UP🧸(50%)",
	           "인형뽑기확률UP🧸(40%)",
	           "인형뽑기확률UP🧸(30%)",
	           "인형뽑기확률UP🧸(20%)",
	           "인형뽑기확률UP🧸(10%)",
	           GLOBAL_CONFIG.doll.boxes.itemNames[0],
	           GLOBAL_CONFIG.doll.boxes.itemNames[1],
	           GLOBAL_CONFIG.doll.boxes.itemNames[2],
	           GLOBAL_CONFIG.doll.boxes.itemNames[3],
	           GLOBAL_CONFIG.doll.boxes.itemNames[4],
	           GLOBAL_CONFIG.doll.boxes.itemNames[5],
	           GLOBAL_CONFIG.doll.boxes.itemNames[6],
	           GLOBAL_CONFIG.doll.boxes.itemNames[7],
	           GLOBAL_CONFIG.doll.boxes.itemNames[8],
	           GLOBAL_CONFIG.doll.boxes.itemNames[9],
	           "몬스터슬롯대전권🎰(/슬롯)",
	           "득템상자💎(/득템오픈)",
	           GLOBAL_CONFIG.items.pendantOpenTicketName,
	           GLOBAL_CONFIG.items.pendantEnhanceStoneName,
	           GLOBAL_CONFIG.items.pendantRestoreStoneName,
	           GLOBAL_CONFIG.items.pendantUnbindItemName,
	           "모험가 보석뽑기🪎(/보석오픈 숫자)",
	           "보석뽑기 조각🧩",
	           "모험가 보석슬롯추가🔓(/보석슬롯오픈 숫자)",
	           "다이아상자💎(/다이아상자오픈)",
	           "1억포인트상자🪙(/포인트상자오픈)",
	           "럭키박스🍀(/럭키오픈)",
	           "호월신의 가호✨(/호여 숫자)",
	           "모험가 스탯포인트🆙(/스탯포인트 횟수)",
	           "모험가 경험치 성장물약🧪(소)(/성장오픈소 숫자)",
	           "모험가 경험치 성장물약🧪(중)(/성장오픈중 숫자)",
	           "모험가 경험치 성장물약🧪(대)(/성장오픈대 숫자)",
	           "레이드매력👾(/레이드매력오픈 숫자)",
	           "캐슬매력⚔️(/캐슬매력오픈 숫자)",
	           "서버레이드공격권👾",
	           "펫 강화석⭐",
	           "펫강화확률UP🌟(3%)",
	           "펫강화확률UP🌟(5%)",
	           "펫강화확률UP🌟(10%)",
	           "펫강화확률UP🌟(15%)",
	           "펫강화확률UP🌟(20%)",
	           "펫강화확률UP🌟(25%)",
	           "펫강화확률UP🌟(30%)",
	           "펫강화확률UP🌟(35%)",
	           "펫강화확률UP🌟(40%)",
	           "펫강화확률UP🌟(45%)",
	           "펫강화확률UP🌟(50%)",
	           "펫강화확률UP🌟(55%)",
	           "펫강화확률UP🌟(60%)",
	           "펫강화확률UP🌟(65%)",
	           "펫강화확률UP🌟(70%)",
	           "펫강화확률UP🌟(75%)",
	           "펫강화확률UP🌟(80%)",
	           "펫강화확률UP🌟(85%)",
	           "펫강화확률UP🌟(90%)",
	           "펫강화확률UP🌟(95%)",
	           "펫강화확률UP🌟(100%)",

	           "미니펫 강화석💫",
	           "미니펫강화확률UP🐷(3%)",
	           "미니펫강화확률UP🐷(5%)",
	           "미니펫강화확률UP🐷(10%)",
	           "미니펫강화확률UP🐷(15%)",
	           "미니펫강화확률UP🐷(20%)",
	           "미니펫강화확률UP🐷(25%)",
	           "미니펫강화확률UP🐷(30%)",
	           "미니펫강화확률UP🐷(35%)",
	           "미니펫강화확률UP🐷(40%)",
	           "미니펫강화확률UP🐷(45%)",
	           "미니펫강화확률UP🐷(50%)",
	           "미니펫강화확률UP🐷(55%)",
	           "미니펫강화확률UP🐷(60%)",
	           "미니펫강화확률UP🐷(65%)",
	           "미니펫강화확률UP🐷(70%)",
	           "미니펫강화확률UP🐷(75%)",
	           "미니펫강화확률UP🐷(80%)",
	           "미니펫강화확률UP🐷(85%)",
	           "미니펫강화확률UP🐷(90%)",
	           "미니펫강화확률UP🐷(95%)",
	           "미니펫강화확률UP🐷(100%)",

	           "미니펫대전리셋권🐹",
	           "미니펫뽑기🐹(/미니펫오픈)",
	           "미니펫외형변경권😺(/미니펫외형)",
	           "미니펫이름변경권🙀(/미니펫이름)",
	           "미니펫귀속해제권🐰(/귀속해제)",
	           "미니펫전적초기화권0️⃣(/미니펫전적초기화)",
	           "[🐹미니펫]창세등급 확정(/창세오픈)",
	           "[🐹미니펫]창조등급 확정(/창조오픈)",

	           "후원 할인쿠폰🎟️(/할인오픈)",
	           "호이패스 10일🐶(/호패10일오픈)",
	           "호이패스 20일🐶(/호패20일오픈)",
	           "호이패스 30일🐶(/호패30일오픈)",
	           "호이패스 프리미엄 10일👑(/호패프리미엄10일오픈)",
	           "호이패스 프리미엄 20일👑(/호패프리미엄20일오픈)",
	           "호이패스 프리미엄 30일👑(/호패프리미엄30일오픈)",

	           GLOBAL_CONFIG.titleGift.itemName,
	           "펫타이틀권🦊(/펫타이틀이름)",
	           "펫 이름변경권🎫",
	           GLOBAL_CONFIG.petSkill.bookItemName,
	           "펫스킬북 조각📙",
	           "펫스킬 슬롯 확장권📜(/펫스킬슬롯오픈 숫자)",
	           "베란다 대확장📙(/베란다오픈)",
	           "호월토벌대📙 확정(/호월토벌대오픈)",
	           GLOBAL_CONFIG.petSkill.unbindItemName,

	           "잡템☠️",
	           "잡템상자☠",
	           "양념치킨🐔",
	           "치킨상자🐔",
	           "랜덤박스💝",
	           "극락상자👹",
	           "나락상자👹",
	           "선물상자🎁",
	           "주간상자🌼",
	           "호츈쿠키🥠(/호츈오픈 숫자)",
	           "산타의 선물상자🎁(/산타오픈)",
	           "크리스마스 편지💌(/열어본다 숫자)",
	           "호월드라마 재도전권🎬(/드라마재도전 작품번호)",
	           "우표💌",

	           "시탑 부스터🔮",
	           "시탑 공략서📜",
	           "시련의탑리셋권😈",

	           "레이드타격대인장👑(+600👾)",
	           "캐슬대전리셋권🐶",
	           "캐슬코인🥇",
	           "펫먹이🍼",
	           "펫먹이상자📦(/상자오픈)",
	           "펫먹이특식🥡(/특식오픈)",

	           "보물지도🗺️",
	           "펫던전 입장권🌋",
	           "미궁 입장권🕋",
	           "탐험확률UP🗻(50%)",
	           "탐험확률UP🗻(40%)",
	           "탐험확률UP🗻(30%)",
	           "탐험확률UP🗻(20%)",
	           "탐험확률UP🗻(10%)",
	           "강화박스⭐(/강화박스오픈)",
	           "펫먹이던전박스🍼(/펫먹이박스오픈)",
	           "전도르던전박스🗿(/전도르박스오픈)",
	           "양계장던전박스🐓(/양계장박스오픈)",
	           "태초의 보석박스함🪎(/모험박스오픈)",
	           "다이아광산박스💎(/다이아박스오픈)",
	           "길드레이드던전박스👾(/레이드박스오픈)",
	           "이벤트박스✡️(/이벤박스오픈)",

	           "기습공격권🔥(10%)",
	           "기습공격권🔥(40%)",
	           "절대방어권🛡(20%)",
	           "절대방어권🛡(50%)",
	           "길드전쟁공격권🎯",
	           "🌋 대균열 유도권(/대균열)",
	           "🌌 균열 유도권(/균열)",
	           "🌪️ 전쟁불안정 증폭권(/불안정)",
	           "🚑 전쟁불안정 감소권(/안정)",
	           "만능상자🔐(/만능상자오픈 숫자)",
	           "미니펫컬렉션 만능 열쇠🗝️(/미니펫컬렉션만능 번호)",
	           "펫스킬컬렉션 만능 열쇠📚(/펫스킬컬렉션만능 번호)",

	           "캐슬고급유닛🧙🏼‍♂(+50💕)",
	           "캐슬레어유닛⭐(+100💕)",
	           "캐슬유니크유닛👑(+200💕)",
	           "캐슬영웅유닛💠(+300💕)",
	           "캐슬전설유닛🧝🏻‍♀(+500💕)",
	           "캐슬신화유닛🧚🏻‍♀(+1000💕)",
	           "캐슬불멸유닛🐉(+1500💕)",
	           "캐슬불사조유닛🐦‍🔥(+6000💕)",

	           "돌멩이🪨",
	           "전설의 돌맹이🗿",
	           "돌멩이 1만개 상자📦(/돌멩이상자오픈 1만)",
	           "돌멩이 10만개 상자📦(/돌멩이상자오픈 10만)",
	           "땅문서📜",
	           "펫스윗홈인테리어샵🖼️(/샵오픈)",
	           "가구 부띠끄상자🧳(/부띠끄오픈)",
	           "[🏡가구]로열패키지 확정(/로열오픈)",
	           "가구귀속해제권🛋️(/가구해제 숫자)",
	           "홈뱃지뽑기🛡️(/홈뱃지오픈)",
	           "홈뱃지뽑기🛡️[2](/홈뱃지오픈2)",
	           "홈뱃지뽑기🛡️[3](/홈뱃지오픈3)",
	           "홈뱃지 큐브💟",
	           "홈뱃지승계권💟(/홈뱃지승계)",
	           "길드공헌훈장🌟(/길드공헌 숫자)",
	           "길드창고패키지🧳(/길드창고패키지오픈)",
	           "길드영지 부스터🔮(/길드부스터공헌 숫자)",
	           "길드영지자동준비권",
	           "길드가입권🍭(/길드가입 숫자)",
	           "길드탈퇴권👋(/길드탈퇴 길드명)",
	           "길드자원분배🫂(/길드분배)",
	           "길드이름변경권🪧(/길드이름변경 이름)",
	           "길드마크변경권🔖(/길드마크변경 이모지)"
];
    var ordered = [], reserved = Object.create(null); // 수량이 0인 정식 이름도 일반 목록에서는 제외
    for (var i = 0; i < specialItems.length; i++) {
        var sItem = specialItems[i];
        reserved[sItem] = true;
        if (!isRetiredCarrotValue(sItem)) ordered.push(sItem);
        if (sItem.indexOf("/인형상자오픈") !== -1) {
            var legacyDollBoxItem = sItem.replace(/(\/인형상자오픈)(일반|고급|희귀|영웅|전설|신화|초월|창세|창조|엘리트)(?= 숫자\))/, "$1 $2");
            if (legacyDollBoxItem !== sItem) ordered.push(legacyDollBoxItem);
        }
        if (sItem.indexOf("엘리트인형상자✡️") === 0) {
            var oldEliteBox = sItem.replace("✡️", "💠"), oldEliteSpacedBox = oldEliteBox.replace("/인형상자오픈", "/인형상자오픈 ");
            ordered.push(oldEliteBox);
            if (oldEliteSpacedBox !== oldEliteBox) ordered.push(oldEliteSpacedBox);
        }
    }
    var order = { ordered: ordered, reserved: reserved };
    getBagSpecialOrder.cached = order;
    return order;
}

// 친밀도·특수·한글·영문 순서로 가방 번호와 표시 내용을 만든다.
function generateBagOutput(bagItems) {
	var bagOutput = "";
	var sortedItemList = [];

	var bagKeys = bagItems ? Object.keys(bagItems) : [];
	if (bagKeys.length > 0) {
		bagOutput = "(알림📢)후원은 봇 개발에 많은 도움이됩니다.\n";

		var order = getBagSpecialOrder(), specialItemsSorted = [], aliases = Object.create(null);
		var koreanItems = [], englishItems = [], koreanRegex = /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/;
		var intimacyItemKey = null, index = 0;
		for (var i = 0; i < order.ordered.length; i++) {
			var sItem = order.ordered[i];
			if (!bagItems[sItem]) continue;
			specialItemsSorted.push(sItem);
			if (!order.reserved[sItem]) aliases[sItem] = true;
		}
		for (var j = 0; j < bagKeys.length; j++) {
			var key = bagKeys[j];
			if (intimacyItemKey === null && normalizeItemName(key) === "펫 친밀도🐾") {
				intimacyItemKey = key;
				continue;
			}
			if (order.reserved[key] || aliases[key] || isRetiredCarrotValue(key)) continue;
			if (koreanRegex.test(key)) koreanItems.push(key);
			else englishItems.push(key);
		}
		if (intimacyItemKey) {
			bagOutput += "   " + ++index + ". " + intimacyItemKey + " x " + bagItems[intimacyItemKey] + "\n";
			sortedItemList.push(intimacyItemKey);
		}
		koreanItems.sort();
		englishItems.sort();

		//  출력: 특수 → 한글 → 영어
		for (var a = 0; a < specialItemsSorted.length; a++) {
			var it1 = specialItemsSorted[a];
			var displayName = it1 === "길드탈퇴권👋(/길드탈퇴 길드명)" ? "길드탈퇴권👋(/길드탈퇴)" : it1;
			bagOutput += "   " + ++index + ". " + displayName + " x " + bagItems[it1] + "\n";
			sortedItemList.push(it1);
		}

		for (var b = 0; b < koreanItems.length; b++) {
			var it2 = koreanItems[b];
			bagOutput += "   " + ++index + ". " + it2 + " x " + bagItems[it2] + "\n";
			sortedItemList.push(it2);
		}

		for (var c = 0; c < englishItems.length; c++) {
			var it3 = englishItems[c];
			bagOutput += "   " + ++index + ". " + it3 + " x " + bagItems[it3] + "\n";
			sortedItemList.push(it3);
		}

		// 기존 상자 재고의 저장 키와 가방 번호는 보존하고 사용법 표기만 붙여서 출력한다.
		bagOutput = bagOutput.trim().replace(/(\/인형상자오픈)\s+(일반|고급|희귀|영웅|전설|신화|초월|창세|창조|엘리트)(?= 숫자\))/g, "$1$2").replace(/엘리트인형상자💠/g, "엘리트인형상자✡️");
	}

	return {
		bagOutput: bagOutput,
		sortedItemList: sortedItemList
	};
}

/** info.js동일
* 장비공격 아이템 계산 함수
노말 0 💕
레어 100 💕
유니크 250 💕
전설 500 💕
유물 800 💕
신화 1200 💕
고대 1600 💕(레이드+2000) 
불멸 2000 💕(레이드+4500) 
집행관 3500💕(레이드+12000) 
* @param {String} member - 회원
* @return {String} exp - 장비 아이템 매력 합산치
*/
function calculateGearI2tem(memberName, data, petData) {
	if (!data.member[memberName] || !petData[memberName] || !petData[memberName].petgear) {
		return { battleExp: 0, msg: "" };
	}
	let pet = petData[memberName]; // 펫
	let gearRank = pet.petgear.gearRank; // 등급

	var battleExp = 0; // 펫대전 매력치
	var raidExp = 0; // 레이드 매력치
	let msg = ""; // 반환할 메시지

	//레이드공격대인장
	for (let key in raidSpecialItem.dept2) {
		let item = raidSpecialItem.dept2[key];
		if (data.member[memberName].bag[item.name]) {
			let count = data.member[memberName].bag[item.name];
			raidExp += count * item.exp;
		}
	}

	// 펫장비
	if (gearRank === "불멸" || gearRank === "집행관") {
		msg = "[" + (gearRank === "불멸" ? "🪬" : gearRank === "집행관" ? "👑" : "") + "]";
		if (gearRank === "불멸") {
			battleExp += 2000;
			raidExp += 5500;
		} else if (gearRank === "집행관") {
			battleExp += 3500; // '집행관' 랭크의 추가 힘
			raidExp += 20000;
		}
		if (pet.petgear.gearUp) {
			raidExp += parseInt(pet.petgear.gearUp) * 50;
			msg += "(" + pet.petgear.gearUp + ")";
		}
	} else if (gearRank == "고대") {
		// todo msg추가
		msg = "[⚜️]";
		battleExp += 1600;
		raidExp += 4000;
	} else if (gearRank == "신화") {
		msg = "[🔆]";
		battleExp += 1200;
		raidExp += 3000;
	} else if (gearRank == "유물") {
		msg = "[🔮]";
		battleExp += 800;
		raidExp += 2000;
	} else if (gearRank == "전설") {
		msg = "[🌟]";
		battleExp += 500;
		raidExp += 1000;
	} else if (gearRank == "유니크") {
		msg = "[❤️‍🔥]";
		battleExp += 250;
		raidExp += 500;
	} else if (gearRank == "레어") {
		msg = "[✨️]";
		battleExp += 100;
		raidExp += 300;
	} else if (gearRank == "이벤트") {
		msg = "[🌳]";
		battleExp += 5000;
		raidExp += 50000;
	}

	return { battleExp: battleExp, msg: msg, raidExp: raidExp };
}

/** info.js와동일
 * 캐슬공격 아이템 계산 함수
 * @param {String} member - 회원
 * @return {String} exp - 캐슬공격 아이템 매력 합산치
 */
function calculateCastleItem(memberName, data) {
	let returnExp = 0; // 반환할 매력
	let userInfo = data.member[memberName];
	if (!userInfo) {
		return returnExp;
	}
	let bag = data.member[memberName].bag || {};

	for (let item in castleItem) {
		let itemName = castleItem[item].name;
		let itemExp = castleItem[item].exp;

		if (bag[itemName]) {
			returnExp += bag[itemName] * itemExp;
		}
	}

	return returnExp;
}

// 이름입력 시 등수 리턴
function getCastleBattleRank(memberName, data) {
	let sortedMembers = sortCastleBattle(data);
	for (let i = 0; i < sortedMembers.length; i++) {
		if (sortedMembers[i].name === memberName) {
			return i + 1; // 인덱스를 등수로 변환 (1부터 시작)
		}
	}
	return null;
}

// 점수 별 등급 이름+이모지 리턴
function getCastleBattleRankEmoji(score, castleBattleData) {
	let ranks = castleBattleData.rank;
	for (let rankKey in ranks) {
		if (score >= ranks[rankKey].scoreRequirement) {
			rankName = ranks[rankKey].name;
		}
	}
	return rankName;
}

// 사용자의 점수와 최근 전투 날짜를 기준으로 정렬
function sortCastleBattle(data) {
	let memberData = data.member;

	let sortedMembers = Object.keys(memberData)
		.filter((memberName) => memberData[memberName].battle.lastBattleDateTime) // score = 0 제외
		.map((memberName) => ({
			name: memberName,
			score: memberData[memberName].battle.score,
			lastBattleDateTime: memberData[memberName].battle.lastBattleDateTime
		}));

	sortedMembers.sort((a, b) => {
		// 점수(score)가 높은 순서로 정렬, 동일한 경우 최근 전투 날짜(lastBattleDateTime)가 더 최근인 순서로 정렬
		if (a.score !== b.score) {
			return b.score - a.score; // 점수가 높은 순서
		} else {
			return new Date(b.lastBattleDateTime) - new Date(a.lastBattleDateTime); // 최근 전투 날짜가 더 최근인 순서
		}
	});

	return sortedMembers;
}
function calculateItemInfo(type, memberName, data, petData) {
	//result 객체

	var returnObject = {
		battleExp: 0,
		raidExp: 0,
		castleExp: 0,
		message: ""
	};

	if (!data || !petData || type === "elemental") {
		return returnObject;
	}

	if (type == "bag") {
		//레이드공격대인장
		for (let key in raidSpecialItem.dept2) {
			let item = raidSpecialItem.dept2[key];
			if (data.member[memberName] && data.member[memberName].bag && data.member[memberName].bag[item.name]) {
				let count = data.member[memberName].bag[item.name];
				returnObject.raidExp += count * item.exp;
			}
		}
		return returnObject;
	}

	// 유저정보
	let petObject = petData[memberName]; // 펫
	let obj = petObject && petObject[type];
	if (!obj) {
		return returnObject;
	}
	let grade = obj.grade; // 등급
	let upgrade = obj.upgrade; // 강화

	//result 객체
	var returnObject = {
		battleExp: 0,
		raidExp: 0,
		castleExp: 0,
		message: ""
	};

	let infoData = itemInfoData[type][grade];

	returnObject.battleExp = infoData.battleExp + upgrade * infoData.battleUpgradeExp;
	returnObject.raidExp = infoData.raidExp + upgrade * infoData.raidUpgradeExp;
	returnObject.castleExp = infoData.castleExp + upgrade * infoData.castleUpgradeExp;

	return returnObject;
}

// 펜던트 등급별 기본 종합매력 반환
function getPendantBaseCharmForInfo(grade) {
	if (grade === "하급") return 500000;
	if (grade === "하급+") return 1000000;
	if (grade === "중급") return 2000000;
	if (grade === "중급+") return 3000000;
	if (grade === "상급") return 4000000;
	if (grade === "상급+") return 5000000;
	if (grade === "최상급") return 6000000;
	if (grade === "최상급+") return 7000000;
	if (grade === "신화") return 8000000;
	if (grade === "초월") return 10000000;
	if (grade === "창세") return 15000000;
	if (grade === "창조") return 20000000;
	return 200000;
}

// 펫정보 장비 줄에 펜던트 상세와 같은 강화·내구도·에메랄드 슬롯을 표시한다.
function formatPendantDisplayForInfo(pendant) {
	var maxDurability = pendant.maxDurability !== undefined ? pendant.maxDurability : 5;
	var durability = pendant.durability !== undefined ? pendant.durability : maxDurability;
	var upgrade = pendant.upgrade !== undefined ? pendant.upgrade : 0;
	var promotion = Number(pendant.promotionLevel);
	var grade = pendant.grade + (isFinite(promotion) && promotion > 0 && Math.floor(promotion) === promotion ? "★" + promotion : "");
	var name = pendant.name || "", icon = pendant.icon || "";
	if (icon && name.substring(name.length - icon.length) !== icon) name += icon;
	var slots = Math.floor(Math.max(0, Math.min(GLOBAL_CONFIG.pendant.maxUpgrade, Number(upgrade) || 0)) / 5);
	return name + "[" + grade + "][⚒️" + durability + "/" + maxDurability + "][💚" +
		(pendant.emeralds || []).length + "/" + slots + "](+" + upgrade + ")";
}

// 펜던트 강화 누적 종합매력 반환
function getPendantUpgradeCharmForInfo(upgrade) {
	var table = [0, 50000, 100000, 150000, 200000, 250000, 300000, 500000, 750000, 1000000, 1500000, 1500000, 1750000, 2000000, 2500000, 3000000, 3500000, 4000000, 4500000, 5000000, 5500000, 6000000, 7000000, 8000000, 9000000, 10000000, 12500000, 15000000, 17500000, 25000000, 30000000, 30000000, 30000000, 30000000, 30000000, 30000000, 30000000, 30000000, 30000000, 30000000, 30000000];
	var total = 0;
	var max = Math.max(0, Math.min(GLOBAL_CONFIG.pendant.maxUpgrade, parseInt(upgrade || 0, 10)));
	for (var i = 1; i <= max; i++) total += table[i] || 0;
	return total;
}

// 펜던트 종합매력을 레이드/캐슬 매력으로 분배
function calculatePendantItemInfoForInfo(pendant) {
	if (!pendant) return { battleExp: 0, raidExp: 0, castleExp: 0 };
	var promotionLevel = Math.max(0, parseInt(pendant.promotionLevel || 0, 10) || 0);
	var charm = getPendantBaseCharmForInfo(pendant.grade) + getPendantUpgradeCharmForInfo(pendant.upgrade) + promotionLevel * GLOBAL_CONFIG.pendant.promotionCharmPerLevel;
	var raid = Math.floor(charm / 2);
	var castle = charm - raid;
	var gems = pendant.emeralds || [];
	for (var i = 0; i < gems.length; i++) {
		castle += gems[i].castle;
		raid += gems[i].raid;
	}
	return { battleExp: 0, raidExp: raid, castleExp: castle };
}

// 정령 보상 수량과 영구 매력을 안전한 음이 아닌 정수로 검증하는 함수
function requireSpiritRetirementCount(value) {
    if (typeof value !== "number" || !isFinite(value) || value < 0 || Math.floor(value) !== value || value > 9007199254740991) throw new Error("정령 보상 수량 또는 매력 값 오류");
    return value;
}

// 오픈한 보상 매력만 가져오고 원본 정령 매력은 합산하지 않는 함수
function getSpiritOpenedCharm(member) {
    if (!member || member.spiritCharm === undefined) return { battleExp: 0, raidExp: 0, castleExp: 0 };
    var charm = member.spiritCharm;
    if (!charm || typeof charm !== "object" || Array.isArray(charm)) throw new Error("정령 보상 매력 형식 오류");
    return { battleExp: 0, raidExp: requireSpiritRetirementCount(charm.raidExp), castleExp: requireSpiritRetirementCount(charm.castleExp) };
}

function calculateItemInfoAll(memberName, data, petData, breakdown) {
	let returnObj = {
		battleExp: 0,
		raidExp: 0,
		castleExp: 0
	};
	let elementalInfo = getSpiritOpenedCharm(data.member[memberName]);
	let ringInfo = petData[memberName] && petData[memberName].ring ? calculateItemInfo("ring", memberName, data, petData) : { battleExp: 0, raidExp: 0, castleExp: 0 };
	let pendantInfo = calculatePendantItemInfoForInfo(petData[memberName] && petData[memberName].pendant ? petData[memberName].pendant : null);
	let bagInfo = calculateItemInfo("bag", memberName, data, petData);
	returnObj.battleExp = elementalInfo.battleExp + ringInfo.battleExp + pendantInfo.battleExp + bagInfo.battleExp;
	returnObj.raidExp = elementalInfo.raidExp + ringInfo.raidExp + pendantInfo.raidExp + bagInfo.raidExp;
	returnObj.castleExp = elementalInfo.castleExp + ringInfo.castleExp + pendantInfo.castleExp + bagInfo.castleExp;
	var gemInfo = getAdventureGemSummary(data, memberName);
	returnObj.castleExp += gemInfo.castle; returnObj.raidExp += gemInfo.raid;
	if (breakdown) {
		var equipped = petData[memberName] && petData[memberName].pendant;
		var emeralds = equipped && equipped.emeralds || [];
		var pendantGem = { castle: 0, raid: 0 };
		for (var i = 0; i < emeralds.length; i++) {
			pendantGem.castle += emeralds[i].castle;
			pendantGem.raid += emeralds[i].raid;
		}
		breakdown.equipment = { pendant: pendantInfo, pendantGem: pendantGem, gem: gemInfo };
	}
	return returnObj;
}




// 개인 순위는 앞선 회원 수로 계산하고 비정상 값·동등 닉네임은 기존 정렬로 판정하는 함수
function getPositiveMemberMetricRank(username, data, metricKey) {
	var users = Object.keys(data.member).filter(function (u) {
		return data.member[u][metricKey] > 0;
	});
	var targetIndex = users.indexOf(username);
	if (targetIndex >= 0) {
		var targetValue = data.member[username][metricKey];
		var rankAhead = 0; // 점수·동점 닉네임 기준으로 본인보다 앞선 회원 수
		var canCount = typeof targetValue === "number" && isFinite(targetValue);
		for (var i = 0; canCount && i < users.length; i++) {
			var user = users[i], value = data.member[user][metricKey];
			if (typeof value !== "number" || !isFinite(value)) {
				canCount = false;
			} else if (value > targetValue) {
				rankAhead++;
			} else if (value === targetValue && user !== username) {
				var nameOrder = user.localeCompare(username, "ko");
				if (nameOrder === 0) canCount = false; // 엔진의 동점 정렬 결과를 보존
				else if (nameOrder < 0) rankAhead++;
			}
		}
		if (canCount) return rankAhead + 1 + "위";
	}

	users.sort(function (a, b) {
		var valueA = data.member[a][metricKey], valueB = data.member[b][metricKey];
		if (valueB !== valueA) return valueB - valueA;
		return a.localeCompare(b, "ko");
	});

	var rank = users.indexOf(username);
	return rank >= 0 ? rank + 1 + "위" : "순위 없음";
}

function formatPetInfo(pet) {
	return pet.name + pet.emoji + "(+" + numberWithCommas(pet.battleExp) + "💞)[" + pet.grade + "]";
}

function getMiniPetGradeStats(petData, gradeTable) {
	let gradeStats = {};
	let totalCount = 0;

	let definedGrades = gradeTable.map((g) => g.grade);

	for (let user in petData) {
		let bag = petData[user].miniPetBag;
		if (!bag || bag.length === 0) continue;

		for (let pet of bag) {
			let grade = pet.grade || "기타";
			if (isMasterMiniPet(pet)) {
				grade = "마스터";
			} else if (isElite(pet)) {
				grade = "엘리트";
			}
			if (grade !== "마스터" && grade !== "엘리트" && !definedGrades.includes(grade)) {
				grade = "기타";
			}
			if (!gradeStats[grade]) gradeStats[grade] = 0;
			gradeStats[grade]++;
			totalCount++;
		}
	}

	let allGrades = Object.keys(gradeStats);

	let sortedGrades = allGrades.sort(function (a, b) {
		if (a === "이벤트") return -1;
		if (b === "이벤트") return 1;

		let creationIndex = definedGrades.indexOf("창조");
		let eliteIndex = creationIndex === -1 ? definedGrades.length : creationIndex + 0.5;
		let masterIndex = creationIndex === -1 ? definedGrades.length + 1 : creationIndex + 1;
		let indexA = a === "마스터" ? masterIndex : a === "엘리트" ? eliteIndex : definedGrades.indexOf(a);
		let indexB = b === "마스터" ? masterIndex : b === "엘리트" ? eliteIndex : definedGrades.indexOf(b);

		if (indexA !== -1 && indexB !== -1) {
			return indexA - indexB;
		} else if (indexA !== -1) {
			return -1;
		} else if (indexB !== -1) {
			return 1;
		} else {
			return a.localeCompare(b, "ko");
		}
	});

	let output = "📊 전체 미니펫 등급별 통계 📊\n\n";
	output += "\n총합: " + numberWithCommas(totalCount) + "마리\n\n" + allsee;

	for (let grade of sortedGrades) {
		let count = gradeStats[grade];
		let percent = ((count / totalCount) * 100).toFixed(1);
		output += "- " + grade + " [" + percent + "%]: " + count + "마리\n";
	}

	return output.trim();
}

function getMiniPetUpgradeDisplay(miniPetObj) {
	if (!miniPetObj) return "";
	var maxLevel = miniPetObj.grade === "마스터" ? MASTER_MINIPET_MAX_LV : MINIPET_MAX_LV;
	if (Number(miniPetObj.upgrade) >= maxLevel) return "MAX";
	return miniPetObj.upgrade ? "+" + miniPetObj.upgrade : "";
}

function isElite(mini) {
	return mini && (mini.grade === "엘리트" || mini.grade === "엘리트급" || mini.grade === "ELITE");
}

// 마스터 등급 판정
function isMasterMiniPet(mini) {
	return mini && mini.grade === "마스터";
}

// 장착 가구 요약값을 정수 기준으로 정규화
function normalizePlacedFurnitureSummary(summary) {
	summary = summary && typeof summary === "object" ? summary : {};
	var gradeCounts = summary.gradeCounts && typeof summary.gradeCounts === "object" ? summary.gradeCounts : {};
	return {
		count: Math.max(0, parseInt(summary.count, 10) || 0),
		totalExp: Number(summary.totalExp) || 0,
		royalLumiereCount: Math.max(0, parseInt(summary.royalLumiereCount, 10) || 0),
		gradeCounts: gradeCounts
	};
}

// 현재 배치된 가구로 얻는 총 매력 반환
function getFurnitureExp(userData) {
	if (userData && userData.placedFurnitureSummary && userData.placedFurnitureSummary.totalExp !== undefined) {
		return Number(userData.placedFurnitureSummary.totalExp) || 0;
	}
	if (!userData || !userData.placedFurniture || userData.placedFurniture.length === 0) {
		return 0;
	}

	var total = 0;
	for (var i = 0; i < userData.placedFurniture.length; i++) {
		var item = userData.placedFurniture[i];
		var expValue = Number(item.exp) || 0;
		total += expValue;
	}

	return total;
}

// 기존 유저는 0부터 시작하고 저장된 별채 성장 값의 형식을 검증하는 함수
function getPetHomeVillageState(userHome) {
    var stored = userHome && userHome.lumiereVillage;
    if (stored === undefined) return { grand: { level: 0, progress: 0 }, royal: { level: 0, progress: 0 }, arcana: { level: 0, progress: 0 }, astra: { level: 0, progress: 0 } };
    if (!stored || typeof stored !== "object" || Array.isArray(stored)) throw new Error("별채 데이터 형식 오류");
    var result = {};
    var keys = ["grand", "royal", "arcana", "astra"];
    for (var i = 0; i < keys.length; i++) {
        var value = (keys[i] === "grand" || keys[i] === "astra") && stored[keys[i]] === undefined ? { level: 0, progress: 0 } : stored[keys[i]];
        if (!value || typeof value.level !== "number" || typeof value.progress !== "number" ||
            !isFinite(value.level) || value.level < 0 || Math.floor(value.level) !== value.level || value.level > 9007199254740991 ||
            !isFinite(value.progress) || value.progress < 0 || Math.floor(value.progress) !== value.progress || value.progress >= GLOBAL_CONFIG.petHomeVillage.materialsPerLevel) throw new Error("별채 성장 값 오류");
        result[keys[i]] = { level: value.level, progress: value.progress };
    }
    return result;
}

// 현재 집 면적에서 각 별채가 성장할 수 있는 레벨을 계산하는 함수
function getPetHomeVillageLevelLimit(userHome) {
    return Math.floor(Math.max(0, Number(userHome && userHome.floor) || 0) / GLOBAL_CONFIG.petHomeVillage.areaPerLevel);
}

// 현재 평수에서 최종 전투 보정 전 한 모드의 기본 추가 매력을 구하는 함수
function getPetHomeFloorCharm(home) {
    var floor = home && home.floor !== undefined ? home.floor : 0;
    if (typeof floor === "string" && /^\d+$/.test(floor)) floor = Number(floor); // 기존 운영 원본의 정수 문자열 평수도 무저장 계산
    if (typeof floor !== "number" || !isFinite(floor) || floor < 0 || Math.floor(floor) !== floor || floor * GLOBAL_CONFIG.petHomeFloor.perMode * 2 > GLOBAL_CONFIG.petHomeFloor.maxSafe) throw new Error("펫홈 평수 확인 필요");
    return floor * GLOBAL_CONFIG.petHomeFloor.perMode;
}

// 평수·가구·하우스 스킬의 별채 버프와 인테리어 추가분을 계산하는 함수
function getPetHomeFurnitureCharm(homeData, petSkillData, user, equippedSkillNames) {
    var home = homeData && homeData[user] ? homeData[user] : {};
    var state = getPetHomeVillageState(home);
    var furniture = getFurnitureExp(home); // 한 모드에 적용되는 가구 기본 매력
    var equipped = equippedSkillNames || getEquippedPetSkillNames(petSkillData, user); // 같은 계산에서 스킬 목록은 한 번만 정규화
    var royal = equipped.indexOf("로열 하우스") !== -1 && getPlacedFurnitureCountByGrade(homeData, user, "로열 루미에르") >= 10 ? GLOBAL_CONFIG.petHomeVillage.royalSkillPerMode : 0;
    var arcana = equipped.indexOf("아르카나 하우스") !== -1 && getOwnedFurnitureCountByGrade(homeData, user, "아르카나 루미에르") >= 5 ? GLOBAL_CONFIG.petHomeVillage.arcanaSkillPerMode : 0;
    var floorCharm = getPetHomeFloorCharm(home); // 기존 집·가구 효과 뒤에 더하는 평수 기본 추가분
    var base = furniture + royal + arcana; // 별채 버프 대상인 한 모드의 기본 합계
    var percent = state.grand.level * GLOBAL_CONFIG.petHomeVillage.grandPercent + state.royal.level * GLOBAL_CONFIG.petHomeVillage.royalPercent + state.arcana.level * GLOBAL_CONFIG.petHomeVillage.arcanaPercent + state.astra.level * GLOBAL_CONFIG.petHomeVillage.astraPercent;
    if (equipped.indexOf(GLOBAL_CONFIG.petHomeVillage.dreamSkillName) !== -1) percent += GLOBAL_CONFIG.petHomeVillage.dreamPercent; // 스킬 10%p를 레벨 버프에 합산
    var bonus = Math.floor(base * percent / 100); // 캐슬·레이드에 각각 한 번 적용할 추가 매력
    var oldHome = Number(home.exp || 0) + furniture;
    var interior = equipped.indexOf("인테리어 장인") !== -1 ? Math.floor(oldHome * 1.1) - oldHome : 0; // 기존 집·가구 10% 효과 유지
    var floorApplied = floorCharm; // 평수는 빌리지·인테리어 배율에서 제외
    return { state: state, furniture: furniture, royal: royal, arcana: arcana, interior: interior, floor: floorCharm, floorApplied: floorApplied, base: base, percent: percent, villageBonus: bonus, bonus: bonus,
        castle: base + bonus + interior + floorCharm, raid: base + bonus + interior + floorCharm, total: (base + bonus + interior + floorCharm) * 2 };
}

function getHomeTotalExp(homeData, username) {
	if (!homeData || !homeData[username]) return 0;

	var userHome = homeData[username];
	var exp = userHome.exp || 0;

	var furnitureExp = getFurnitureExp(userHome) || 0;

	return exp + furnitureExp;
}

function getPlacedFurnitureCountByGrade(homeData, username, furnitureGrade) {
	var target = String(furnitureGrade || "").trim();
	if (!target) return 0;
	if (!homeData || !homeData[username]) return 0;
	if (homeData[username].placedFurnitureSummary) {
		var summary = normalizePlacedFurnitureSummary(homeData[username].placedFurnitureSummary);
		if (summary.gradeCounts.hasOwnProperty(target)) return parseInt(summary.gradeCounts[target], 10) || 0;
		if (target === "로열 루미에르" && summary.royalLumiereCount > 0) return summary.royalLumiereCount;
	}
	if (!homeData[username].placedFurniture) return 0;
	var placed = homeData[username].placedFurniture;
	var count = 0;
	for (var i = 0; i < placed.length; i++) {
		var itemGrade = String((placed[i] && placed[i].grade) || "").trim();
		if (itemGrade === target) count++;
	}
	return count;
}

// 가구가방과 배치 가구를 합쳐 특정 등급의 총 보유 수를 반환하는 함수
function getOwnedFurnitureCountByGrade(homeData, username, furnitureGrade) {
	if (!homeData || !homeData[username]) return 0;
	var target = String(furnitureGrade || "").trim();
	if (!target) return 0;
	var count = getPlacedFurnitureCountByGrade(homeData, username, target);
	var furnitureBag = Array.isArray(homeData[username].furnitureBag) ? homeData[username].furnitureBag : [];
	for (var i = 0; i < furnitureBag.length; i++) {
		var itemGrade = String((furnitureBag[i] && furnitureBag[i].grade) || "").trim();
		if (itemGrade === target) count++;
	}
	return count;
}

function getHomeLikeRank(sender, homeData) {
	var users = Object.keys(homeData);
	if (users.length === 0) return null;

	var ranking = [];
	for (var i = 0; i < users.length; i++) {
		var name = users[i];
		var d = homeData[name];
		var likeCnt = d.likeCnt || 0;
		ranking.push({ name: name, likeCnt: likeCnt });
	}

	// 정렬: 좋아요 많은 순 → 이름 가나다순
	ranking.sort(function (a, b) {
		if (b.likeCnt !== a.likeCnt) return b.likeCnt - a.likeCnt;
		return a.name.localeCompare(b.name, "ko");
	});

	for (var j = 0; j < ranking.length; j++) {
		if (ranking[j].name === sender) {
			return j + 1; // 순위는 1부터
		}
	}

	return 0;
}

function initSweetHomeUser(homeData, user) {
	if (!homeData[user]) {
		homeData[user] = {
			floor: 0, // 집 평수
			houseName: "서울역 4번출구🚉", // 집 이름(스킨)
			exp: 0, // 집 성장 경험치 (집짓기로 증가)
			placedFurnitureSummary: {
				count: 0,
				totalExp: 0,
				royalLumiereCount: 0
			}, // 장착 가구 계산용 요약값
			furnitureBag: [], // 가구 가방: {id, name, charm, grade,...} 리스트
			visitCnt: 0, // 누적 방문 수 (본인 제외)
			likeCnt: 0 // 누적 좋아홈 수
		};
	}
	if (!homeData[user].placedFurnitureSummary || typeof homeData[user].placedFurnitureSummary !== "object") {
		var legacyPlaced = Array.isArray(homeData[user].placedFurniture) ? homeData[user].placedFurniture : [];
		var legacyTotalExp = 0;
		var legacyRoyalCount = 0;
		for (var i = 0; i < legacyPlaced.length; i++) {
			if (!legacyPlaced[i]) continue;
			legacyTotalExp += Number(legacyPlaced[i].exp) || 0;
			if (String(legacyPlaced[i].grade || "").trim() === "로열 루미에르") legacyRoyalCount++;
		}
		homeData[user].placedFurnitureSummary = {
			count: legacyPlaced.length,
			totalExp: legacyTotalExp,
			royalLumiereCount: legacyRoyalCount
		};
	}

	return homeData;
}
function debuggerLog(msg) {
	if (msg) {
		if (typeof msg == "Object") {
			msg = JSON.stringify(msg);
		}
		Api.replyRoom("팻 테스트방", msg);
	}
}

function formatKoreanShort(num) {
	num = Number(num) || 0;

	if (num >= 100000000) {
		var eok = Math.round((num / 100000000) * 10) / 10; // 억 단위 소수 1자리
		if (eok % 1 === 0) return numberWithCommas(eok.toFixed(0)) + "억";
		return numberWithCommas(eok.toFixed(1)) + "억";
	}

	if (num >= 10000) {
		var man = Math.floor(num / 10000);
		return numberWithCommas(man) + "만";
	}

	return numberWithCommas(num);
}

function formatDoneLine(prefix, used, max, text) {
	used = Number(used) || 0;
	max = Number(max) || 0;
	if (max > 0 && used >= max) return prefix + "[✅완료]: " + text;
	return prefix + "[" + used + "/" + max + "]: " + text;
}

/**
 * 301강 이상에서도 치명타 확률은 "동일"해야 하므로
 * 치확 계산에 사용하는 강화레벨은 300으로 캡
 */
function getCappedUpgradeForCrit(upgradeLevel) {
	var u = parseInt(upgradeLevel || 0, 10);
	if (u > 300) return 300;
	if (u < 0) return 0;
	return u;
}

/**
 * 301강부터 치명타 배수(계수) 증가
 * 0~300강: 1.70 고정
 * 301강: 1.71, 302강: 1.72 ... (0.01씩 증가)
 * @param {number} upgradeLevel
 * @returns {number} - 배수(소수 2자리)
 */
function getCritMultiplier(upgradeLevel) {
	var u = parseInt(upgradeLevel || 0, 10);
	if (u <= 300) return BASE_CRIT_DAMAGE_MULTIPLIER; // 1.7

	var mul = BASE_CRIT_DAMAGE_MULTIPLIER + (u - 300) * 0.01;
	return parseFloat(mul.toFixed(2));
}
/**
 * 펫의 강화 레벨에 따른 치명타 확률(%) 계산 함수
 * @param {number} upgradeLevel - 펫의 현재 강화 레벨
 * @returns {string} - 계산된 치명타 확률 (소수점 2자리, % 기호 제외)
 */
function getCritChance(upgradeLevel) {
	upgradeLevel = getCappedUpgradeForCrit(upgradeLevel);

	var critChance = 0;
	if (upgradeLevel <= 100) {
		critChance = upgradeLevel * 0.5;
	} else if (upgradeLevel <= 200) {
		critChance = 100 * 0.5 + (upgradeLevel - 100) * 0.3;
	} else {
		// <= 300
		critChance = 100 * 0.5 + 100 * 0.3 + (upgradeLevel - 200) * 0.1;
	}
	return critChance.toFixed(2);
}

// 홈뱃지 큐브 효과를 반영한 유효 펫 강화수치를 반올림해 계산하는 함수
function calculateEffectivePetUpgradeLevel(user, data, petData, excludeHomeBadgeCube) {
	var baseLevel = petData && petData[user] ? (parseInt(petData[user].upgrade, 10) || 0) : 0;
	var cubePercent = excludeHomeBadgeCube === true ? 0 : getHomeBadgeCubeActiveOptionPercent(data, user, "petUpgrade");
	return Math.round(baseLevel * (1 + cubePercent / 100));
}

// 유효 펫 강화수치가 종합매력에 더하는 값을 계산하는 함수
function calculatePetUpgradeCharm(user, data, petData, excludeHomeBadgeCube) {
	return calculateEffectivePetUpgradeLevel(user, data, petData, excludeHomeBadgeCube) * GLOBAL_CONFIG.pet.totalCharmPerUpgrade;
}

/**
 * 종합매력 계산 (펫정보/시련의탑 등 공용)
 * - /펫정보에서 쓰던 계산식을 그대로 함수화
 * - homeData는 외부에서 넘겨주거나, 없으면 내부에서 로드
 *
 * @param {string} sender
 * @param {object} data
 * @param {object} petData
 * @param {object=} homeDataOpt  // 선택: 이미 로드된 homeData가 있으면 넘겨 중복 로드 방지
 * @returns {number} 종합매력(정수)
 */
function calculateTotalExp(sender, data, petData, homeData, petSkillData, guildData) {
	if (!petData || !petData[sender]) return 0;

	var petInfo = petData[sender];
	var homeData = homeData || loadJsonFile(homeDataFile);

	var castleRaidCommon = {}; // 이번 종합매력 계산의 두 모드 사이에서만 순수 입력 재사용
	var totalCastle = calculateCastleExp(sender, data, petData, homeData, petSkillData, false, guildData, castleRaidCommon) || 0;
	var totalRaid = calculateRaidExp(sender, data, petData, homeData, petSkillData, false, guildData, castleRaidCommon) || 0;

	// 강화 매력 보너스(기존 로직 유지)
	var upgradeBonus = calculatePetUpgradeCharm(sender, data, petData);

	var total = totalCastle + totalRaid + upgradeBonus;
	
	// 혹시 NaN 방지
	total = parseInt(total, 10);
	if (isNaN(total)) total = 0;

	return total;
}

function getPetExploreRank(data, petExploreData, sender) {
	var record = petExploreData && petExploreData.record ? petExploreData.record : {};
	var rows = [];
	var MIN_WIN = 50; // 순위표와 동일 기준

	for (var user in record) {
		if (!record.hasOwnProperty(user)) continue;

		var r = record[user] || {};
		var win = typeof r.win === "number" ? r.win : 0;
		var lose = typeof r.lose === "number" ? r.lose : 0;

		if (win < MIN_WIN) continue;

		rows.push({ user: user, win: win, lose: lose });
	}

	// 정렬 기준 동일
	rows.sort(function (a, b) {
		if (a.win !== b.win) return b.win - a.win; // 승리 내림차순
		if (a.lose !== b.lose) return a.lose - b.lose; // 패배 오름차순
		return a.user < b.user ? -1 : a.user > b.user ? 1 : 0;
	});

	// sender 순위 찾기
	for (var i = 0; i < rows.length; i++) {
		if (rows[i].user === sender) {
			return {
				rank: i + 1,
				win: rows[i].win,
				lose: rows[i].lose,
				total: rows.length
			};
		}
	}

	// 조건 미달(50승 미만 or 기록 없음)
	return null;
}

function getC(isDone) {
	return isDone ? "✅" : "❌";
}

function getIntimacyExpFromBag(bagItems) {
	var key = findIntimacyItemKey(bagItems);
	if (!key) return 0;

	// 예: "펫 친밀도🐾 [Lv.3](420/1000)+8500💕"
	// +숫자💕 부분만 추출
	var m = String(key).match(/\+(\d+)\s*💕/);
	if (!m) return 0;

	return parseInt(m[1], 10) || 0;
}
function normalizeItemName(itemName) {
	itemName = String(itemName || "");
	if (/^펫 친밀도🐾\s*\[Lv\.\d+\]\(\d+\/1000\)\+\d+💕$/.test(itemName)) return "펫 친밀도🐾";
	return itemName;
}
function getIntimacyLvFromBag(bagItems) {
	if (!bagItems) return "펫 친밀도🐾 [Lv.0]";

	var key = null;
	for (var k in bagItems) {
		if (!bagItems.hasOwnProperty(k)) continue;
		if (normalizeItemName(k) === "펫 친밀도🐾") {
			// 가변 이름 대응
			key = k;
			break;
		}
	}
	if (!key) return "펫 친밀도🐾 [Lv.0]";

	// 예: "펫 친밀도🐾 [Lv.3](420/1000)+8500💕"
	var m = String(key).match(/\[Lv\.(\d+)\]/);
	var lv = m ? parseInt(m[1], 10) || 0 : 0;

	return "펫 친밀도🐾 [Lv." + lv + "]";
}

function hasItem(data, user, itemName, count) {
	if (!data.member[user]) return false;
	if (!data.member[user].bag) return false;
	if (typeof data.member[user].bag[itemName] === "undefined") return false;
	return data.member[user].bag[itemName] >= count;
}

// 아이템명 정규화
/** 친밀도 아이템 정규화: 가변 이름(수치/레벨) -> 베이스명 */
function normalizeItemName(itemName) {
	itemName = String(itemName || "");
	if (/^펫 친밀도🐾\s*\[Lv\.\d+\]\(\d+\/1000\)\+\d+💕$/.test(itemName)) return "펫 친밀도🐾";
	return itemName;
}

//가방에서 “친밀도 아이템 키” 가져오기
function findIntimacyItemKey(bagItems) {
	if (!bagItems) return null;
	for (var k in bagItems) {
		if (!bagItems.hasOwnProperty(k)) continue;
		if (k.indexOf("펫 친밀도🐾") === 0 && normalizeItemName(k) === "펫 친밀도🐾") return k;
	}
	return null;
}

//친밀도 아이템명 파싱 (진행도/매력)
function parseIntimacyItemName(itemName) {
	itemName = String(itemName || "");
	var m = itemName.match(/^펫 친밀도🐾\s*\[Lv\.(\d+)\]\((\d+)\/1000\)\+(\d+)💕$/);
	if (!m) return { level: 0, progress: 0, exp: 0 };
	return {
		level: parseInt(m[1], 10) || 0,
		progress: parseInt(m[2], 10) || 0,
		exp: parseInt(m[3], 10) || 0
	};
}
// data를 받아 "가방의 펫 친밀도🐾" 기준으로 랭킹(rows) 생성
function buildIntimacyRanking(data) {
	var rows = [];
	if (!data || !data.member) return rows;

	for (var user in data.member) {
		if (!data.member.hasOwnProperty(user)) continue;

		var mem = data.member[user] || {};
		var bag = mem.bag;

		var key = findIntimacyItemKey(bag);
		if (!key) continue; // 친밀도 아이템 없는 유저 제외

		var info = parseIntimacyItemName(key);
		if (info.level === 0 && info.exp === 0 && info.progress === 0) continue; // 파싱 실패 방어

		rows.push({
			user: user,
			level: info.level,
			exp: info.exp, // 포만감(= +숫자💕)
			progress: info.progress // (필요 시 출력용)
		});
	}

	rows.sort(function (a, b) {
		if (a.level !== b.level) return b.level - a.level;
		if (a.exp !== b.exp) return b.exp - a.exp;
		return a.user < b.user ? -1 : a.user > b.user ? 1 : 0;
	});

	return rows;
}
//data를 받아 "가방의 펫 친밀도🐾" 기준으로 내 랭킹(등수) 찾기
function getIntimacyUserRank(data, sender) {
	if (!data || !data.member) {
		return -1;
	}

	var rows = buildIntimacyRanking(data);
	if (!rows || rows.length == 0) {
		return -1;
	}

	for (var i = 0; i < rows.length; i++) {
		if (rows[i].user == sender) return i + 1;
	}

	return -1;
}

function getUserIntimacyInfo(data, user) {
	if (!data || !data.member) {
		return { exists: false, level: 0, progress: 0, exp: 0, itemKey: null };
	}

	var mem = data.member[user];
	if (!mem || !mem.bag) {
		return { exists: false, level: 0, progress: 0, exp: 0, itemKey: null };
	}

	var key = findIntimacyItemKey(mem.bag);
	if (!key) {
		return { exists: false, level: 0, progress: 0, exp: 0, itemKey: null };
	}

	var info = parseIntimacyItemName(key);

	return {
		exists: true, // 존재여부
		level: info.level, // 친밀도 렙
		progress: info.progress, //포만감
		exp: info.exp, // 누적매력
		itemKey: key // 가방에 실제 저장된 전체 문자열
	};
}

function formatToK(value) {
	value = parseInt(value, 10) || 0;

	if (value >= 1000) {
		var k = value / 1000;
		// 소수 첫째자리까지만 표시 (8.5k)
		return (k % 1 === 0 ? k.toFixed(0) : k.toFixed(1)) + "k";
	}

	return String(value);
}

// 현재 유저가 속한 길드 ID 반환
function getMyGuildId(data, sender) {
	if (!data.member[sender]) return null; // 유저 없음
	if (!data.member[sender].guild) return null; // 길드 미가입
	return data.member[sender].guild.id || null;
}

// 현재 길드 소속이 유효한 유저의 길드공헌 큐브 옵션 퍼센트 반환
function getGuildContributionCubeMemberPercent(data, guildData, memberName, optionKey) {
	if (!data || !data.member || !data.member[memberName]) return 0;
	var option = null;
	var options = GLOBAL_CONFIG.guildContributionCube.options;
	for (var optionNo in options) {
		if (options.hasOwnProperty(optionNo) && options[optionNo].key === optionKey) option = options[optionNo];
	}
	if (!option) return 0;
	var guildId = getMyGuildId(data, memberName);
	if (!guildId || !guildData || !guildData.guilds) return 0;
	var guild = guildData.guilds[guildId];
	if (!guild || !guild.members || !guild.members[memberName] || !guild.cubeOptions) return 0;
	var units = parseInt(guild.cubeOptions[optionKey], 10);
	if (isNaN(units) || units < 0) return 0;
	if (units > option.maxUnits) units = option.maxUnits;
	return units / 10;
}

function getMyGuildInfo(data, guildData, sender) {
	var gid = getMyGuildId(data, sender);
	if (!gid) return null;

	if (!guildData || !guildData.guilds) {
		return null;
	}

	var g = guildData.guilds[gid];
	if (!g) {
		if (data.member[sender] && data.member[sender].guild) {
			delete data.member[sender].guild;
			// saveJsonFile(data, filePath);
		}
		return null;
	}

	if (!g.members || !g.members[sender]) {
		if (data.member[sender] && data.member[sender].guild) {
			// delete data.member[sender].guild;
			// saveJsonFile(data, filePath);
		}
		return null;
	}

	return {
		guildId: gid,
		guild: g,
		guildData: guildData
	};
}

// 길드마스터 랭크에 따른 이모지 반환
function getGuildMasterRankEmoji(rank) {
	if (rank === 1) return "☬";
	if (rank === 2) return "♔";
	if (rank === 3) return "♛";
	if (rank === 4) return "♕";
	if (rank === 5) return "⚝";
	if (rank === 6) return "❁";
	if (rank === 7) return "⌺";
	if (rank === 8) return "⍌";
	if (rank === 9) return "⍫";
	if (rank === 10) return "⚔︎";
	if (rank === 11) return "⚚";
	if (rank === 12) return "✥";
	if (rank === 13) return "❖";
	if (rank === 14) return "◈";
	if (rank === 15) return "◉";
	if (rank === 16) return "◍";
	if (rank === 17) return "◌";
	if (rank === 18) return "△";
	if (rank === 19) return "◇";
	if (rank === 20) return "◻︎";
	return "";
}

// 폐지 상품의 옛 번호를 재사용하지 않고 현행 상점 원본과 번호를 연결하는 함수
function getPointShopNumberedItems(data) {
    var keys = Object.keys(data.shop), marker = data.catalogPolicy;
    var order = marker ? marker.shopNumbers : keys;
    if (!Array.isArray(order) || order.some(function (name, i) { return name !== null && (typeof name !== "string" || order.indexOf(name) !== i); })) throw new Error("폐지 상품 번호 보존 기록 오류");
    order = order.concat(keys.filter(function (name) { return order.indexOf(name) === -1; }));
    var rows = [];
    for (var i = 0; i < order.length; i++) if (!isRetiredCarrotValue(order[i]) && Object.prototype.hasOwnProperty.call(data.shop, order[i])) rows.push({ number: i + 1, name: order[i] });
    return rows;
}

// 종료 콘텐츠는 복구된 보유분에서도 화면에 다시 노출하지 않는 함수
function isRetiredCarrotValue(value) {
    return typeof value === "string" && (value === GLOBAL_CONFIG.items.carrotName || value === GLOBAL_CONFIG.items.carrotThermometerName || value === "🌡️당근온도기" || GLOBAL_CONFIG.carrotRetirement.itemNames.indexOf(value) !== -1);
}


// 보석의 횟수·슬롯을 기존 숫자 저장 범위 안에서 검증하는 함수
function isAdventureGemInteger(value, minimum) {
    return typeof value === "number" && isFinite(value) && Math.floor(value) === value && value >= minimum && value <= 9007199254740991;
}


// 닉네임과 독립적인 실제 계정 ID를 반환하는 함수
function getAdventureGemAccountId(data, user) {
    var member = data.member && data.member[user], account = member && member.serverRaidAccount;
    if (account && typeof account.id === "string" && account.id) return account.id;
    if (member && member.adventureGemInitialized) throw new Error("보석 계정 식별자 누락");
    return null;
}


// 계정 ID를 안전한 고정 파일명으로 변환하고 반복 해시를 피하는 함수
function getAdventureGemFileName(id, receipt) {
    if (typeof id !== "string" || !id || id.length > 512) throw new Error("보석 계정 식별자 형식 오류");
    var keys = getAdventureGemFileName.keys || (getAdventureGemFileName.keys = {}), token = keys["$" + id];
    if (!token) {
        var digest = java.security.MessageDigest.getInstance("SHA-256").digest(new java.lang.String(id).getBytes("UTF-8")), parts = [];
        for (var i = 0; i < digest.length; i++) { var hex = (digest[i] & 255).toString(16); parts.push(hex.length === 1 ? "0" + hex : hex); }
        token = keys["$" + id] = parts.join("");
    }
    return (receipt ? GLOBAL_CONFIG.adventureGem.receiptPrefix : GLOBAL_CONFIG.adventureGem.accountPrefix) + token + ".json";
}


// 파일이 없는 미사용 계정의 조회에만 쓰는 메모리 기본 상태를 만드는 함수
function createAdventureGemState(owner) {
    return { version: 1, owner: owner || "", extraSlots: 0, pity: 0, hasAcquired: false, gems: [] };
}


// 실제 종류·등급별 범위와 장착 위치·개체 중복을 검증하는 함수
function requireAdventureGemState(store, owner) {
    if (!store || store.version !== 1 || typeof owner !== "string" || store.owner !== owner || typeof store.hasAcquired !== "boolean" || store.receiptVersion !== undefined && store.receiptVersion !== 1 || !isAdventureGemInteger(store.extraSlots, 0) || !isAdventureGemInteger(store.pity, 0) || store.pity > 99 || !Array.isArray(store.gems)) throw new Error("보석 저장 형식 오류");
    var ids = {}, slots = {}, grades = GLOBAL_CONFIG.adventureGem.grades, step = GLOBAL_CONFIG.adventureGem.charmStep;
    for (var i = 0; i < store.gems.length; i++) {
        var gem = store.gems[i], grade = gem && grades[gem.grade];
        if (!gem || typeof gem.id !== "string" || !gem.id || gem.id.length > 128 || ids["$" + gem.id] || !isAdventureGemInteger(gem.grade, 0) || !grade || ["ruby", "sapphire", "emerald"].indexOf(gem.kind) === -1 || !isAdventureGemInteger(gem.slot, 0) || !isAdventureGemInteger(gem.castle, 0) || !isAdventureGemInteger(gem.raid, 0)) throw new Error("보석 개체 형식 오류");
        var castleValid = gem.castle >= grade.min && gem.castle <= grade.max && gem.castle % step === 0;
        var raidValid = gem.raid >= grade.min && gem.raid <= grade.max && gem.raid % step === 0;
        if (gem.kind === "ruby" && (!castleValid || gem.raid !== 0) || gem.kind === "sapphire" && (!raidValid || gem.castle !== 0) || gem.kind === "emerald" && (!castleValid || !raidValid)) throw new Error("보석 매력 범위 오류");
        if (gem.slot && slots[gem.slot]) throw new Error("보석 장착 슬롯 중복");
        ids["$" + gem.id] = true;
        if (gem.slot) slots[gem.slot] = true;
    }
    return store;
}


// 장착 개체의 실제 캐슬·레이드 합계와 화면 집계만 계산하는 함수
function summarizeAdventureGems(store) {
    var result = { castle: 0, raid: 0, count: 0, creation: 0, hidden: 0, extraSlots: store.extraSlots };
    for (var i = 0; i < store.gems.length; i++) {
        var gem = store.gems[i];
        if (!gem.slot) continue;
        result.castle += gem.castle; result.raid += gem.raid; result.count++;
        if (gem.grade === GLOBAL_CONFIG.adventureGem.grades.length - 1) result.creation++;
        if (gem.kind === "emerald") result.hidden++;
    }
    if (!isFinite(result.castle) || !isFinite(result.raid)) throw new Error("보석 합산 수치 표현 범위 오류");
    return result;
}


// 요청 내 재사용과 파일·게시 세대 검증으로 전체 보석 파일의 반복 읽기를 피하는 함수
function getAdventureGemSummary(data, user) {
    var id = getAdventureGemAccountId(data, user);
    if (!id) return summarizeAdventureGems(createAdventureGemState(""));
    var config = GLOBAL_CONFIG.adventureGem, path = resolveActiveDataPath(DATA_ROOT_PATH + getAdventureGemFileName(id));
    var revision = String(java.lang.System.getProperty(config.revisionPrefix + path, ""));
    var context = getCurrentContext(), local = context.adventureGemSummaries || (context.adventureGemSummaries = {});
    if (local[path] && local[path].revision === revision) return local[path].summary;
    var file = new java.io.File(path), summary;
    if (!file.exists()) {
        if (data.member[user].adventureGemInitialized) throw new Error("보석 저장 원본 누락: " + path);
        summary = summarizeAdventureGems(createAdventureGemState(id));
    } else {
        var cacheText = java.lang.System.getProperty(config.cachePrefix + path), cached = null;
        if (cacheText !== null) { try { cached = JSON.parse(String(cacheText)); } catch (cacheError) { java.lang.System.clearProperty(config.cachePrefix + path); } }
        var modified = Number(file.lastModified()), bytes = Number(file.length()); // 외부 백업 복원도 파일 지문이 바뀌면 다시 검증
        if (cached && cached.revision === revision && cached.modified === modified && cached.bytes === bytes) summary = cached.summary;
        else {
            var store = requireAdventureGemState(JSON.parse(String(FileStream.read(path, "utf-8")).replace(/^\uFEFF/, "")), id);
            summary = summarizeAdventureGems(store);
            java.lang.System.setProperty(config.cachePrefix + path, JSON.stringify({ revision: revision, modified: modified, bytes: bytes, summary: summary }));
        }
    }
    local[path] = { revision: revision, summary: summary };
    return summary;
}

// 정상 전송된 펫정보 확인만 기록하고 회원 파일은 수정하지 않는 함수
function writeAdventureQuestPetInfoReceipt(member, goal) {
    var quest = member && member.adventureQuest;
    if (!quest || quest.currentStage !== 22 || quest.progress && quest.progress[goal]) return;
    var token = quest.petInfoReceiptToken;
    if (typeof token !== "string" || !/^[a-f0-9-]{36}$/.test(token)) return;
    var path = resolveActiveDataPath(DATA_ROOT_PATH + GLOBAL_CONFIG.adventureQuest.infoReceiptDir + token + "." + goal);
    var receipt = new java.io.File(path), directory = receipt.getParentFile();
    if (!directory.isDirectory() && !directory.mkdirs() && !directory.isDirectory()) throw new Error("모험가퀘스트 펫정보 기록 경로 오류");
    receipt.createNewFile();
}

// 펫정보 가이드 목차 또는 하나의 유효한 챕터를 반환하는 함수
function buildPetInfoGuideMessage(message, nickname) {
    if (message === "/펫정보가이드") return PET_INFO_GUIDE_COPY[0];
    var match = /^\/펫정보가이드[ \t]+([1-6])$/.exec(message);
    if (!match || match[0] !== message) return PET_INFO_GUIDE_USAGE;
    // 메신저봇전용: /펫정보가이드 6의 몬스터 슬롯·피버 안내
    return PET_INFO_GUIDE_COPY[Number(match[1])].split("{nickname}").join("[" + nickname + "] 님").split("[ALLSEE]").join(allsee);
}

// 슬롯 저장값의 날짜·횟수·가방 수량을 검증하는 함수
function isInfoMonsterSlotInteger(value) {
    return typeof value === "number" && isFinite(value) && value >= 0 && Math.floor(value) === value && value <= 9007199254740991;
}

// 이미 읽은 슬롯 저장소에서 닉네임이 바뀌어도 같은 계정의 상태를 조회하는 함수
function getInfoMonsterSlotStorageState(data, sender, store) {
    var member = data.member[sender], id = member && member.serverRaidAccount && member.serverRaidAccount.id;
    if (!data.monsterSlotStorage || data.monsterSlotStorage.version !== 1 || !store || store.version !== 1 ||
        !store.users || typeof store.users !== "object" || Array.isArray(store.users) || typeof id !== "string" || !id ||
        Object.prototype.hasOwnProperty.call(member, "monsterSlot")) throw new Error("몬스터 슬롯 분리 원본 확인 필요");
    return store.users["$" + id];
}

// 기존 KST 게임일과 장착 상태를 읽어 상단·상세에 같은 슬롯 잔량을 표시하는 함수
function buildInfoMonsterSlotStatus(member, equipped, sender, premium, now, storedSlotState) {
    var saved = storedSlotState === undefined ? member.monsterSlot : storedSlotState, day = Math.floor((now + 9 * 60 * 60 * 1000) / 86400000);
    var used = 0, fever = 0;
    if (saved !== undefined) {
        if (!saved || saved.version !== 1 || !isInfoMonsterSlotInteger(saved.day) || saved.day > day ||
            !isInfoMonsterSlotInteger(saved.used) || !isInfoMonsterSlotInteger(saved.fever)) return {};
        if (saved.day === day) { used = saved.used; fever = saved.fever; }
    }
    var ticketName = "몬스터슬롯대전권🎰(/슬롯)", bag = member.bag;
    if (bag !== undefined && (!bag || typeof bag !== "object" || Array.isArray(bag))) return {};
    var tickets = bag && Object.prototype.hasOwnProperty.call(bag, ticketName) ? bag[ticketName] : 0;
    if (!isInfoMonsterSlotInteger(tickets)) return {};
    var bonus = equipped.indexOf("아 두 판만 더") !== -1 ? 2 : equipped.indexOf("한 판만 더") !== -1 ? 1 : 0;
    var limit = (premium ? 6 : 5) + bonus, remaining = Math.max(0, limit - used);
    var ticketText = "대전권 " + numberWithCommas(tickets) + "개";
    var feverSummary = "🔥피버 " + fever + "판 남음";
    var summary = remaining ? "기본 " + remaining + (fever ? "판 · " + feverSummary : "판 남음") : fever ? feverSummary : tickets ? ticketText + "로 사냥 가능" : "오늘 횟수 소진";
    if (sender === "호이 남") summary = fever ? "🧪 무제한 · " + feverSummary : "🧪 테스트 계정 · 사냥 무제한";
    if (sender === "호이 남" || remaining || fever || !tickets) summary += " · " + ticketText;
    return { summary: "🎰 슬롯: " + summary, detail: "🎰 " + summary + "\n└ 사냥하기: /슬롯" };
}

// 실제 조회자의 위치·다음 목표·상위 세 명·전체 목록을 한 화면으로 구성하는 함수
function buildInfoCharmRanking(petData, data, homeData, guildData, petSkillData, sender, raidMode, storedSlotState) {
    var rows = [], calculate = raidMode ? calculateRaidExp : calculateCastleExp;
    for (var user in petData) {
        if (!Object.prototype.hasOwnProperty.call(petData, user) || !data.member[user]) continue;
        var score = calculate(user, data, petData, homeData, petSkillData, false, guildData);
        if (score > 5) rows.push({ user: user, score: score });
    }
    rows.sort(function (a, b) { return b.score - a.score; });
    var position = -1;
    for (var r = 0; r < rows.length; r++) if (rows[r].user === sender) position = r;
    var premium = isInfoSupportPassActive(data, sender, "premium");
    var text = (premium ? GLOBAL_CONFIG.monsterSlot.premiumHeader : "") + (raidMode ? "🏆 [펫] 레이드매력 순위" : "🏰 [펫] 캐슬매력 순위") + "\n━━━━━━━━━━━━\n[" + checkRank(data, petData, guildData, sender) + "] 님\n";
    var pet = petData[sender];
    if (pet) text += "🐾 " + (pet.petimg || "") + (pet.pettitle || "") + " " + (pet.petname || "") + "\n";
    if (position === -1) text += "아직 순위에 등록되지 않았어요\n";
    else {
        text += "내 순위 " + (position + 1) + "위 · " + (raidMode ? "👾" : "⚔") + numberWithCommas(rows[position].score) + "\n";
        text += position === 0 ? "현재 1위입니다\n" : "🎯 " + position + "위 추월까지 +" + numberWithCommas(rows[position - 1].score + 1 - rows[position].score) + "\n";
    }
    if (raidMode && data.member[sender] && pet) {
        var raid = position >= 0 ? rows[position].score : calculateRaidExp(sender, data, petData, homeData, petSkillData, false, guildData);
        // 메신저봇전용: 레이드매력 순위의 몬스터 슬롯 사냥터 요약
        var slotRanking = buildInfoMonsterSlotRanking(data.member[sender], pet, raid, calculateEffectivePetUpgradeLevel(sender, data, petData), getEquippedPetSkillNames(petSkillData, sender), storedSlotState);
        if (slotRanking) text += "\n" + slotRanking;
    }
    text += "━━━━━━━━━━━━\n";
    for (var i = 0; i < Math.min(3, rows.length); i++) text += buildInfoCharmRankingRow(rows[i], i + 1, data, petData, guildData, raidMode) + "\n";
    text += "📖 전체 순위 " + allsee + "\n";
    for (var j = 3; j < rows.length; j++) text += buildInfoCharmRankingRow(rows[j], j + 1, data, petData, guildData, raidMode) + "\n";
    return text + "━━━━━━━━━━━━\n" + (raidMode ? "🎰 /슬롯 · 🗺️ /슬롯사냥터" : "👾 슬롯 사냥터는 /레이드매력순위에서 확인");
}

// 소유자 닉네임과 펫 이름을 함께 표시하는 순위 한 행을 만드는 함수
function buildInfoCharmRankingRow(row, rank, data, petData, guildData, raidMode) {
    var pet = petData[row.user];
    return (rank <= 3 ? ["🥇", "🥈", "🥉"][rank - 1] : rank + "위") + " " + checkRank(data, petData, guildData, row.user) + "\n└ " + (pet.petimg || "") + (pet.pettitle || "") + " " + (pet.petname || "") + "\n└ " + (raidMode ? "👾 " : "⚔ ") + numberWithCommas(row.score) + "\n";
}

// 회원의 선택 사냥터와 다음 입장 목표·유효 치명타·티어 경험치를 읽기만 하는 함수
function buildInfoMonsterSlotRanking(member, pet, raid, effectiveUpgrade, equipped, storedSlotState) {
    var cfg = GLOBAL_CONFIG.monsterSlot, saved = storedSlotState === undefined ? member.monsterSlot : storedSlotState, no = saved === undefined ? 1 : saved && saved.region;
    var original = cfg.regions, added = GLOBAL_CONFIG.monsterSlotExpansion;
    if (saved !== undefined && (!saved || saved.version !== 1 || typeof no !== "number" || Math.floor(no) !== no || no < 1 || no > original.length + added.length)) return "";
    var legacy = no <= original.length, region = legacy ? original[no - 1] : added[no - original.length - 1];
    var normal = 1, next = null; // 일반 입장 최고 기존 레벨과 다음 정상 입장 지역
    for (var i = 1; i < original.length; i++) {
        if (raid >= original[i].minimum) normal = i + 1;
        else if (!next) next = { minimum: original[i].minimum, name: "Lv" + (i + 1) };
    }
    var step = equipped.indexOf("한 걸음 더") !== -1;
    var limit = step ? Math.max(raid, original[Math.min(normal, original.length - 1)].minimum) : raid;
    if (step) next = normal + 2 <= original.length ? { minimum: original[normal].minimum, name: "Lv" + (normal + 2) } : null;
    else {
        for (var j = 0; j < added.length; j++) {
            if (added[j].minimum > raid && (!next || added[j].minimum < next.minimum)) next = added[j];
        }
    }
    var point = legacy ? (no * cfg.pointStep / cfg.pointScale).toFixed(1) : String(region.pointRate / 10000);
    var exp = legacy ? ((cfg.experienceStart + (no - 1) * cfg.experienceStep) / cfg.experienceScale).toFixed(2) : String(region.expRate / 10000);
    var text = "📍 선택 사냥터: " + region.name + (legacy ? " Lv" + no + "." : "") + (region.minimum > limit ? " · 입장 불가" : region.minimum > raid ? " · 👣 한 걸음 더📙" : "") + "\n🅟 포인트 ×" + point + "🔺 · 📊 경험치 ×" + exp + "🔺\n";
    text += next ? "다음 입장 목표 " + next.name + "까지 👾+" + numberWithCommas(next.minimum - raid) + "\n" : "모든 사냥터 입장 가능\n";
    text += "⭐ 실제 " + (pet.upgrade || 0) + "강 · 💥" + getCritChance(effectiveUpgrade) + "% · " + getCritMultiplier(effectiveUpgrade).toFixed(2) + "배\n";
    var tierName = member.rank && member.rank.tier ? member.rank.tier : "새싹", tier = ticketTierData[tierName === "벚꽃" ? "벛꽃" : tierName];
    return text + "🎖️ " + (tier ? tier.emoji : "") + tierName + " · 티어 경험치 +" + (tier && tier.experienceBonus ? tier.experienceBonus : 0) + "exp\n";
}
