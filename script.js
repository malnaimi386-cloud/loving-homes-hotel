// ===== قائمة الهاتف المحمول =====
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// إغلاق القائمة عند النقر على رابط
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ===== نظام اللغات المتعددة =====
const translations = {
    ar: {
        skip_to_content: "تخطى إلى المحتوى الرئيسي",
        font_plus: "أ+",
        font_minus: "أ-",
        high_contrast: "تباين",
        grayscale: "رمادي",
        reset: "إعادة",
        site_name: "Loving Homes Hotel",
        home: "الرئيسية",
        about: "من نحن",
        facilities: "المرافق المقدمة",
        packages: "الحزم المقدمة",
        contact: "اتصل بنا",
        
        // الصفحة الرئيسية
        hero_title: "فندق دافئ وحب لا محدود لكلابك",
        hero_desc: "نقدم الرعاية المثالية لكلابك في بيئة آمنة ومريحة كالمنزل تماماً",
        book_now: "احجز الآن",
        learn_more: "تعرف على خدماتنا المتقدمة",
        why_choose: "لماذا تختار Loving Homes Hotel؟",
        
        // المميزات
        feature1_title: "بيئة منزلية",
        feature1_desc: "نوفر أجواء دافئة ومريحة تجعل كلبك يشعر وكأنه في منزله",
        feature2_title: "حب ورعاية 24/7",
        feature2_desc: "فريق متخصص يرعى كلابك طوال اليوم بكل حب واهتمام",
        feature3_title: "أمان تام",
        feature3_desc: "منشأة آمنة بمعايير عالية لضمان سلامة كلابكم",
        feature4_title: "رعاية صحية",
        feature4_desc: "متابعة بيطرية دورية واهتمام بصحة كلابكم",
        
        // من نحن
        about_title: "من نحن؟",
        about_desc1: "نحن في Loving Homes Hotel نقدم أفضل خدمات رعاية الكلاب في بيئة آمنة ومريحة. تأسسنا عام 2020 بحب وشغف لتقديم أعلى مستويات الرعاية لأصدقائنا الأوفياء.",
        about_desc2: "نفهم أن كلبكم هو فرد من العائلة، لذلك نقدم عناية شخصية ومخصصة تناسب احتياجات كل كلب.",
        read_more: "اقرأ المزيد",
        
        // الخدمات
        services_title: "خدماتنا المميزة",
        service1_title: "مبيت فندقي",
        service1_desc: "غرف مريحة ومكيفة مع رقابة مستمرة",
        service2_title: "تمشية يومية",
        service2_desc: "نزهات في الهواء الطلق ومناطق لعب مخصصة",
        service3_title: "تجميل واستحمام",
        service3_desc: "خدمات عناية كاملة بأحدث المنتجات",
        
        // آراء العملاء
        testimonials_title: "ماذا يقول عملاؤنا؟",
        testimonial1: '"مكان رائع وفريق محترف، كلبي ماكس كان سعيد جداً وأنا كنت مطمئنة عليه"',
        testimonial1_name: "سارة أحمد",
        testimonial2: '"أفضل فندق للكلاب جربته، اهتمام ونظافة وتعامل راقي، شكراً Loving Homes"',
        testimonial2_name: "محمد العلي",
        
        // تذييل الصفحة
        footer_desc: "نقدم الرعاية المثالية لكلابك في بيئة دافئة وآمنة",
        quick_links: "روابط سريعة",
        contact_info: "معلومات الاتصال",
        address: "فيكتوريا بيك ",
        working_hours: "ساعات العمل",
        hours_week: "السبت - الخميس: 24 ساعة",
        hours_friday: "الجمعة: 2:00 م - 10:00 م",
        rights: "جميع الحقوق محفوظة",
        designed_by: "تصميم وتطوير",
        
        // المرافق
        facilities_title: "المرافق المقدمة",
        facilities_subtitle: "نوفر أفضل المرافق لراحة كلبكم",
        
        facility1_title: "صالة حلاقة ومنتجع",
        facility1_desc: "صالة متكاملة للحلاقة والتجميل والاسترخاء",
        facility2_title: "غرف مزودة بتدفئة تحت الأرضية وتلفزيون",
        facility2_desc: "غرف فاخرة مع تدفئة تحت الأرضية وتلفزيون لمشاهدة البرامج",
        facility3_title: "خدمة التوصيل من وإلى المكان",
        facility3_desc: "سيارات مجهزة وآمنة لنقل كلبكم",
        facility4_title: "مراعي خارجية آمنة",
        facility4_desc: "مساحات خضراء واسعة وآمنة للعب والجري",
        facility5_title: "خدمات بيطرية متاحة على مدار 24 ساعة",
        facility5_desc: "أطباء بيطريون متاحون طوال اليوم",
        facility6_title: "مراقبة الحيوانات الأليفة",
        facility6_desc: "كاميرات مراقبة في جميع الغرف",
        facility7_title: "التمشية في الغابات",
        facility7_desc: "نزهات يومية في الغابات القريبة",
        facility8_title: "مساحة لعب خاصة",
        facility8_desc: "مساحات لعب خاصة لكل كلب",
        facility9_title: "حظيرة لعب داخلية",
        facility9_desc: "منطقة لعب داخلية مغلقة ومكيفة",
        
        // الحزم
        packages_title: "الحزم المقدمة",
        packages_subtitle: "اختر الباقة المناسبة لكلبك",
        our_packages: "الحزم المقدمة",
        vip_badge: "⭐ مميزة",
        vip_package: "الباقة المميزة",
        vip_feature1: "التمشي 4 مرات يومياً",
        vip_feature2: "ممارسة 4 أنشطة يومياً",
        vip_feature3: "مساحة عشب خاصة",
        vip_feature4: "تحديثات صور يومية",
        vip_feature5: "مكافآت (حسب الاتفاق)",
        classic_package: "الباقة الكلاسيكية",
        classic_feature1: "التمشي 3 مرات يومياً",
        classic_feature2: "ممارسة 3 أنشطة يومياً",
        classic_feature3: "حظيرة لعب داخلية",
        classic_feature4: "منطقة للاسترخاء",
        classic_feature5: "جلسة حلاقة وتنظيف",
        day_package: "باقة اليوم",
        day_feature1: "المشي مرتين يومياً",
        day_feature2: "منطقة لعب خارجية",
        day_feature3: "مسار الرشاقة",
        day_feature4: "حفر حفرة في الرمل",
        custom_packages: "حزم مخصصة",
        custom_desc1: "نقدم حزم مخصصة للإقامات الطويلة أو الكلاب ذات المتطلبات الإضافية",
        custom_desc2: "يرجى الاتصال بنا لترتيب أي حزم مخصصة",
        
        // اتصل بنا
        contact_title: "اتصل بنا",
        contact_subtitle: "نحن هنا للإجابة على استفساراتك ومساعدتك في أي وقت",
        send_message: "أرسل لنا رسالة",
        full_name: "الاسم الكامل *",
        name_placeholder: "أدخل اسمك الكامل",
        email: "البريد الإلكتروني *",
        email_placeholder: "example@domain.com",
        phone: "رقم الجوال",
        phone_placeholder: "+852xxxxxxxx",
        service_type: "نوع الخدمة المطلوبة",
        select_service: "اختر الخدمة",
        boarding: "مبيت فندقي",
        walking: "تمشية يومية",
        grooming: "تجميل واستحمام",
        training: "تدريب سلوكي",
        other: "استفسار عام",
        message: "الرسالة *",
        message_placeholder: "اكتب رسالتك هنا...",
        agree_terms: "أوافق على الشروط والأحكام وسياسة الخصوصية",
        send_button: "إرسال الرسالة",
        phone_title: "رقم الجوال / واتساب",
        email_title: "البريد الإلكتروني",
        follow_us: "تابعنا على",
        
        // الأسئلة الشائعة
        faq_title: "أسئلة شائعة",
        faq1_title: "كيف أحجز؟",
        faq1_text: "يمكنك الحجز عن طريق تعبئة النموذج أعلاه أو الاتصال بنا مباشرة على الرقم +852 50 123 4567",
        faq2_title: "ما هي طرق الدفع؟",
        faq2_text: "نقبل الدفع نقداً، بطاقات الائتمان، والتحويل البنكي",
        faq3_title: "هل يمكن زيارة المكان؟",
        faq3_text: "نعم، نرحب بزيارتكم في أي وقت خلال ساعات العمل الرسمية",
        
        // النشرة البريدية
        newsletter_title: "اشترك في نشرتنا البريدية",
        newsletter_text: "احصل على آخر العروض والنصائح للعناية بكلابك",
        newsletter_placeholder: "أدخل بريدك الإلكتروني",
        newsletter_button: "اشتراك",
        
        // فريق العمل
        our_story: "قصتنا",
        our_vision: "رؤيتنا",
        our_values: "قيمنا",
        value1_title: "الحب والعطف",
        value1_text: "نعامل كل كلب كأنه فرد من عائلتنا",
        value2_title: "الأمان",
        value2_text: "نوفر بيئة آمنة تماماً لكلابكم",
        value3_title: "الاحترافية",
        value3_text: "فريق مدرب ومتخصص في العناية بالكلاب",
        team_title: "فريق العمل",
        member1_name: "أحمد محمد",
        member1_position: "المؤسس والمدير العام",
        member1_bio: "خبرة 10 سنوات في مجال رعاية الحيوانات الأليفة وشغف كبير بالكلاب",
        member2_name: "د. سارة أحمد",
        member2_position: "طبيبة بيطرية",
        member2_bio: "متخصصة في صحة وسلوك الكلاب، تشرف على الرعاية الصحية لكلابكم",
        member3_name: "خالد العمر",
        member3_position: "مدرب كلاب محترف",
        member3_bio: "مدرب معتمد بخبرة 8 سنوات في تدريب الكلاب وتعديل السلوك",
        member4_name: "نورة سعد",
        member4_position: "أخصائية تجميل كلاب",
        member4_bio: "متخصصة في العناية بالفرو والتجميل بأحدث الأساليب"
    },
    en: {
        skip_to_content: "Skip to main content",
        font_plus: "A+",
        font_minus: "A-",
        high_contrast: "Contrast",
        grayscale: "Grayscale",
        reset: "Reset",
        site_name: "Loving Homes Hotel",
        home: "Home",
        about: "About Us",
        facilities: "Facilities",
        packages: "Packages",
        contact: "Contact Us",
        
        // Home Page
        hero_title: "Warm Hotel and Unlimited Love for Your Dogs",
        hero_desc: "We provide the perfect care for your dogs in a safe and comfortable environment just like home",
        book_now: "Book Now",
        learn_more: "Learn More",
        why_choose: "Why Choose Loving Homes Hotel?",
        
        // Features
        feature1_title: "Home Environment",
        feature1_desc: "We provide a warm and comfortable atmosphere that makes your dog feel at home",
        feature2_title: "Love & Care 24/7",
        feature2_desc: "Specialized team caring for your dogs all day with love and attention",
        feature3_title: "Complete Safety",
        feature3_desc: "Safe facility with high standards to ensure your dogs' safety",
        feature4_title: "Health Care",
        feature4_desc: "Regular veterinary follow-up and attention to your dogs' health",
        
        // About Us
        about_title: "About Us",
        about_desc1: "At Loving Homes Hotel, we provide the best dog care services in a safe and comfortable environment. Founded in 2020 with love and passion to provide the highest levels of care for our loyal friends.",
        about_desc2: "We understand that your dog is a family member, so we provide personalized care tailored to each dog's needs.",
        read_more: "Read More",
        
        // Services
        services_title: "Our Services",
        service1_title: "Boarding",
        service1_desc: "Comfortable air-conditioned rooms with continuous monitoring",
        service2_title: "Daily Walking",
        service2_desc: "Outdoor walks and dedicated play areas",
        service3_title: "Grooming",
        service3_desc: "Complete care services with the latest products",
        
        // Testimonials
        testimonials_title: "What Our Clients Say?",
        testimonial1: '"Wonderful place and professional team, my dog Max was very happy and I was reassured about him"',
        testimonial1_name: "Sara Ahmed",
        testimonial2: '"The best dog hotel I\'ve tried, attention to detail, cleanliness, and excellent treatment, thank you Loving Homes"',
        testimonial2_name: "Mohammed Al-Ali",
        
        // Footer
        footer_desc: "We provide the perfect care for your dogs in a warm and safe environment",
        quick_links: "Quick Links",
        contact_info: "Contact Info",
        address: "Riyadh, Saudi Arabia",
        working_hours: "Working Hours",
        hours_week: "Saturday - Thursday: 24 hours",
        hours_friday: "Friday: 2:00 PM - 10:00 PM",
        rights: "All Rights Reserved",
        designed_by: "Designed and Developed by",
        
        // Facilities
        facilities_title: "Our Facilities",
        facilities_subtitle: "We provide the best facilities for your dog's comfort",
        
        facility1_title: "Grooming Salon & Spa",
        facility1_desc: "Complete grooming, beauty, and relaxation salon",
        facility2_title: "Advanced Rooms with Underfloor Heating & TV",
        facility2_desc: "Luxury rooms with underfloor heating and TV for entertainment",
        facility3_title: "Pickup & Drop-off Service",
        facility3_desc: "Equipped and safe vehicles to transport your dog",
        facility4_title: "Safe Outdoor Pastures",
        facility4_desc: "Wide and safe green spaces for play and running",
        facility5_title: "24/7 Veterinary Services",
        facility5_desc: "Veterinarians available around the clock",
        facility6_title: "Pet Monitoring",
        facility6_desc: "Surveillance cameras in all rooms",
        facility7_title: "Forest Walks",
        facility7_desc: "Daily walks in nearby forests",
        facility8_title: "Private Play Area",
        facility8_desc: "Private play spaces for each dog",
        facility9_title: "Indoor Play Barn",
        facility9_desc: "Closed and air-conditioned indoor play area",
        
        // Packages
        packages_title: "Our Packages",
        packages_subtitle: "Choose the perfect package for your dog",
        our_packages: "Our Packages",
        vip_badge: "⭐ VIP",
        vip_package: "VIP Package",
        vip_feature1: "4 walks daily",
        vip_feature2: "4 activities daily",
        vip_feature3: "Private grass area",
        vip_feature4: "Daily photo updates",
        vip_feature5: "Treats (as agreed)",
        classic_package: "Classic Package",
        classic_feature1: "3 walks daily",
        classic_feature2: "3 activities daily",
        classic_feature3: "Indoor play area",
        classic_feature4: "Relaxation zone",
        classic_feature5: "Grooming session",
        day_package: "Day Package",
        day_feature1: "2 walks daily",
        day_feature2: "Outdoor play area",
        day_feature3: "Agility course",
        day_feature4: "Sand digging pit",
        custom_packages: "Custom Packages",
        custom_desc1: "We offer custom packages for long stays or dogs with special needs",
        custom_desc2: "Please contact us to arrange any custom packages",
        
        // Contact
        contact_title: "Contact Us",
        contact_subtitle: "We are here to answer your inquiries and help you anytime",
        send_message: "Send us a message",
        full_name: "Full Name *",
        name_placeholder: "Enter your full name",
        email: "Email *",
        email_placeholder: "example@domain.com",
        phone: "Phone Number",
        phone_placeholder: "05xxxxxxxx",
        service_type: "Service Type",
        select_service: "Select service",
        boarding: "Boarding",
        walking: "Daily Walking",
        grooming: "Grooming",
        training: "Training",
        other: "General Inquiry",
        message: "Message *",
        message_placeholder: "Write your message here...",
        agree_terms: "I agree to the terms and conditions and privacy policy",
        send_button: "Send Message",
        phone_title: "Mobile / WhatsApp",
        email_title: "Email",
        follow_us: "Follow Us",
        
        // FAQ
        faq_title: "Frequently Asked Questions",
        faq1_title: "How to book?",
        faq1_text: "You can book by filling out the form above or contacting us directly at +966 50 123 4567",
        faq2_title: "Payment methods?",
        faq2_text: "We accept cash, credit cards, and bank transfer",
        faq3_title: "Can we visit?",
        faq3_text: "Yes, we welcome your visit at any time during official working hours",
        
        // Newsletter
        newsletter_title: "Subscribe to our newsletter",
        newsletter_text: "Get the latest offers and tips for your dog's care",
        newsletter_placeholder: "Enter your email",
        newsletter_button: "Subscribe",
        
        // Team
        our_story: "Our Story",
        our_vision: "Our Vision",
        our_values: "Our Values",
        value1_title: "Love & Care",
        value1_text: "We treat every dog as a member of our family",
        value2_title: "Safety",
        value2_text: "We provide a completely safe environment for your dogs",
        value3_title: "Professionalism",
        value3_text: "Trained and specialized team in dog care",
        team_title: "Our Team",
        member1_name: "Ahmed Mohammed",
        member1_position: "Founder & General Manager",
        member1_bio: "10 years of experience in pet care with great passion for dogs",
        member2_name: "Dr. Sara Ahmed",
        member2_position: "Veterinarian",
        member2_bio: "Specialized in dog health and behavior, oversees the health care of your dogs",
        member3_name: "Khaled Al-Omar",
        member3_position: "Professional Dog Trainer",
        member3_bio: "Certified trainer with 8 years of experience in dog training and behavior modification",
        member4_name: "Noura Saad",
        member4_position: "Dog Grooming Specialist",
        member4_bio: "Specialized in coat care and grooming with the latest techniques"
    }
};

