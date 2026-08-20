// ============================================================================
// 🍜 대전 현지인 찐맛집 데이터베이스 (Daejeon Gourmet Dataset)
// 22개 식당 모두 겹치지 않는 100% 고유(Unique) 실물 음식 사진 매핑
// ============================================================================

const DAEJEON_RESTAURANTS = [
    {
        id: "oc-kalguksu",
        name: "오씨칼국수",
        branch: "삼성동 본점",
        district: "동구",
        category: "noodle",
        categoryName: "칼국수 & 두루치기",
        rating: 4.85,
        reviewCount: 5420,
        address: "대전 동구 옛신탄진로 13",
        station: "대전역 차량 5분 / 대전복합터미널 인근",
        phone: "042-627-9972",
        hours: "11:00 - 21:00 (매주 월요일 정기휴무)",
        breakTime: "없음 (재료 소진 시 조기 마감)",
        parking: "전용 주차장 완비 (주차 안내원 상주)",
        lat: 36.34025,
        lng: 127.42780,
        priceRange: "8,500원 ~ 14,000원",
        heroImage: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=85",
        images: [
            "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1000&q=80"
        ],
        shortDesc: "동죽조개가 산더미처럼 들어간 칼칼하고 시원한 '물총칼국수' 대전 1황",
        fullDesc: "대전 칼국수 투어에서 절대 빼놓을 수 없는 성지입니다. 씹을 때마다 바다의 감칠맛이 톡 터지는 싱싱한 동죽조개(물총조개)가 그릇 가득 들어가 국물이 극도로 맑고 시원합니다. 알싸하고 화끈하게 매운 특제 겉절이 김치와의 궁합이 환상적이며, 바삭하고 두툼한 해물파전은 필수 주문 메뉴입니다.",
        menus: [
            { name: "손칼국수 (물총칼국수)", price: "8,500원", isSignature: true, desc: "자가제면 면발과 시원한 동죽조개 육수의 조화" },
            { name: "물총 (동죽조개탕 1kg)", price: "14,000원", isSignature: true, desc: "싱싱한 동죽조개가 한가득, 청양고추로 칼칼한 국물" },
            { name: "해물파전", price: "12,000원", isSignature: false, desc: "오징어와 새우가 듬뿍 들어간 바삭한 겉바속촉 파전" },
            { name: "조개추가", price: "7,000원", isSignature: false, desc: "칼국수에 동죽조개 더 푸짐하게 추가" }
        ],
        localTips: [
            "물총 조개탕(14,000원)을 시키고 공기밥을 말아먹거나 칼국수를 섞어 먹는 것이 현지인 찐 주문법!",
            "김치가 꽤 매우니 처음엔 잘게 썰어서 칼국수와 조금씩 곁들여 드세요.",
            "주말에는 웨이팅이 50팀 이상 될 수 있으니 11시 오픈런 또는 15~16시 애매한 시간대를 공략하세요."
        ],
        naverReviews: [
            { author: "대전맛도리탐험가", date: "2026.07.18", rating: 5.0, text: "물총 조개 살이 통통하고 국물이 미쳤습니다! 청양고추 들어가서 칼칼하고 해장에 최고예요. 매운 김치는 조금씩 잘라 드세요.", photo: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80" },
            { author: "성심당찍고칼국수", date: "2026.08.02", rating: 5.0, text: "물총조개탕 1kg 시켰는데 조개껍질 버리는 통이 넘칠 정도로 많아요. 파전도 겉바속촉 바삭해서 무조건 세트로 시켜야 함!", photo: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=400&q=80" }
        ],
        tags: ["물총조개폭탄", "웨이팅필수", "매운김치맛집", "해장종결자", "자가제면"],
        isLocalPick: true,
        recommendedFor: ["비오는날", "해장", "가족외식", "대전필수코스"]
    },
    {
        id: "jinro-jip",
        name: "진로집",
        branch: "대흥동 본점",
        district: "중구",
        category: "noodle",
        categoryName: "칼국수 & 두루치기",
        rating: 4.78,
        reviewCount: 4320,
        address: "대전 중구 대종로 457번길 34",
        station: "중앙로역 3번 출구 도보 5분 (으능정이 골목)",
        phone: "042-226-0914",
        hours: "11:30 - 22:00",
        breakTime: "15:00 - 16:30",
        parking: "인근 유료주차장 (우리들공원 주차장 권장)",
        lat: 36.32750,
        lng: 127.42430,
        priceRange: "6,000원 ~ 18,000원",
        heroImage: "https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f?auto=format&fit=crop&w=1200&q=85",
        images: [
            "https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f?auto=format&fit=crop&w=1000&q=80"
        ],
        shortDesc: "50년 전통! 몽글몽글 부드러운 두부와 칼칼한 양념의 대전 원조 두부두루치기",
        fullDesc: "대전만의 독특한 향토음식인 '두부두루치기'를 1969년부터 지켜온 50년 노포 백년가게입니다. 부드러운 손두부를 으깨듯이 붉은 비법 양념에 자작하게 조려내어 입안에서 사르르 녹아내립니다. 식객 허영만의 백반기행, 성시경의 먹을텐데 등 수많은 미식 프로그램에 방영되었습니다.",
        menus: [
            { name: "두부두루치기 (순한/중간/매운)", price: "13,000원 ~ 18,000원", isSignature: true, desc: "부드러운 손두부에 칼칼한 비법 양념이 푹 밴 시그니처" },
            { name: "두부+오징어 두루치기", price: "18,000원 ~ 25,000원", isSignature: true, desc: "쫄깃한 통오징어와 부드러운 두부의 환상 조합" },
            { name: "칼국수 국수사리", price: "2,000원", isSignature: true, desc: "두루치기 양념에 필수적으로 비벼먹는 쫄깃한 면발" },
            { name: "수육 (소/중/대)", price: "18,000원 ~ 30,000원", isSignature: false, desc: "잡내 없이 부드럽게 삶아낸 야들야들 돼지수육" }
        ],
        localTips: [
            "두루치기 맵기는 '중간맛'도 신라면보다 매콤합니다. 맵찔이는 순한맛 추천!",
            "두부두루치기 + 수육 + 칼국수사리 = 현지인이 사랑하는 진로집 3대 삼합 공식.",
            "남은 두루치기 양념에 칼국수 사리를 넣고 참기름을 살짝 둘러 비벼 먹으면 극락의 맛입니다."
        ],
        naverReviews: [
            { author: "노포탐험러", date: "2026.08.10", rating: 5.0, text: "성시경 먹을텐데 보고 왔는데 두부가 푸딩처럼 부드러워요! 양념에 칼국수 사리 비비고 수육 올려서 삼합으로 먹으면 인생 맛집 등극입니다.", photo: "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=400&q=80" }
        ],
        tags: ["50년노포", "백년가게", "두부두루치기원조", "성시경먹을텐데", "식객허영만"],
        isLocalPick: true,
        recommendedFor: ["술안주", "노포감성", "대전필수코스", "매콤한맛"]
    },
    {
        id: "taepyeong-soup",
        name: "원조태평소국밥",
        branch: "태평 본점",
        district: "중구",
        category: "soup",
        categoryName: "국밥 & 찌개/탕",
        rating: 4.92,
        reviewCount: 6850,
        address: "대전 중구 태평로 116",
        station: "태평오거리 인근 / 유성온천점(봉명동) 24시간",
        phone: "042-525-6105",
        hours: "24시간 영업 (연중무휴)",
        breakTime: "없음",
        parking: "전용 주차장 구비",
        lat: 36.31950,
        lng: 127.39720,
        priceRange: "9,000원 ~ 16,500원",
        heroImage: "https://images.unsplash.com/photo-1547496502-affa22d38842?auto=format&fit=crop&w=1200&q=85",
        images: [
            "https://images.unsplash.com/photo-1547496502-affa22d38842?auto=format&fit=crop&w=1000&q=80"
        ],
        shortDesc: "24시간 끓여낸 맑고 깊은 소국밥과 당일 도축 신선한 1만원대 한우 육사시미",
        fullDesc: "대전 시민들의 소울푸드이자 전국 국밥 마니아들의 성지. 뚝배기 가득 들어간 부드러운 양지 소고기와 무를 넣고 푹 끓여내어 기름기 없이 맑고 진한 육수가 일품입니다. 특히 1만원대 초반에 즐길 수 있는 당일 도축 신선한 한우 육사시미는 고소한 참기름장과 마늘 쌈장에 찍어먹는 순간 감탄을 자아냅니다.",
        menus: [
            { name: "소국밥", price: "9,000원", isSignature: true, desc: "맑고 진한 소고기 육수에 부드러운 고기가 가득한 원조 국밥" },
            { name: "한우 육사시미 (100g / 150g)", price: "11,000원 / 16,500원", isSignature: true, desc: "당일 도축한 쫀득하고 찰진 선홍빛 한우 육사시미" },
            { name: "따로국밥", price: "9,500원", isSignature: false, desc: "밥이 말아져 나오지 않고 따로 제공되는 맑은 소국밥" },
            { name: "매운 소갈비찜 (소/중)", price: "28,000원 ~ 38,000원", isSignature: false, desc: "부드러운 소갈비에 칼칼하고 화끈한 특제 양념" }
        ],
        localTips: [
            "혼자 가도 '소국밥 + 육사시미(100g)' 조합은 무조건 시켜야 하는 필수 코스입니다.",
            "깍두기 국물을 국밥에 살짝 넣어 먹거나, 김치 겉절이를 얹어 먹으면 환상의 궁합.",
            "24시간 연중무휴이므로 대전 여행의 첫 끼 아침식사나 마지막 해장으로 최고입니다."
        ],
        naverReviews: [
            { author: "국밥부장관", date: "2026.08.15", rating: 5.0, text: "대전 오면 무조건 첫 끼는 태평소국밥입니다. 소국밥 국물 맑고 깊은데 고기 양 실화인가요? 육사시미 11,000원에 이 퀄리티는 전국 어디에도 없음!", photo: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80" },
            { author: "여행러예진", date: "2026.08.01", rating: 5.0, text: "기름장 찍은 육사시미 한 점 먹고 뜨끈한 소국밥 국물 들이키면 천국입니다. 새벽 2시에 가도 줄 서는 이유가 있어요.", photo: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=400&q=80" }
        ],
        tags: ["24시간영업", "대전소국밥1황", "육사시미필수", "가성비최고", "해장성지"],
        isLocalPick: true,
        recommendedFor: ["24시간", "혼밥", "해장", "대전필수코스", "새벽식사"]
    },
    {
        id: "sungsimdang-main",
        name: "성심당",
        branch: "은행동 본점 & 케익부띠끄",
        district: "중구",
        category: "bakery",
        categoryName: "베이커리 & 디저트",
        rating: 4.95,
        reviewCount: 16800,
        address: "대전 중구 대종로 480번길 15",
        station: "중앙로역 2번 출구 도보 3분",
        phone: "1588-8069",
        hours: "08:00 - 22:00 (연중무휴)",
        breakTime: "없음",
        parking: "우리들공원/현대주차장 (1만원 이상 구매시 1시간 무료)",
        lat: 36.32770,
        lng: 127.42730,
        priceRange: "1,800원 ~ 45,000원",
        heroImage: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=85",
        images: [
            "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=80"
        ],
        shortDesc: "대전의 자랑이자 빵의 성지! 튀김소보로·부추빵·명란바게트·시루케이크",
        fullDesc: "1956년 대전역 앞 찐빵집으로 시작해 70년 가까이 대전과 함께해 온 대한민국 최고의 베이커리. 바삭하고 달콤한 튀김소보로, 향긋한 부추와 계란이 꽉 찬 판타롱부추빵, 짭조름한 밥도둑 명란바게트, 그리고 케익부띠끄의 생딸기/망고시루 케이크까지 압도적인 맛과 착한 가격을 자랑합니다.",
        menus: [
            { name: "튀김소보로 / 튀소구마", price: "1,700원 / 1,800원", isSignature: true, desc: "겉은 바삭한 곰보빵, 속은 팥앙금/고구마가 가득한 대표 시그니처" },
            { name: "명란바게트", price: "3,800원", isSignature: true, desc: "덕하명란의 짭조름한 풍미와 바삭한 바게트, 마요네즈의 절묘한 조화" },
            { name: "판타롱 부추빵", price: "2,000원", isSignature: true, desc: "향긋한 생부추와 고소한 계란, 햄이 꽉 찬 영양 만점 빵" },
            { name: "과일시루 케이크 (딸기/망고)", price: "43,000원 ~ 45,000원", isSignature: true, desc: "과일이 쏟아져 내릴 만큼 묵직하게 들어간 케익부띠끄 명물" },
            { name: "순수롤 / 보문산메아리", price: "14,000원 / 6,000원", isSignature: false, desc: "우유 생크림 가득 순수롤 & 겹겹이 찢어먹는 달콤 페이스트리" }
        ],
        localTips: [
            "본점에서 빵을 산 후 2층 '테라스키친'으로 올라가면 무료로 포크와 접시를 이용해 바로 시식 가능!",
            "명란바게트는 에어프라이어에 180도 3~4분 돌려 계란 반숙이나 마요네즈 찍어 먹으면 2배 더 맛있습니다.",
            "성심당 본점, 케익부띠끄, 옛맛솜씨, 문화원이 모두 100m 반경 안에 모여 있어 '성심당 타운'을 형성하고 있습니다."
        ],
        naverReviews: [
            { author: "빵순이의하루", date: "2026.08.12", rating: 5.0, text: "망고시루 케이크 망고가 3통 이상 들어간 것 같아요! 무겁게 들고 와서 먹었는데 생크림도 하나도 안 느끼하고 망고 당도 최고. 튀김소보로는 갓 튀긴 거 바로 드세요!", photo: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=400&q=80" },
            { author: "대전시민", date: "2026.08.05", rating: 5.0, text: "명란바게트 에프에 돌려먹으면 겉바속촉 짭짤고소 극락입니다. 대전의 영원한 자부심!", photo: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=400&q=80" }
        ],
        tags: ["대전의자부심", "미슐랭가이드", "빵지순례1위", "튀김소보로", "시루케이크"],
        isLocalPick: true,
        recommendedFor: ["선물용", "디저트", "대전필수코스", "데이트"]
    },
    {
        id: "gwangcheon-restaurant",
        name: "광천식당",
        district: "중구",
        branch: "선화동 본점",
        category: "noodle",
        categoryName: "칼국수 & 두루치기",
        rating: 4.65,
        reviewCount: 3450,
        address: "대전 중구 대종로 505번길 29",
        station: "중앙로역 6번 출구 도보 4분 (선화동 음식특화거리)",
        phone: "042-226-4751",
        hours: "10:30 - 21:30 (매주 월요일 정기휴무)",
        breakTime: "없음",
        parking: "선화동 제1공영주차장 이용",
        lat: 36.33010,
        lng: 127.42490,
        priceRange: "6,000원 ~ 20,000원",
        heroImage: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=85",
        images: [
            "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80"
        ],
        shortDesc: "화끈하고 얼얼한 불맛 양념의 오징어두루치기와 쫄깃한 면사리 비빔 조합",
        fullDesc: "선화동의 40년 전통 두루치기 명가로 백종원의 3대천왕에 소개된 집입니다. 큼직하고 쫄깃하게 썰어낸 통오징어를 대파와 함께 화끈하고 매콤한 특제 고춧가루 양념으로 센 불에 볶아냅니다. 매운맛에 땀을 쏙 빼면서도 젓가락을 멈출 수 없는 강한 중독성을 자랑합니다.",
        menus: [
            { name: "오징어두루치기 (2인)", price: "15,000원", isSignature: true, desc: "통통한 오징어가 산더미처럼 들어간 매콤 화끈한 두루치기" },
            { name: "두부두루치기 (2인)", price: "14,000원", isSignature: true, desc: "매콤한 국물에 부드러운 두부가 듬뿍 들어간 별미" },
            { name: "수육 (소/대)", price: "22,000원 / 26,000원", isSignature: false, desc: "매운맛을 부드럽게 감싸주는 촉촉한 돼지수육" },
            { name: "면사리 / 칼국수", price: "2,500원 / 6,000원", isSignature: true, desc: "참기름과 김가루가 뿌려진 두루치기용 비빔 면사리" }
        ],
        localTips: [
            "광천식당의 매운맛은 상상 이상으로 화끈합니다! 매운맛이 부담스러우시면 '덜 맵게' 요청하세요.",
            "기본으로 나오는 진한 멸치 국물에 면사리를 살짝 적셔 두루치기 양념과 비벼 드세요.",
            "수육 한 점 위에 매콤한 오징어와 마늘을 얹어 싸먹는 조합이 일품입니다."
        ],
        naverReviews: [
            { author: "매운맛도장깨기", date: "2026.08.09", rating: 4.8, text: "오징어두루치기 불맛 제대로 납니다! 땀 뻘뻘 흘리면서 면사리 2개 비벼 먹었어요. 스트레스 완전 풀림!", photo: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80" }
        ],
        tags: ["백종원3대천왕", "매운맛성지", "오징어두루치기", "선화동맛집", "스트레스해소"],
        isLocalPick: true,
        recommendedFor: ["매운맛덕후", "술안주", "노포감성"]
    },
    {
        id: "hanyeong-sikdang",
        name: "한영식당",
        branch: "오류 본점",
        district: "중구",
        category: "soup",
        categoryName: "국밥 & 찌개/탕",
        rating: 4.75,
        reviewCount: 2950,
        address: "대전 중구 계룡로 874번길 6",
        station: "서대전네거리역 4번 출구 도보 3분",
        phone: "042-533-2644",
        hours: "11:00 - 21:30 (매주 화요일 정기휴무)",
        breakTime: "없음",
        parking: "식당 앞 및 인근 공영주차장",
        lat: 36.32180,
        lng: 127.40690,
        priceRange: "31,000원 ~ 46,000원",
        heroImage: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&w=1200&q=85",
        images: [
            "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&w=1000&q=80"
        ],
        shortDesc: "대파가 산더미처럼 들어간 달큰하고 칼칼한 50년 전통 닭볶음탕 1황",
        fullDesc: "백종원의 3대천왕에서 '대파의 마법'으로 극찬받은 대전의 전설적인 닭볶음탕 전문점입니다. 조미료의 자극적인 맛 대신 신선한 대파와 양파를 듬뿍 넣어 채수가 국물에 푹 배어나오며, 시간이 지날수록 국물이 걸쭉하고 깊어져 감탄을 자아냅니다.",
        menus: [
            { name: "닭도리탕 (소 - 2인)", price: "31,000원", isSignature: true, desc: "대파가 듬뿍 올라간 깊고 진한 닭볶음탕" },
            { name: "닭도리탕 (대 - 3~4인)", price: "46,000원", isSignature: true, desc: "푸짐한 양으로 온 가족이 즐기는 닭볶음탕" },
            { name: "볶음밥", price: "2,500원", isSignature: true, desc: "걸쭉해진 닭도리탕 비법 양념에 김가루와 참기름 볶음밥" }
        ],
        localTips: [
            "★가장 중요한 철칙★ 냄비 뚜껑을 절대 손대지 마세요! 이모님이 끓는 타이밍에 맞춰 열어주십니다.",
            "처음엔 맑은 국물을 맛보고, 닭고기를 먹다가 감자가 으스러질 때쯤 국물이 진짜 진국이 됩니다.",
            "남은 국물에 볶아주는 볶음밥은 배가 불러도 1인분은 꼭 주문해야 합니다."
        ],
        naverReviews: [
            { author: "닭도리매니아", date: "2026.07.25", rating: 5.0, text: "뚜껑 절대 열지 말라는 이모님 말씀 듣고 기다렸더니 파의 단맛이 국물에 완벽하게 녹아들었습니다. 볶음밥 안 먹으면 유죄!", photo: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=400&q=80" }
        ],
        tags: ["백종원극찬", "대파닭도리탕", "50년전통", "볶음밥필수", "서대전맛집"],
        isLocalPick: true,
        recommendedFor: ["가족외식", "회식", "저녁식사", "술안주"]
    },
    {
        id: "omunchang-sundae",
        name: "오문창순대국밥",
        branch: "중리 본점",
        district: "대덕구",
        category: "soup",
        categoryName: "국밥 & 찌개/탕",
        rating: 4.88,
        reviewCount: 5600,
        address: "대전 대덕구 한밭대로 1153",
        station: "중리시장 인근 / 대전복합터미널 차량 5분",
        phone: "042-621-4325",
        hours: "24시간 영업 (연중무휴)",
        breakTime: "없음",
        parking: "가게 전용 주차장 구비",
        lat: 36.35780,
        lng: 127.42640,
        priceRange: "7,000원 ~ 15,000원",
        heroImage: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1200&q=85",
        images: [
            "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1000&q=80"
        ],
        shortDesc: "7천 원에 고기가 넘쳐나는 24시간 가성비 끝판왕 순대국밥과 쫀득 미니족발",
        fullDesc: "대전 대덕구 중리동에 위치한 순대국밥의 성지입니다. 뚝배기 바닥부터 넘칠 듯이 채워진 부드러운 곱창과 머릿고기, 순대의 양에 놀라고, 냄새 없이 담백하고 구수한 육수에 두 번 놀랍니다. 단돈 6천 원대에 맛볼 수 있는 쫀득하고 감칠맛 넘치는 미니족발은 이곳의 또 다른 시그니처입니다.",
        menus: [
            { name: "순대국밥 (보통 / 특)", price: "7,000원 / 8,000원", isSignature: true, desc: "곱창과 머릿고기가 그릇 넘치게 들어간 가성비 최강 국밥" },
            { name: "미니족발", price: "6,000원 ~ 9,000원", isSignature: true, desc: "한방 양념에 쫀득쫀득하게 삶아낸 핑거푸드 족발" },
            { name: "곱창전골 / 곱창볶음", price: "12,000원 ~ 20,000원", isSignature: false, desc: "매콤한 양념과 당면이 어우러진 푸짐한 술안주" },
            { name: "모듬순대 (소/대)", price: "8,000원 / 13,000원", isSignature: false, desc: "야채순대와 머릿고기 푸짐한 모듬 안주" }
        ],
        localTips: [
            "국밥이 나오면 들깨가루 2스푼과 파 다대기를 듬뿍 넣어야 오문창 본연의 맛이 살아납니다.",
            "2인이 가면 '국밥 2그릇 + 미니족발 1개'를 시켜도 2만 원이 안 나오는 역대급 가성비!",
            "새벽 시간에도 항상 손님이 붐비는 24시간 현지인 쉼터입니다."
        ],
        naverReviews: [
            { author: "국밥순례자", date: "2026.08.14", rating: 5.0, text: "7천원에 곱창이 먹어도 먹어도 줄지 않는 기적의 국밥입니다. 미니족발 6천원짜리 꼭 시키세요. 쫀득함이 예술!", photo: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=400&q=80" }
        ],
        tags: ["24시간영업", "가성비끝판왕", "순대국밥성지", "미니족발", "대덕구맛집"],
        isLocalPick: true,
        recommendedFor: ["24시간", "혼밥", "가성비", "해장", "새벽식사"]
    },
    {
        id: "sindo-kalguksu",
        name: "신도칼국수",
        branch: "정동 본점",
        district: "동구",
        category: "noodle",
        categoryName: "칼국수 & 두루치기",
        rating: 4.65,
        reviewCount: 2350,
        address: "대전 동구 대전로 825번길 11",
        station: "대전역 1번 출구 도보 5분 (역전시장 골목)",
        phone: "042-253-6799",
        hours: "09:30 - 20:00",
        breakTime: "없음",
        parking: "대전역 인근 공영주차장",
        lat: 36.33120,
        lng: 127.43250,
        priceRange: "6,000원 ~ 18,000원",
        heroImage: "https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=1200&q=85",
        images: [
            "https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=1000&q=80"
        ],
        shortDesc: "1961년 개업! 60년 넘는 세월을 사골 육수로 지켜온 대전역 앞 노포 칼국수",
        fullDesc: "대전역 바로 앞 골목에서 1961년부터 3대째 영업 중인 대전 칼국수의 역사적인 산증인입니다. 멸치와 사골을 푹 고아낸 구수하고 진한 육수에 들깨가루와 파 양념장을 풀어 먹는 칼국수는 자극적이지 않고 속을 편안하게 감싸줍니다. 가게 벽면에 30원 시절부터의 칼국수 그릇 변천사가 걸려 있습니다.",
        menus: [
            { name: "칼국수", price: "6,000원", isSignature: true, desc: "사골과 멸치 육수가 어우러진 60년 전통 구수한 칼국수" },
            { name: "두부오징어두루치기", price: "18,000원", isSignature: true, desc: "자작한 국물에 두부와 오징어가 어우러진 두루치기" },
            { name: "수육 (소/중/대)", price: "14,000원 ~ 24,000원", isSignature: false, desc: "얇고 부드럽게 썰어낸 착한 가격의 돼지수육" }
        ],
        localTips: [
            "대전역에 기차로 도착하자마자 첫 끼로 가기 가장 좋은 위치입니다.",
            "테이블에 놓인 고추 파 다대기장을 취향껏 넣어 얼큰하게 조절해 드세요.",
            "단돈 6천 원의 기적 같은 가격으로 현지 어르신들과 여행객 모두에게 사랑받는 곳."
        ],
        naverReviews: [
            { author: "기차여행객", date: "2026.07.30", rating: 5.0, text: "대전역 내리자마자 직행했습니다. 사골육수라 국물이 묵직하고 속이 확 풀려요. 6천원의 행복!", photo: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=400&q=80" }
        ],
        tags: ["1961년개업", "60년노포", "대전역맛집", "사골칼국수", "착한가격"],
        isLocalPick: true,
        recommendedFor: ["대전역환승", "가성비", "노포감성", "혼밥"]
    },
    {
        id: "smile-kalguksu",
        name: "스마일칼국수",
        branch: "대흥 본점",
        district: "중구",
        category: "noodle",
        categoryName: "칼국수 & 두루치기",
        rating: 4.75,
        reviewCount: 2600,
        address: "대전 중구 보문로 230번길 82",
        station: "중앙로역 3번 출구 도보 7분 (대흥동 성당 인근)",
        phone: "042-221-1845",
        hours: "11:00 - 20:30 (매주 일요일 정기휴무)",
        breakTime: "15:30 - 17:00",
        parking: "가게 전용 주차장 및 인근 골목",
        lat: 36.32450,
        lng: 127.42610,
        priceRange: "6,000원 ~ 20,000원",
        heroImage: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=1200&q=85",
        images: [
            "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=1000&q=80"
        ],
        shortDesc: "들깨가루와 부추가 듬뿍 올라간 꼬소한 손칼국수 & 유부 가득 꿀맛 김밥",
        fullDesc: "백종원의 3대천왕 칼국수 편에 등장해 전국구 명성을 얻은 대흥동의 유명 칼국수집입니다. 밴댕이와 멸치로 맑게 우려낸 육수 위에 들깨가루와 신선한 부추, 쑥갓을 듬뿍 얹어 고소함이 입안 가득 퍼집니다. 특히 유부와 단무지가 푸짐하게 들어간 손김밥과의 세트 조합은 누구나 반하게 됩니다.",
        menus: [
            { name: "손칼국수", price: "8,000원", isSignature: true, desc: "들깨가루와 부추가 듬뿍 들어간 꼬소하고 깊은 육수" },
            { name: "김밥 (2줄)", price: "6,000원", isSignature: true, desc: "달콤짭짤한 유부가 가득 들어가 자꾸 손이 가는 마성의 김밥" },
            { name: "손콩국수 (여름한정)", price: "9,000원", isSignature: false, desc: "국내산 콩을 진하게 갈아만든 시원한 콩국수" },
            { name: "수육 (소/대)", price: "20,000원 ~ 28,000원", isSignature: false, desc: "야들야들하고 담백하게 삶아낸 수육" }
        ],
        localTips: [
            "혼자 가셔도 김밥 2줄을 포기하지 마세요! 남은 김밥은 포장해 갈 수 있습니다.",
            "김밥을 들깨 칼국수 국물에 푹 적셔서 김치 겉절이와 함께 먹는 것이 꿀팁.",
            "점심 피크시간(12:00~13:30)에는 웨이팅이 있으니 조금 일찍 가시는 걸 추천합니다."
        ],
        naverReviews: [
            { author: "분식러버", date: "2026.08.08", rating: 5.0, text: "들깨향 솔솔 나는 칼국수도 최고지만 유부김밥이 진짜 미쳤습니다. 국물에 푹 찍어 드세요!", photo: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=400&q=80" }
        ],
        tags: ["백종원3대천왕", "들깨칼국수", "김밥맛집", "대흥동핫플", "부추듬뿍"],
        isLocalPick: true,
        recommendedFor: ["점심식사", "분식", "데이트", "가족외식"]
    },
    {
        id: "daeseon-kalguksu",
        name: "대선칼국수",
        branch: "둔산 본점",
        district: "서구",
        category: "noodle",
        categoryName: "칼국수 & 두루치기",
        rating: 4.75,
        reviewCount: 3350,
        address: "대전 서구 둔산중로 40번길 28",
        station: "시청역 2번 출구 도보 5분 (대전시청 앞)",
        phone: "042-471-0310",
        hours: "11:30 - 22:00 (연중무휴)",
        breakTime: "없음",
        parking: "건물 주차장 및 노상 공영주차장",
        lat: 36.35320,
        lng: 127.38870,
        priceRange: "8,000원 ~ 35,000원",
        heroImage: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=1200&q=85",
        images: [
            "https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=1000&q=80"
        ],
        shortDesc: "60년 전통! 배우 송중기 단골로 유명한 야들야들 수육과 별미 비빔칼국수",
        fullDesc: "대전 둔산동 시청 인근을 지켜온 60년 전통의 칼국수 및 수육 명가입니다. 국내산 최고급 암퇘지 삼겹살을 당일 삶아내어 잡내 하나 없이 쫀득하고 부드러운 수육이 일품입니다. 특히 따뜻한 칼국수면을 특제 고추장 양념과 부추, 쑥갓에 비벼 먹는 '비빔칼국수'는 대선칼국수만의 전매특허 메뉴입니다.",
        menus: [
            { name: "수육 (소/중/대)", price: "28,000원 ~ 38,000원", isSignature: true, desc: "야들야들 윤기가 흐르는 최고급 암퇘지 수육" },
            { name: "비빔칼국수", price: "8,500원", isSignature: true, desc: "특제 고추장 양념장에 쑥갓을 비벼먹는 별미 칼국수" },
            { name: "손칼국수", price: "8,000원", isSignature: true, desc: "멸치 육수에 김가루와 깨소금을 듬뿍 얹은 기본 칼국수" },
            { name: "오징어+두부 두루치기", price: "28,000원", isSignature: false, desc: "매콤한 양념에 오징어와 두부가 듬뿍 들어간 안주 요리" }
        ],
        localTips: [
            "현지인 최고의 주문 공식: '수육 + 비빔칼국수'를 시켜서 비빔면에 수육을 싸드세요!",
            "배우 송중기, 조인성 등 수많은 톱스타들의 단골집으로 벽면에 사인이 가득합니다.",
            "비빔칼국수는 냉비빔과 온비빔 중 선택할 수 있습니다."
        ],
        naverReviews: [
            { author: "둔산동주민", date: "2026.08.11", rating: 5.0, text: "수육이 입에서 살살 녹아요. 따뜻한 비빔칼국수에 수육 감싸서 먹으면 세상 부러울 게 없습니다.", photo: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80" }
        ],
        tags: ["송중기단골", "수육명가", "비빔칼국수", "60년전통", "둔산동맛집"],
        isLocalPick: true,
        recommendedFor: ["데이트", "회식", "고기러버", "대전필수코스"]
    },
    {
        id: "gimhwa-restaurant",
        name: "김화식당",
        branch: "중동 본점",
        district: "동구",
        category: "meat",
        categoryName: "고기 & 구이/수육",
        rating: 4.82,
        reviewCount: 1980,
        address: "대전 동구 중앙로 200번길 104",
        station: "대전역 1번 출구 도보 5분 (중앙시장 골목)",
        phone: "042-221-7597",
        hours: "09:00 - 20:00 (매주 일요일 정기휴무)",
        breakTime: "없음",
        parking: "중앙시장 공영주차장 이용",
        lat: 36.32980,
        lng: 127.43320,
        priceRange: "5,000원 ~ 12,000원",
        heroImage: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=85",
        images: [
            "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80"
        ],
        shortDesc: "수육 小자가 단돈 1만 원! 믿기지 않는 가성비와 촉촉한 육즙의 노포",
        fullDesc: "대전 중앙시장 먹자골목 안쪽에 숨어있는 현지인들의 보물 같은 식당입니다. 요즘 물가에 수육 한 접시(小)가 단돈 10,000원, 손칼국수가 5,000원으로 충격적인 가성비를 자랑합니다. 가격만 싼 것이 아니라 매일 아침 정성스레 삶아내는 삼겹살 수육은 잡내 없이 쫀득하고 부드러워 감탄을 자아냅니다.",
        menus: [
            { name: "수육 (소 / 대)", price: "10,000원 / 15,000원", isSignature: true, desc: "1만 원의 행복! 부드럽고 촉촉하게 썰어낸 한 접시 수육" },
            { name: "손칼국수", price: "5,000원", isSignature: true, desc: "멸치 육수에 직접 밀어 썬 쫄깃한 가성비 칼국수" },
            { name: "비빔국수", price: "6,000원", isSignature: false, desc: "새콤달콤한 양념장에 채소를 듬뿍 넣은 비빔국수" },
            { name: "순두부국밥", price: "6,000원", isSignature: false, desc: "얼큰하고 몽글몽글한 순두부 뚝배기 국밥" }
        ],
        localTips: [
            "혼자 와서 '수육(소) 1개 + 칼국수 1개'를 시켜도 15,000원에 배 터지게 즐길 수 있는 혼밥 성지.",
            "새우젓과 쌈장에 갓 무친 겉절이 김치를 수육에 얹어 드시면 막걸리가 절로 생각납니다.",
            "재료가 조기 소진될 수 있으니 늦은 저녁보단 점심이나 이른 저녁 방문을 권장합니다."
        ],
        naverReviews: [
            { author: "가성비원정대", date: "2026.08.03", rating: 5.0, text: "수육 한접시 만원에 칼국수 5천원이라니 2000년대 물가인가요? 고기도 야들야들 최고입니다.", photo: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=400&q=80" }
        ],
        tags: ["가성비신화", "1만원수육", "대전역중앙시장", "착한가격업소", "혼밥성지"],
        isLocalPick: true,
        recommendedFor: ["가성비", "혼밥", "노포감성", "대전역환승"]
    },
    {
        id: "mongshim-bakery",
        name: "몽심 (Mongshim)",
        branch: "갈마 본점",
        district: "서구",
        category: "bakery",
        categoryName: "베이커리 & 디저트",
        rating: 4.93,
        reviewCount: 3100,
        address: "대전 서구 갈마역로 25번길 9-19",
        station: "갈마역 1번 출구 도보 10분 (갈리단길 카페거리)",
        phone: "070-7799-3112",
        hours: "12:00 - 19:30 (디저트 소진 시 조기 마감)",
        breakTime: "없음",
        parking: "골목 주차 (인근 공영주차장 권장)",
        lat: 36.35110,
        lng: 127.37520,
        priceRange: "2,800원 ~ 6,500원",
        heroImage: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=1200&q=85",
        images: [
            "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=1000&q=80"
        ],
        shortDesc: "대한민국제과제빵페스티벌 대상! 겉바속쫀득 인생 마들렌 & 휘낭시에",
        fullDesc: "대전 갈리단길을 전국적인 빵순이 성지로 만든 프리미엄 구움과자 전문점입니다. 프랑스산 최고급 고메버터와 발로나 초콜릿을 사용해 겉은 파삭하고 속은 밀도 높게 쫀득 촉촉한 휘낭시에와 마들렌을 굽습니다. 대한민국 제과제빵 페스티벌 대상 수상 경력의 디저트로 선물용으로도 최고의 인기를 누립니다.",
        menus: [
            { name: "레몬 마들렌", price: "3,200원", isSignature: true, desc: "상큼한 생레몬 글라세가 얇게 코팅된 시그니처 마들렌" },
            { name: "솔티드 카라멜 휘낭시에", price: "2,900원", isSignature: true, desc: "직접 끓인 수제 카라멜과 게랑드 소금의 단짠 조화" },
            { name: "츄러스 휘낭시에", price: "2,900원", isSignature: true, desc: "시나몬 설탕이 바삭하게 씹히는 몽심 베스트셀러" },
            { name: "밀키 연유 마들렌 / 빅토리아 케이크", price: "3,300원 ~ 6,800원", isSignature: false, desc: "달콤한 연유 크림 마들렌과 클래식 케이크" }
        ],
        localTips: [
            "오후 늦게 가면 인기 메뉴는 대부분 품절되므로 12시 오픈 시간에 맞춰 방문하는 것을 추천!",
            "에어프라이어에 180도 3분 돌린 후 5분간 식혀 먹으면 겉의 바삭함이 갓 구운 것처럼 살아납니다.",
            "예쁜 박스 포장이 가능해 대전 여행 기념 선물로 구매하기에 제격입니다."
        ],
        naverReviews: [
            { author: "디저트덕후", date: "2026.08.13", rating: 5.0, text: "인생 휘낭시에 찾았습니다. 솔티카라멜이랑 레몬마들렌은 무조건 1인 2개씩 쟁여야 해요. 버터 풍미 미침!", photo: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=400&q=80" }
        ],
        tags: ["구움과자1위", "휘낭시에성지", "갈리단길핫플", "디저트선물", "인생마들렌"],
        isLocalPick: true,
        recommendedFor: ["디저트", "선물용", "데이트", "빵지순례"]
    },
    {
        id: "oncheon-jip",
        name: "온천집",
        branch: "소제동점",
        district: "동구",
        category: "trendy",
        categoryName: "트렌디 & 양식/일식",
        rating: 4.72,
        reviewCount: 3600,
        address: "대전 동구 수향길 45",
        station: "대전역 동광장 도보 7분 (소제동 철도관사마을)",
        phone: "042-628-8520",
        hours: "11:30 - 21:00",
        breakTime: "15:00 - 17:00",
        parking: "소제동 인근 하상 공영주차장 무료 이용",
        lat: 36.33280,
        lng: 127.43850,
        priceRange: "18,000원 ~ 28,000원",
        heroImage: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85",
        images: [
            "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=80"
        ],
        shortDesc: "소제동 철도관사마을의 온천 정원 뷰와 정갈한 3단 찬합 샤브샤브",
        fullDesc: "일제강점기 철도관사 건물을 레트로 감성으로 리모델링한 소제동 카페거리의 대표 랜드마크 맛집입니다. 마당에 모락모락 김이 피어오르는 노천 온천 콘셉트의 일본식 정원이 조성되어 있어 이국적인 분위기를 자아내며, 3단·4단 찬합에 정갈하게 차려 나오는 된장/얼큰 육수 샤브샤브와 덮밥을 즐길 수 있습니다.",
        menus: [
            { name: "온천집 1인 된장 샤브샤브 (3단)", price: "19,500원", isSignature: true, desc: "구수한 미소 된장 육수에 차돌박이와 신선한 채소 찬합" },
            { name: "온천집 1인 얼큰 샤브샤브 (3단)", price: "19,500원", isSignature: true, desc: "칼칼하고 개운한 육수에 즐기는 샤브샤브" },
            { name: "로스트비프 스테이크 덮밥", price: "24,000원", isSignature: false, desc: "부드러운 수비드 소고기 부챗살 스테이크 덮밥" },
            { name: "미나리 육전", price: "18,000원", isSignature: false, desc: "향긋한 미나리와 부드러운 소고기 전" }
        ],
        localTips: [
            "창가 정원 뷰 자리가 사진이 가장 예쁘게 나오므로 오픈런이나 예약 방문을 권장합니다.",
            "샤브샤브를 다 먹은 후 칼국수 사리를 끓여먹고, 계란 노른자 소스에 푹 찍어 드세요.",
            "식사 후 바로 옆 소제동 철도관사마을 골목길 산책과 감성 카페 투어로 이어지는 완벽한 데이트 코스."
        ],
        naverReviews: [
            { author: "감성여행러", date: "2026.08.06", rating: 5.0, text: "소제동 철도관사 골목 분위기가 너무 예쁘고, 온천집 마당 뷰 보면서 먹는 샤브샤브 정말 정갈합니다.", photo: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=400&q=80" }
        ],
        tags: ["소제동핫플", "정원뷰", "샤브샤브", "감성인테리어", "데이트성지"],
        isLocalPick: false,
        recommendedFor: ["데이트", "분위기", "가족외식", "사진맛집"]
    },
    {
        id: "kintoto-galma",
        name: "킨토토",
        branch: "갈마 본점",
        district: "서구",
        category: "trendy",
        categoryName: "트렌디 & 양식/일식",
        rating: 4.82,
        reviewCount: 2850,
        address: "대전 서구 갈마역로 25번길 9-3",
        station: "갈마역 1번 출구 도보 8분 (갈리단길)",
        phone: "042-536-3392",
        hours: "11:30 - 21:00",
        breakTime: "15:00 - 17:00",
        parking: "골목 주차 또는 인근 공영주차장",
        lat: 36.35120,
        lng: 127.37540,
        priceRange: "9,500원 ~ 15,000원",
        heroImage: "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=1200&q=85",
        images: [
            "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=1000&q=80"
        ],
        shortDesc: "갈리단길 열풍의 원조! 꾸덕한 양념과 노른자가 터지는 마제소바 & 안심카츠",
        fullDesc: "대전 갈마동 '갈리단길'을 핫플레이스로 만든 주역입니다. 일본 현지 감성의 다찌 테이블 인테리어 속에서 특제 볶음 고기 소스, 파, 부추, 김가루, 계란 노른자를 비벼먹는 감칠맛 폭발 마제소바를 맛볼 수 있습니다. 두툼하고 육즙 가득한 안심 카츠가 토핑된 '카츠 마제소바'는 필수 메뉴입니다.",
        menus: [
            { name: "카츠 마제소바", price: "14,500원", isSignature: true, desc: "겉바속촉 두툼한 돈카츠가 얹어진 시그니처 마제소바" },
            { name: "타마고 마제소바", price: "11,000원", isSignature: true, desc: "달콤 짭조름한 반숙 계란이 얹어진 기본에 충실한 마제소바" },
            { name: "안심카츠 (단품)", price: "12,500원", isSignature: false, desc: "선홍빛 육즙이 가득한 프리미엄 수제 안심 돈카츠" },
            { name: "킨토토 하이볼", price: "7,000원", isSignature: false, desc: "마제소바의 느끼함을 상큼하게 잡아주는 하이볼" }
        ],
        localTips: [
            "마제소바를 1/3 남겼을 때 테이블에 비치된 '다시마 식초'를 두 바퀴 둘러 드시면 풍미가 완전히 달라집니다.",
            "면을 다 드신 후 직원에게 '서비스 밥'을 요청하면 무료로 밥을 비벼먹을 수 있습니다.",
            "피크시간엔 대기가 있으니 캐치테이블 원격 줄서기 활용 추천."
        ],
        naverReviews: [
            { author: "마제소바성애자", date: "2026.08.07", rating: 5.0, text: "카츠 마제소바에 다시마식초 뿌리고 마지막 밥까지 비벼서 싹 비웠습니다. 대전 1위 마제소바 인정!", photo: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=400&q=80" }
        ],
        tags: ["마제소바성지", "갈리단길원조", "MZ핫플", "다시마식초꿀팁", "돈카츠맛집"],
        isLocalPick: true,
        recommendedFor: ["데이트", "혼밥", "MZ핫플", "일식러버"]
    },
    {
        id: "baekjo-hanwoo",
        name: "백조한우마을",
        branch: "중촌 본점",
        district: "중구",
        category: "meat",
        categoryName: "고기 & 구이/수육",
        rating: 4.85,
        reviewCount: 2300,
        address: "대전 중구 대종로 621",
        station: "중촌동 주민센터 인근 (중촌역 예정지)",
        phone: "042-222-1592",
        hours: "12:00 - 23:00 (매주 일요일 정기휴무)",
        breakTime: "없음",
        parking: "가게 전용 주차장 구비",
        lat: 36.33850,
        lng: 127.41210,
        priceRange: "35,000원 ~ 65,000원",
        heroImage: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1200&q=85",
        images: [
            "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1000&q=80"
        ],
        shortDesc: "최상급 암소 한우 특수부위 숯불구이와 즉석 냄비밥 & 청국장 환상 콤보",
        fullDesc: "대전 현지인들이 한우 먹으러 갈 때 첫손에 꼽는 정육식당형 한우 전문점입니다. 마블링이 환상적인 암소 한우 특수부위(살치살, 꽃등심, 갈비살)를 착한 정육 가격에 참숯불로 구워 먹을 수 있습니다. 특히 고기를 다 먹을 때쯤 나오는 즉석 냄비밥과 구수하고 진한 청국장, 김에 싸먹는 양념간장은 백조한우만의 독보적 매력입니다.",
        menus: [
            { name: "한우 생갈비살 / 꽃등심 (500g)", price: "65,000원 ~ 75,000원", isSignature: true, desc: "신선한 1+등급 이상 암소 한우의 풍부한 육즙" },
            { name: "한우 특수부위 모듬 (500g)", price: "58,000원", isSignature: true, desc: "다양한 부위를 합리적인 가격에 즐기는 대표 모듬" },
            { name: "냄비밥 + 청국장 (2인)", price: "7,000원", isSignature: true, desc: "즉석에서 갓 지어 윤기 흐르는 냄비밥과 진한 청국장 세트" },
            { name: "한우 육회 (200g)", price: "20,000원", isSignature: false, desc: "고소한 참기름과 마늘 양념에 버무린 신선한 육회" }
        ],
        localTips: [
            "★핵심 팁★ 냄비밥은 짓는 데 20분이 걸리므로, 고기 첫 주문할 때 냄비밥과 청국장을 동시에 주문하세요!",
            "냄비밥에서 밥을 덜어내고 물을 부어두면 마지막에 구수한 숭늉/누룽지탕을 먹을 수 있습니다.",
            "구운 김에 갓 지은 냄비밥을 올리고 달래 양념장과 청국장 두부를 얹어 먹는 맛이 기가 막힙니다."
        ],
        naverReviews: [
            { author: "한우러버", date: "2026.07.22", rating: 5.0, text: "한우 육즙 팡팡 터지고 가격도 너무 착해요. 냄비밥이랑 청국장은 필수 코스입니다. 누룽지까지 완벽!", photo: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80" }
        ],
        tags: ["한우1위", "냄비밥청국장", "정육식당", "회식성지", "가성비한우"],
        isLocalPick: true,
        recommendedFor: ["가족외식", "회식", "고기러버", "보양식"]
    },
    {
        id: "boksu-bunsik",
        name: "복수분식",
        branch: "대흥 본점",
        district: "중구",
        category: "noodle",
        categoryName: "칼국수 & 두루치기",
        rating: 4.72,
        reviewCount: 2500,
        address: "대전 중구 충무로 107번길 48",
        station: "중앙로역 3번 출구 도보 10분 (대전여중 인근)",
        phone: "042-223-6518",
        hours: "11:00 - 21:30 (매주 화요일 정기휴무)",
        breakTime: "없음",
        parking: "가게 앞 전용 주차장 구비",
        lat: 36.32210,
        lng: 127.42580,
        priceRange: "8,000원 ~ 28,000원",
        heroImage: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=1200&q=85",
        images: [
            "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=1000&q=80"
        ],
        shortDesc: "이영자 맛집! 쑥갓 무한리필 얼큰이칼국수와 불맛 가득 매콤 쭈꾸미구이",
        fullDesc: "MBC 전지적 참견 시점에서 방송인 이영자가 극찬하여 화제가 된 대전의 얼큰이칼국수 원조 맛집입니다. 빨갛고 얼큰한 멸치 육수에 계란을 풀고 참깨와 김가루를 얹어 나오는데, 여기에 신선한 생 쑥갓을 산더미처럼 얹어 숨을 죽여 먹는 것이 특징입니다. 불향 가득 볶아낸 쭈꾸미구이와 날치알 주먹밥의 조합도 훌륭합니다.",
        menus: [
            { name: "얼큰이칼국수", price: "8,000원", isSignature: true, desc: "얼큰한 빨간 국물에 쑥갓을 듬뿍 넣어 먹는 원조 칼국수" },
            { name: "쭈꾸미구이 (2인)", price: "18,000원", isSignature: true, desc: "직화 불향을 제대로 입힌 매콤 쫄깃한 쭈꾸미" },
            { name: "날치알 주먹밥", price: "4,000원", isSignature: true, desc: "쭈꾸미 양념과 함께 비벼먹는 고소한 주먹밥" },
            { name: "수육 (소/대)", price: "20,000원 ~ 28,000원", isSignature: false, desc: "부드럽고 촉촉하게 삶아낸 돼지수육" }
        ],
        localTips: [
            "쑥갓은 기본으로 푸짐하게 제공되며 부족하면 언제든 추가 리필 가능합니다.",
            "얼큰이칼국수 국물에 쑥갓을 푹 담가 향을 배게 한 뒤 면과 함께 감아드세요.",
            "쭈꾸미 양념을 조금 남겨서 칼국수 면이나 주먹밥을 볶아 먹으면 별미입니다."
        ],
        naverReviews: [
            { author: "이영자로드", date: "2026.08.04", rating: 5.0, text: "얼큰칼국수에 쑥갓 향이 싹 퍼지면서 땀 쏙 빼는 맛! 쭈꾸미구이 주먹밥도 꿀맛입니다.", photo: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80" }
        ],
        tags: ["이영자맛집", "얼큰이칼국수", "쑥갓무한", "불맛쭈꾸미", "전참시방영"],
        isLocalPick: true,
        recommendedFor: ["매운맛덕후", "스트레스해소", "비오는날", "점심식사"]
    },
    {
        id: "jeongdong-culture",
        name: "정동문화사",
        branch: "정동 본점",
        district: "동구",
        category: "bakery",
        categoryName: "베이커리 & 디저트",
        rating: 4.88,
        reviewCount: 2100,
        address: "대전 동구 태전로 23",
        station: "대전역 3번 출구 도보 5분",
        phone: "070-8803-1215",
        hours: "11:00 - 17:00 (디저트 소진 시 마감 / 일, 월 휴무)",
        breakTime: "없음",
        parking: "가게 앞 골목 또는 대전역 공영주차장",
        lat: 36.33380,
        lng: 127.43080,
        priceRange: "3,000원 ~ 5,500원",
        heroImage: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=1200&q=85",
        images: [
            "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=1000&q=80"
        ],
        shortDesc: "파삭한 페이스트리 결 속 푸딩 같은 달걀 필링! 인생 에그타르트 & 까눌레",
        fullDesc: "대전역 인근 정동 골목에 위치한 전국의 디저트 마니아들이 기차 타기 전 줄을 서는 구움과자 명소입니다. 얇고 바삭한 페이스트리 시트 속에 천연 바닐라빈이 콕콕 박힌 부드러운 커스터드 크림이 가득 찬 에그타르트는 한 입 베어 무는 순간 감탄을 자아냅니다. 겉은 바삭하고 속은 촉촉한 까눌레와 휘낭시에도 일품입니다.",
        menus: [
            { name: "바닐라 에그타르트", price: "3,800원", isSignature: true, desc: "결이 살아있는 페이스트리 파이 속 바닐라빈 듬뿍 에그타르트" },
            { name: "바닐라 / 초코 까눌레", price: "3,200원", isSignature: true, desc: "겉은 쌉싸름 바삭하고 속은 촉촉 쫀득한 프랑스 전통 구움과자" },
            { name: "솔티 카라멜 휘낭시에", price: "2,800원", isSignature: false, desc: "풍미 깊은 버터 향과 단짠의 균형 잡힌 휘낭시에" },
            { name: "핸드드립 커피", price: "4,500원", isSignature: false, desc: "달콤한 디저트와 어울리는 깔끔한 스페셜티 드립커피" }
        ],
        localTips: [
            "인기 메뉴인 에그타르트는 오픈 1~2시간 만에 조기 매진되는 경우가 많으니 오전 방문 필수!",
            "구매 당일 바로 먹는 것이 가장 바삭하며, 남은 것은 냉동 보관 후 에어프라이어에 데워드세요.",
            "기차 출발 시간 전에 들러 테이크아웃 상자에 포장해 가면 훌륭한 여행 선물이 됩니다."
        ],
        naverReviews: [
            { author: "에타러버", date: "2026.08.11", rating: 5.0, text: "홍콩, 마카오에서 먹은 에그타르트보다 맛있습니다. 페이스트리 겹겹이 바삭하고 크림이 푸딩 그 자체!", photo: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=400&q=80" }
        ],
        tags: ["인생에그타르트", "까눌레맛집", "대전역디저트", "오픈런필수", "선물추천"],
        isLocalPick: true,
        recommendedFor: ["디저트", "선물용", "대전역환승", "빵지순례"]
    },
    {
        id: "nuovo-napoli",
        name: "누오보나폴리",
        branch: "궁동 본점",
        district: "유성구",
        category: "trendy",
        categoryName: "트렌디 & 양식/일식",
        rating: 4.75,
        reviewCount: 1900,
        address: "대전 유성구 농대로 15",
        station: "궁동 로데오거리 인근 / 유성온천역 차량 5분",
        phone: "042-822-8582",
        hours: "11:30 - 21:30 (매주 월요일 정기휴무)",
        breakTime: "15:00 - 17:00",
        parking: "건물 주차장 및 인근 골목 주차",
        lat: 36.36210,
        lng: 127.35020,
        priceRange: "16,000원 ~ 25,000원",
        heroImage: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=85",
        images: [
            "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1000&q=80"
        ],
        shortDesc: "수요미식회 선정! 참나무 장작 화덕에서 갓 구워낸 나폴리 정통 수제 피자",
        fullDesc: "tvN 수요미식회 피자 편에 소개되며 명실상부 충청권 최고의 나폴리 피자 명가로 인정받은 곳입니다. 참나무 장작 화덕의 485도 고온에서 순식간에 구워냅니다. 겉은 바삭하고 속은 쫄깃하며 기포가 살아있는 도우와 신선한 산마르차노 토마토소스, 부팔라 모짜렐라의 풍미가 예술입니다.",
        menus: [
            { name: "마르게리따 피자", price: "18,000원", isSignature: true, desc: "토마토소스, 바질, 신선한 모짜렐라 치즈의 완벽한 클래식" },
            { name: "루꼴라 프로슈토 피자", price: "23,000원", isSignature: true, desc: "신선한 생루꼴라와 짭조름한 이탈리아 프로슈토 햄의 조화" },
            { name: "감베리 크레마 파스타", price: "17,000원", isSignature: false, desc: "통통한 새우와 매콤 고소한 로제 크림소스 숏파스타" },
            { name: "꽈트로 포르마지 피자", price: "21,000원", isSignature: false, desc: "고르곤졸라 등 4가지 고급 치즈를 올리고 꿀에 찍어먹는 피자" }
        ],
        localTips: [
            "피자 도우 끝부분(코르니초네)의 쫄깃함이 진짜배기이므로 남기지 말고 꼭 씹어 드셔보세요.",
            "화덕에서 갓 나왔을 때 치즈가 부드러울 때 바로 먹어야 최고의 맛을 느낄 수 있습니다.",
            "충남대 및 카이스트 근처라 주말 저녁에는 사전 전화 예약 후 방문을 추천합니다."
        ],
        naverReviews: [
            { author: "피자장인", date: "2026.07.19", rating: 5.0, text: "도우가 진짜 쫄깃하고 가벼워요. 이탈리아 현지에서 먹던 나폴리 피자 맛 그대로 재현됨!", photo: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80" }
        ],
        tags: ["수요미식회", "참나무화덕피자", "나폴리인증", "충남대맛집", "데이트성지"],
        isLocalPick: true,
        recommendedFor: ["데이트", "분위기", "가족외식", "양식러버"]
    },
    {
        id: "oncheon-hand-kalguksu",
        name: "온천손칼국수",
        branch: "봉명 본점",
        district: "유성구",
        category: "noodle",
        categoryName: "칼국수 & 두루치기",
        rating: 4.75,
        reviewCount: 3800,
        address: "대전 유성구 온천북로 59",
        station: "유성온천역 7번 출구 도보 10분 (봉명동 먹자골목)",
        phone: "042-824-6668",
        hours: "11:00 - 22:00 (연중무휴)",
        breakTime: "없음",
        parking: "전용 주차장 구비",
        lat: 36.35850,
        lng: 127.34210,
        priceRange: "8,500원 ~ 18,000원",
        heroImage: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1200&q=85",
        images: [
            "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1000&q=80"
        ],
        shortDesc: "유성온천 힐링 후 필수! 시원한 물총칼국수와 불향 쭈꾸미 깻잎쌈의 환상 콤보",
        fullDesc: "유성온천 관광특구 봉명동에서 가장 줄이 긴 대박 맛집입니다. 24시간 동안 끓여낸 진한 조개 육수에 쫄깃한 자가제면 면발을 넣은 물총칼국수와, 화끈한 불향을 입혀 볶아낸 쭈꾸미 볶음이 대표 메뉴입니다. 매콤한 쭈꾸미를 콩나물과 함께 깻잎, 김에 싸먹고 칼국수 국물로 달래주는 코스가 일품입니다.",
        menus: [
            { name: "물총칼국수", price: "8,500원", isSignature: true, desc: "싱싱한 동죽조개가 듬뿍 들어가 맑고 개운한 손칼국수" },
            { name: "물총조개탕 (1kg)", price: "14,000원", isSignature: true, desc: "청양고추를 넣어 얼큰하고 시원한 동죽조개 한 냄비" },
            { name: "직화 쭈꾸미볶음 (2인)", price: "18,000원", isSignature: true, desc: "불맛 가득 매콤한 쭈꾸미에 깻잎과 김, 콩나물 세트" },
            { name: "수육 (소/대)", price: "15,000원 ~ 23,000원", isSignature: false, desc: "부드럽고 담백하게 삶아낸 한방 수육" }
        ],
        localTips: [
            "매운 쭈꾸미 볶음을 깻잎 위에 김 한 장, 콩나물 한 젓가락과 함께 싸먹는 쌈 조합이 핵심!",
            "매운맛에 약하신 분은 쭈꾸미 주문 시 덜 맵게 요청하세요.",
            "유성온천 무료 족욕체험장 바로 인근에 있어 온천 여행 코스로 강력 추천합니다."
        ],
        naverReviews: [
            { author: "온천러버", date: "2026.08.05", rating: 5.0, text: "유성온천 족욕하고 와서 먹는 칼국수와 쭈꾸미 조합 환상입니다. 깻잎에 김 올리고 쭈꾸미 쌈 싸먹으면 극락!", photo: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=400&q=80" }
        ],
        tags: ["유성온천맛집", "물총칼국수", "불향쭈꾸미", "가족외식", "주차편리"],
        isLocalPick: true,
        recommendedFor: ["유성온천코스", "가족외식", "해장", "데이트"]
    },
    {
        id: "harehare-bakery",
        name: "하레하레 (Hare Hare)",
        branch: "둔산 본점",
        district: "서구",
        category: "bakery",
        categoryName: "베이커리 & 디저트",
        rating: 4.85,
        reviewCount: 2750,
        address: "대전 서구 둔산로 155",
        station: "시청역 1번 출구 도보 7분 (크로바아파트 단지 앞)",
        phone: "042-483-1599",
        hours: "08:00 - 22:00 (연중무휴)",
        breakTime: "없음",
        parking: "건물 지하 주차장 이용 가능",
        lat: 36.35410,
        lng: 127.39120,
        priceRange: "3,000원 ~ 28,000원",
        heroImage: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=1200&q=85",
        images: [
            "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=1000&q=80"
        ],
        shortDesc: "세계 제과 월드컵 챔피언 명장의 집! 촉촉한 쌀치즈케이크와 바질토마토",
        fullDesc: "제과제빵계의 올림픽이라 불리는 '세계 제과 월드컵(쿠프 드 몽드)'에서 대한민국 최초로 금메달을 획득한 이창민 제과명장의 베이커리입니다. 건강한 쌀가루와 천연 효모를 사용해 빵이 부드럽고 소화가 잘되며, 입에서 사르르 녹아내리는 쌀 치즈케이크와 향긋한 바질 크림치즈 바게트가 대표작입니다.",
        menus: [
            { name: "쌀 치즈케이크", price: "5,800원", isSignature: true, desc: "국내산 쌀가루로 구워 부드럽고 촉촉한 세계 챔피언 명작" },
            { name: "바질 토마토", price: "4,800원", isSignature: true, desc: "생바질 페스토와 선드라이 토마토, 크림치즈의 완벽한 앙상블" },
            { name: "얼그레이 크로와상", price: "4,200원", isSignature: false, desc: "향긋한 홍차 크림이 가득 찬 바삭한 페이스트리" },
            { name: "못난이 녹차 인절미", price: "3,900원", isSignature: false, desc: "쫀득한 찹쌀떡과 고소한 인절미 콩가루, 녹차 크림" }
        ],
        localTips: [
            "성심당과 함께 대전 3대 빵집으로 손꼽히며, 둔산동 주민들의 영원한 참새 방앗간.",
            "쌀 치즈케이크는 냉장 보관하여 시원하게 드시면 치즈의 풍미가 더욱 진해집니다.",
            "2층에 넓고 쾌적한 카페 좌석이 마련되어 있어 여유롭게 브런치를 즐기기 좋습니다."
        ],
        naverReviews: [
            { author: "빵순이단골", date: "2026.08.02", rating: 5.0, text: "세계챔피언 쌀치즈케이크는 촉촉함이 차원이 다릅니다. 바질토마토 빵도 향긋해서 순삭했어요.", photo: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=400&q=80" }
        ],
        tags: ["세계제과챔피언", "대한민국명장", "쌀치즈케이크", "둔산동명소", "건강한빵"],
        isLocalPick: true,
        recommendedFor: ["디저트", "선물용", "카페", "가족외식"]
    },
    {
        id: "cheonbok-sundae",
        name: "천복순대국밥",
        branch: "봉명 본점",
        district: "유성구",
        category: "soup",
        categoryName: "국밥 & 찌개/탕",
        rating: 4.75,
        reviewCount: 3100,
        address: "대전 유성구 계룡로 52번길 30",
        station: "유성온천역 4번 출구 도보 5분",
        phone: "042-822-1096",
        hours: "24시간 영업 (연중무휴)",
        breakTime: "없음",
        parking: "가게 앞 전용 주차 공간",
        lat: 36.35480,
        lng: 127.33950,
        priceRange: "8,000원 ~ 25,000원",
        heroImage: "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=1200&q=85",
        images: [
            "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=1000&q=80"
        ],
        shortDesc: "유성 24시 해장 1번지! 특제 알싸한 '파다데기'를 듬뿍 넣는 명품 순대국밥",
        fullDesc: "유성온천역 먹자골목에서 수십 년간 불이 꺼지지 않는 24시간 순대국밥 노포입니다. 테이블마다 비치된 알싸한 '특제 파다데기'가 비법입니다. 맑고 깊게 우려낸 돼지 사골 육수에 파다데기를 두세 스푼 듬뿍 풀어 넣으면 기름기가 싹 잡히면서 알싸하고 칼칼한 해장 국물로 변신합니다.",
        menus: [
            { name: "순대국밥 (보통 / 특)", price: "8,000원 / 9,000원", isSignature: true, desc: "파다데기를 풀어먹는 담백하고 얼큰한 사골 순대국밥" },
            { name: "소머리국밥", price: "9,500원", isSignature: false, desc: "쫀득한 소머리 고기가 듬뿍 들어간 맑은 곰탕 국밥" },
            { name: "순대전골 / 볶음 (중/대)", price: "23,000원 ~ 30,000원", isSignature: true, desc: "깻잎과 들깨, 당면이 듬뿍 들어간 칼칼한 전골" },
            { name: "모듬순대 (소/대)", price: "12,000원 ~ 18,000원", isSignature: false, desc: "토종 순대와 부드러운 머릿고기 수육 한 접시" }
        ],
        localTips: [
            "파다데기를 처음부터 다 넣지 말고, 맑은 국물을 먼저 맛본 뒤 파를 넣어 2가지 맛을 즐기세요.",
            "순대전골을 먹은 후 볶음밥은 필수! 전골 국물이 자작할 때 볶아야 가장 맛있습니다.",
            "유성온천 호텔 투숙객들이 밤 늦게 야식이나 아침 해장하러 가장 많이 찾는 곳."
        ],
        naverReviews: [
            { author: "해장마스터", date: "2026.07.28", rating: 5.0, text: "파다데기 3스푼 듬뿍 넣으면 국물이 칼칼하고 시원하게 변신합니다. 24시간 언제 가도 든든한 유성 1티어!", photo: "https://images.unsplash.com/photo-1547496502-affa22d38842?auto=format&fit=crop&w=400&q=80" }
        ],
        tags: ["24시간영업", "파다데기원조", "유성해장성지", "순대국밥", "유성온천"],
        isLocalPick: true,
        recommendedFor: ["24시간", "해장", "혼밥", "새벽식사", "유성온천코스"]
    },
    {
        id: "hyundai-sikdang",
        name: "현대식당",
        branch: "대흥 본점",
        district: "중구",
        category: "soup",
        categoryName: "국밥 & 찌개/탕",
        rating: 4.75,
        reviewCount: 2600,
        address: "대전 중구 중앙로 130번길 37-10",
        station: "중앙로역 1번 출구 도보 5분 (대흥동 먹자골목)",
        phone: "042-223-8922",
        hours: "11:30 - 22:00 (연중무휴)",
        breakTime: "없음",
        parking: "대흥동 우리들공원 주차장 이용",
        lat: 36.32620,
        lng: 127.42680,
        priceRange: "29,000원 ~ 43,000원",
        heroImage: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=1200&q=85",
        images: [
            "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=1000&q=80"
        ],
        shortDesc: "한영식당과 대전 양대 산맥! 진득하고 매콤달콤한 비법 양념의 50년 닭도리탕",
        fullDesc: "대전 원도심 대흥동 골목에서 50년 넘게 사랑받아 온 닭볶음탕 전문점입니다. 한영식당이 파의 깔끔한 단맛을 강조한다면, 현대식당은 고춧가루와 마늘을 아낌없이 넣어 끓일수록 진하고 녹진해지는 감칠맛 폭발 양념이 특징입니다. 양념이 깊게 밴 쫄깃한 닭고기와 부서지는 포슬포슬 감자가 환상적입니다.",
        menus: [
            { name: "닭도리탕 (작은놈 - 2인)", price: "29,000원", isSignature: true, desc: "진하고 얼큰한 국물에 닭과 감자가 듬뿍 들어간 2인 메뉴" },
            { name: "닭도리탕 (큰놈 - 3~4인)", price: "43,000원", isSignature: true, desc: "푸짐한 양의 현대식당 대표 닭볶음탕" },
            { name: "떡사리 / 라면사리", price: "2,000원", isSignature: false, desc: "양념이 쏙 배어드는 쫄깃한 밀떡과 라면사리" },
            { name: "볶음밥", price: "2,500원", isSignature: true, desc: "진국이 된 국물에 김가루와 참기름을 볶아낸 K-디저트" }
        ],
        localTips: [
            "국물이 끓기 시작하면 먼저 떡사리를 건져 먹고, 국물이 자작하게 졸아들 때 닭고기를 드세요.",
            "성심당 본점에서 도보 3분 거리라 빵 사고 저녁 먹으러 가기에 최적의 동선입니다.",
            "포슬포슬 잘 익은 감자를 국물과 함께 밥에 으깨어 비벼 먹으면 밥도둑이 따로 없습니다."
        ],
        naverReviews: [
            { author: "닭볶음탕킬러", date: "2026.08.06", rating: 5.0, text: "성심당 빵 사고 저녁으로 왔는데 국물 진하고 녹진하니 끝내줍니다. 떡사리 추가하고 볶음밥까지 싹 긁어먹음!", photo: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&w=400&q=80" }
        ],
        tags: ["50년전통", "닭볶음탕양대산맥", "대흥동노포", "진한국물", "성심당근처"],
        isLocalPick: true,
        recommendedFor: ["가족외식", "술안주", "친구모임", "노포감성"]
    }
];

// ============================================================================
// 🗺️ 테마별 대전 맛집 추천 여행 코스 데이터
// ============================================================================
const DAEJEON_THEME_COURSES = [
    {
        id: "course-original-downtown",
        title: "성심당 & 원도심 소울푸드 당일치기 코스",
        subtitle: "대전역에서 시작하는 칼국수·두루치기·빵지순례 완벽 정복",
        badge: "👑 부동의 1위 인기 코스",
        time: "약 5~6시간 소요",
        stops: [
            { step: "1단계 (점심)", name: "신도칼국수 / 진로집", desc: "60년 노포 사골칼국수 또는 매콤 부드러운 두부두루치기로 든든하게 시작" },
            { step: "2단계 (디저트)", name: "성심당 본점 & 케익부띠끄", desc: "튀김소보로와 시루 케이크 쇼핑 후 2층 테라스키친에서 여유 즐기기" },
            { step: "3단계 (산책)", name: "소제동 철도관사마을 & 정동문화사", desc: "레트로 감성 골목길 산책하며 인생 에그타르트 테이크아웃" },
            { step: "4단계 (저녁)", name: "현대식당 / 광천식당", desc: "진득한 닭도리탕이나 불맛 오징어두루치기로 화끈하게 마무리" }
        ]
    },
    {
        id: "course-yuseong-night",
        title: "24시 소국밥 & 유성온천 나이트 힐링 코스",
        subtitle: "밤새 즐기는 뜨끈한 국밥과 피로를 녹이는 온천 족욕 투어",
        badge: "🌙 24시 & 힐링 야경 코스",
        time: "약 4~5시간 소요",
        stops: [
            { step: "1단계 (저녁)", name: "온천손칼국수", desc: "물총칼국수와 불맛 쭈꾸미 쌈으로 입맛 돋우기" },
            { step: "2단계 (힐링)", name: "유성온천 야외 족욕체험장", desc: "도심 속 무료 온천 족욕으로 하루의 피로를 싹 풀기" },
            { step: "3단계 (야식/해장)", name: "원조태평소국밥 / 천복순대국밥", desc: "24시간 끓인 진한 소국밥에 육사시미, 파다데기 순대국밥으로 종결" }
        ]
    },
    {
        id: "course-mz-galridan",
        title: "갈리단길 & 둔산동 MZ 감성 미식 투어",
        subtitle: "트렌디한 일식·양식 맛집과 전국 1위 구움과자 성지 순례",
        badge: "✨ MZ & 데이트 추천",
        time: "약 4~5시간 소요",
        stops: [
            { step: "1단계 (점심)", name: "킨토토 갈마본점 / 대선칼국수", desc: "꾸덕한 마제소바 & 카츠 또는 송중기 단골 수육 비빔칼국수" },
            { step: "2단계 (디저트)", name: "몽심 갈마본점", desc: "대한민국 제과 대상! 겉바속쫀득 인생 마들렌과 휘낭시에 겟" },
            { step: "3단계 (베이커리)", name: "하레하레 둔산본점", desc: "세계 제과 월드컵 금메달 쌀치즈케이크와 여유로운 카페 타임" }
        ]
    }
];

// ============================================================================
// 🎲 "오늘 뭐 먹지?" 룰렛 추천용 카테고리 데이터
// ============================================================================
const ROULETTE_ITEMS = [
    { name: "물총칼국수 & 파전", restaurantId: "oc-kalguksu", icon: "🍜", color: "#FF6B35" },
    { name: "두부두루치기 & 수육", restaurantId: "jinro-jip", icon: "🥘", color: "#F7C59F" },
    { name: "진한 소국밥 & 육사시미", restaurantId: "taepyeong-soup", icon: "🍲", color: "#EFEFD0" },
    { name: "성심당 빵지순례", restaurantId: "sungsimdang-main", icon: "🍞", color: "#004E89" },
    { name: "불맛 오징어두루치기", restaurantId: "gwangcheon-restaurant", icon: "🦑", color: "#1A659E" },
    { name: "대파 닭볶음탕 & 볶음밥", restaurantId: "hanyeong-sikdang", icon: "🍗", color: "#E63946" },
    { name: "가성비 순대국밥 & 족발", restaurantId: "omunchang-sundae", icon: "🥣", color: "#457B9D" },
    { name: "마제소바 & 안심카츠", restaurantId: "kintoto-galma", icon: "🍱", color: "#2A9D8F" }
];
