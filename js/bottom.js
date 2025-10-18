// 번역 데이터
const translations = {
    en: {
        'customer_services': 'Customer Services',
        'contact_us': 'Contact Us',
        'faq': 'FAQ',
        'store_locator': 'Store Locator',
        'legals_cookies': 'Legals & Cookies',
        'legal_area': 'Legal Area',
        'privacy_policy': 'Privacy Policy',
        'cookie_settings': 'Cookie Settings',
        'terms_of_sale': 'Terms of Sale',
        'newsletter_title': 'Subscribe to our Newsletter',
        'newsletter_desc': 'Join our newsletter to get exclusive contents',
        'company_info': 'Name of the company as recorded in the Business registration certificate : MAISON CHUL. Business Registration No. 256-58-01514. Address of the company : #106-101, Myounji Gil 42, Seodamun-Gu, Seoul, Republic of Korea. Name of representative as recorded in the Business registration certificate : Chulmin Kim. Contact Number : +82 10 7613 5284. E-mail address : rocksobeat@gmail.com. Escrow info : We are affiliated with a purchasing security service called NHN Korea Cyber Payment Co., Ltd. to guarantee your safe transactions'
    },
    ko: {
        'customer_services': 'Customer Services',
        'contact_us': '고객센터',
        'faq': '자주 묻는 질문',
        'store_locator': '매장 찾기',
        'legals_cookies': 'Legals & Cookies',
        'legal_area': '법적 고지',
        'privacy_policy': '개인정보처리방침',
        'cookie_settings': '쿠키 설정',
        'terms_of_sale': '이용약관',
        'newsletter_title': 'Subscribe to our Newsletter',
        'newsletter_desc': '구독하고 최신 소식을 빠르게 받아보세요.',
        'company_info': '상호명: MAISON CHUL. 사업자등록번호: 256-58-01514. 주소: 대한민국 서울특별시 서대문구 명지길42, 106동101호. 대표자: 김철민. 연락처: +82 10 7613 5284. 이메일 : rocksobeat@gmail.com. 구매안전 서비스 안내: 안전한 거래를 위해 NHN Korea Cyber Payment Co., Ltd.의 구매안전(에스크로) 서비스를 이용하고 있습니다.'
    }
};

// 언어 적용 함수
function applyLanguage(lang) {
    $('[data-i18n]').each(function(){
        const key = $(this).data('i18n');
        if(translations[lang] && translations[lang][key]) {
            $(this).text(translations[lang][key]);
        }
    });
    
    // Store Locator 숨김 처리 (오프라인 매장 없음)
    if(lang === 'ko') {
        $('[data-i18n="store_locator"]').parent().hide();
    } else {
        $('[data-i18n="store_locator"]').parent().show();
    }
}

// 드롭다운 토글
$(".langlang_btn .text b").click(function(e){
    e.stopPropagation();
    $(".langlang_box").toggleClass("active"); 
});

// 언어 선택
$(".langlang_box > ul > li").click(function(){
    var langCode = $(this).data("lang");
    var displayText = langCode === "ko" ? "한글" : langCode.toUpperCase();
    
    // 선택된 언어로 텍스트 변경
    $(".langlang_btn .text b").text("International / " + displayText);
    
    // 선택된 언어 저장 (Localization용)
    localStorage.setItem("selectedLang", langCode);
    
    // 번역 적용
    applyLanguage(langCode);
    
    // 드롭다운 닫기
    $(".langlang_box").removeClass("active");
});

// 외부 클릭시 드롭다운 닫기
$(document).click(function(e){
    if(!$(e.target).closest(".langlang_btn").length) {
        $(".langlang_box").removeClass("active");
    }
});

// 페이지 로드 시 저장된 언어 적용
$(document).ready(function(){
    const savedLang = localStorage.getItem("selectedLang") || "en";
    const displayText = savedLang === "ko" ? "한글" : savedLang.toUpperCase();
    
    // 버튼 텍스트 업데이트
    $(".langlang_btn .text b").text("International / " + displayText);
    
    // 번역 적용
    applyLanguage(savedLang);
});