let currentLang = 'ar';
let accessibilitySettings = {
    fontSize: 100,
    highContrast: false,
    grayscale: false
};

// تغيير اللغة
function changeLanguage(lang) {
    currentLang = lang;
    
    // تغيير اتجاه الصفحة
    if (lang === 'ar') {
        document.documentElement.dir = 'rtl';
        document.documentElement.lang = 'ar';
        const langAr = document.getElementById('lang-ar');
        const langEn = document.getElementById('lang-en');
        if (langAr) langAr.classList.add('active');
        if (langEn) langEn.classList.remove('active');
    } else {
        document.documentElement.dir = 'ltr';
        document.documentElement.lang = 'en';
        const langEn = document.getElementById('lang-en');
        const langAr = document.getElementById('lang-ar');
        if (langEn) langEn.classList.add('active');
        if (langAr) langAr.classList.remove('active');
    }
    
    // تحديث النصوص
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                if (element.placeholder !== undefined) {
                    element.placeholder = translations[lang][key];
                }
            } else if (element.tagName === 'OPTION') {
                element.textContent = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
    
    localStorage.setItem('preferred-language', lang);
}

// ===== خيارات تسهيل الوصول =====
function increaseFontSize() {
    accessibilitySettings.fontSize += 10;
    if (accessibilitySettings.fontSize > 200) accessibilitySettings.fontSize = 200;
    applyAccessibility();
    const indicator = document.getElementById('font-size-indicator');
    if (indicator) indicator.textContent = accessibilitySettings.fontSize + '%';
}

function decreaseFontSize() {
    accessibilitySettings.fontSize -= 10;
    if (accessibilitySettings.fontSize < 70) accessibilitySettings.fontSize = 70;
    applyAccessibility();
    const indicator = document.getElementById('font-size-indicator');
    if (indicator) indicator.textContent = accessibilitySettings.fontSize + '%';
}

function toggleHighContrast() {
    accessibilitySettings.highContrast = !accessibilitySettings.highContrast;
    applyAccessibility();
}

function toggleGrayscale() {
    accessibilitySettings.grayscale = !accessibilitySettings.grayscale;
    applyAccessibility();
}

function resetAccessibility() {
    accessibilitySettings = {
        fontSize: 100,
        highContrast: false,
        grayscale: false
    };
    applyAccessibility();
    const indicator = document.getElementById('font-size-indicator');
    if (indicator) indicator.textContent = '100%';
}

function applyAccessibility() {
    const root = document.documentElement;
    
    // تغيير حجم الخط
    root.style.fontSize = accessibilitySettings.fontSize + '%';
    
    // تباين عالي
    if (accessibilitySettings.highContrast) {
        root.style.setProperty('--primary-color', '#000000');
        root.style.setProperty('--secondary-color', '#ffffff');
        root.style.setProperty('--text-dark', '#000000');
        root.style.setProperty('--text-light', '#333333');
        root.style.setProperty('--white', '#ffffff');
        root.style.setProperty('--bg-light', '#f0f0f0');
    } else {
        root.style.setProperty('--primary-color', '#8B5A2B');
        root.style.setProperty('--secondary-color', '#D4A574');
        root.style.setProperty('--text-dark', '#333');
        root.style.setProperty('--text-light', '#666');
        root.style.setProperty('--white', '#fff');
        root.style.setProperty('--bg-light', '#f9f9f9');
    }
    
    // تدرج رمادي
    if (accessibilitySettings.grayscale) {
        root.style.filter = 'grayscale(100%)';
    } else {
        root.style.filter = 'none';
    }
    
    localStorage.setItem('accessibility', JSON.stringify(accessibilitySettings));
}

// ===== تأثيرات شريط التنقل المتقدمة =====
const navbar = document.querySelector('.navbar');
const logo = document.querySelector('.logo img');
let lastScrollTop = 0;

window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // 1. تغيير لون الشريط مع تأثير blur
    if (scrollTop > 50) {
        navbar.style.background = 'rgba(139, 90, 43, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
        navbar.style.boxShadow = '0 5px 20px rgba(139, 90, 43, 0.3)';
    } else {
        navbar.style.background = 'white';
        navbar.style.backdropFilter = 'none';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
    
    // 2. تكبير وتصغير الشعار
    //if (logo) {
        if (scrollTop > 100) {
      //      logo.style.height = '50px';
        //} else {
          //  logo.style.height = '60px';
        //}
    }
    
    // 3. إخفاء الشريط عند التمرير للأسفل
    if (scrollTop > lastScrollTop && scrollTop > 300) {
        navbar.style.top = '-120px';
    } else {
        navbar.style.top = '0';
    }
    
    lastScrollTop = scrollTop;
});

// 4. إظهار الشريط عند تحريك الماوس لأعلى الصفحة
document.addEventListener('mousemove', function(e) {
    if (e.clientY < 100) {
        navbar.style.top = '0';
    }
});

// ===== نموذج الاتصال =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // جمع بيانات النموذج
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            service: document.getElementById('service').value,
            message: document.getElementById('message').value
        };
        
        // التحقق من الحقول
        if (!formData.name || !formData.email || !formData.message) {
            showNotification(currentLang === 'ar' ? 'الرجاء تعبئة جميع الحقول المطلوبة' : 'Please fill all required fields', 'error');
            return;
        }
        
        // محاكاة إرسال النموذج
        showNotification(
            currentLang === 'ar' ? 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً' : 'Your message has been sent successfully! We will contact you soon',
            'success'
        );
        this.reset();
    });
}

// ===== فلترة معرض الصور =====
function filterGallery(category) {
    const items = document.querySelectorAll('.gallery-item');
    const buttons = document.querySelectorAll('.category-btn');
    
    // تحديث الأزرار النشطة
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.includes(category) || (category === 'all' && btn.textContent.includes('الكل'))) {
            btn.classList.add('active');
        }
    });
    
    // فلترة العناصر
    items.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }, 50);
        } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            setTimeout(() => {
                item.style.display = 'none';
            }, 300);
        }
    });
}

// ===== فتح الصورة في معرض الصور =====
function openGallery(img) {
    const overlay = document.createElement('div');
    overlay.className = 'lightbox';
    overlay.innerHTML = `
        <div class="lightbox-content">
            <img src="${img.src}" alt="${img.alt}">
            <button class="close-lightbox"><i class="fas fa-times"></i></button>
        </div>
    `;
    document.body.appendChild(overlay);
    
    // إغلاق عند النقر على الزر أو خارج الصورة
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay || e.target.classList.contains('close-lightbox')) {
            overlay.remove();
        }
    });
}
// ===== وظيفة تكبير الصور عند النقر =====
function openImage(imgSrc, imgTitle, photographer) {
    // إنشاء عنصر الخلفية
    let overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.backgroundColor = 'rgba(0,0,0,0.9)';
    overlay.style.display = 'flex';
    overlay.style.alignItems = 'center';
    overlay.style.justifyContent = 'center';
    overlay.style.zIndex = '10000';
    overlay.style.cursor = 'pointer';
    
    // إنشاء محتوى الصورة
    overlay.innerHTML = `
        <div style="position: relative; max-width: 90%; max-height: 90%;">
            <img src="${imgSrc}" alt="${imgTitle}" style="width: 100%; height: 100%; object-fit: contain; border-radius: 10px; border: 3px solid white;">
            <button onclick="this.parentElement.parentElement.remove()" style="position: absolute; top: -45px; right: -45px; background: #8B5A2B; color: white; border: none; width: 45px; height: 45px; border-radius: 50%; font-size: 1.5rem; cursor: pointer; box-shadow: 0 2px 10px rgba(0,0,0,0.3);">
                <i class="fas fa-times"></i>
            </button>
            <p style="color: white; text-align: center; margin-top: 15px; font-size: 1.2rem;">${imgTitle}</p>
            <p style="color: #D4A574; text-align: center;">المصور: ${photographer} (Unsplash)</p>
        </div>
    `;
    
    // إغلاق عند النقر على الخلفية
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            overlay.remove();
        }
    });
    
    document.body.appendChild(overlay);
}

// ===== إظهار إشعارات =====
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <p>${message}</p>
    `;
    
    document.body.appendChild(notification);
    
    // إظهار الإشعار
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // إخفاء بعد 3 ثواني
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ===== تحميل الصور في معرض الصور =====
function loadGalleryImages() {
    const galleryGrid = document.querySelector('.gallery-grid');
    if (!galleryGrid) return;
    
    console.log('جاري تحميل معرض الصور...');
}

// ===== تشغيل عند تحميل الصفحة =====
window.addEventListener('load', () => {
    console.log('مرحباً بكم في Loving Homes Hotel');
    loadGalleryImages();
    
    // تحميل اللغة المحفوظة
    const savedLang = localStorage.getItem('preferred-language') || 'ar';
    changeLanguage(savedLang);
    
    // تحميل إعدادات الوصول المحفوظة
    const savedAccessibility = localStorage.getItem('accessibility');
    if (savedAccessibility) {
        accessibilitySettings = JSON.parse(savedAccessibility);
        applyAccessibility();
        const indicator = document.getElementById('font-size-indicator');
        if (indicator) indicator.textContent = accessibilitySettings.fontSize + '%';
    }
    
    // تأثير حركة عند تحميل الصفحة
    navbar.style.animation = 'slideDown 0.5s ease';
    setTimeout(() => {
        navbar.style.animation = '';
    }, 500);
    
    // إضافة تأثيرات للصور
    const images = document.querySelectorAll('.gallery-item img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.animation = 'fadeInUp 0.5s ease';
        });
    });
});

// ===== إضافة بعض الأنيميشن عند التمرير =====
window.addEventListener('scroll', () => {
    const elements = document.querySelectorAll('.service-card, .feature-card, .team-member');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight;
        
        if (elementPosition < screenPosition - 100) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
});

// ===== إضافة CSS إضافي =====
const style = document.createElement('style');
style.textContent = `
    /* تأثيرات شريط التنقل */
    .navbar {
        transition: all 0.3s ease;
        position: fixed;
        width: 100%;
        top: 0;
        z-index: 1000;
    }
    
    @keyframes slideDown {
        from {
            transform: translateY(-100%);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    /* تنسيق الشعار */
    .logo img {
        transition: height 0.3s ease, transform 0.3s ease;
        height: 60px;
        width: auto;
    }
    
    .logo img:hover {
        transform: scale(1.05);
    }
    
    /* تخطي للقائمة */
    .skip-link {
        position: absolute;
        top: -40px;
        left: 0;
        background: #8B5A2B;
        color: white;
        padding: 8px 15px;
        z-index: 10000;
        text-decoration: none;
        border-radius: 0 0 10px 0;
    }
    
    .skip-link:focus {
        top: 0;
    }
    
    /* أزرار اللغة */
    .language-switcher {
        display: flex;
        gap: 5px;
        margin: 0 15px;
    }
    
    .lang-btn {
        padding: 5px 10px;
        border: 1px solid #8B5A2B;
        background: transparent;
        color: #8B5A2B;
        border-radius: 5px;
        cursor: pointer;
        font-size: 0.9rem;
        transition: all 0.3s;
    }
    
    .lang-btn:hover,
    .lang-btn.active {
        background: #8B5A2B;
        color: white;
    }
    
    /* شريط تسهيل الوصول */
    .accessibility-toolbar {
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: white;
        border: 2px solid #8B5A2B;
        border-radius: 50px;
        padding: 10px 20px;
        display: flex;
        gap: 20px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 9999;
        direction: ltr;
    }
    
    .toolbar-section {
        display: flex;
        gap: 5px;
        align-items: center;
    }
    
    .accessibility-toolbar button {
        background: #8B5A2B;
        color: white;
        border: none;
        padding: 8px 15px;
        border-radius: 30px;
        cursor: pointer;
        font-size: 0.9rem;
        display: flex;
        align-items: center;
        gap: 5px;
        transition: all 0.3s;
    }
    
    .accessibility-toolbar button:hover {
        background: #D4A574;
        transform: scale(1.05);
    }
    
    .accessibility-toolbar .font-size-indicator {
        padding: 8px 15px;
        background: #f9f9f9;
        border-radius: 30px;
        color: #8B5A2B;
        font-weight: bold;
    }
    
    /* باقي التنسيقات */
    .notification {
        position: fixed;
        top: 20px;
        left: 20px;
        background: white;
        padding: 15px 25px;
        border-radius: 50px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        display: flex;
        align-items: center;
        gap: 10px;
        transform: translateX(-120%);
        transition: transform 0.3s ease;
        z-index: 2000;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification.success {
        background: #4CAF50;
        color: white;
    }
    
    .notification.error {
        background: #f44336;
        color: white;
    }
    
    .notification i {
        font-size: 1.5rem;
    }
    
    .lightbox {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 3000;
        animation: fadeIn 0.3s ease;
    }
    
    .lightbox-content {
        position: relative;
        max-width: 90%;
        max-height: 90%;
    }
    
    .lightbox-content img {
        width: 100%;
        height: 100%;
        object-fit: contain;
    }
    
    .close-lightbox {
        position: absolute;
        top: -40px;
        right: -40px;
        background: none;
        border: none;
        color: white;
        font-size: 2rem;
        cursor: pointer;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @media (max-width: 768px) {
        .language-switcher {
            margin: 10px 0;
            width: 100%;
            justify-content: center;
        }
        
        .accessibility-toolbar {
            bottom: 10px;
            left: 10px;
            right: 10px;
            flex-direction: column;
            border-radius: 20px;
            gap: 10px;
        }
        
        .toolbar-section {
            flex-wrap: wrap;
            justify-content: center;
        }
        
        .close-lightbox {
            top: -50px;
            right: 0;
        }
        
        .logo img {
            height: 50px !important;
        }
    }
`;
document.head.appendChild(style);