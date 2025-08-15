// ملف الترجمات لدعم تعدد اللغات
const translations = {
    ar: {
        // العناوين الرئيسية
        "dashboard": "لوحة المعلومات",
        "events": "الأحداث",
        "reports": "التقارير",
        "settings": "الإعدادات",
        
        // أزرار التحكم
        "start-monitoring": "بدء المراقبة",
        "stop-monitoring": "إيقاف المراقبة",
        "clear-logs": "مسح السجلات",
        "refresh": "تحديث",
        
        // حالة النظام
        "connected": "متصل",
        "disconnected": "غير متصل",
        "monitoring": "جاري المراقبة",
        "stopped": "متوقف",
        
        // إحصائيات لوحة المعلومات
        "total-events": "إجمالي الأحداث",
        "critical-events": "أحداث حرجة",
        "top-source": "أكثر المصادر نشاطاً",
        "system-status": "حالة النظام",
        "events-over-time": "الأحداث عبر الوقت",
        "threat-map": "خريطة التهديدات",
        
        // جدول الأحداث
        "timestamp": "الوقت",
        "source-ip": "المصدر (IP)",
        "destination-ip": "الوجهة (IP)",
        "protocol": "البروتوكول",
        "severity": "المستوى",
        "threat-info": "معلومات التهديد",
        "actions": "الإجراءات",
        "details": "تفاصيل",
        
        // مستويات الخطورة
        "critical": "حرج",
        "high": "عالي",
        "medium": "متوسط",
        "low": "منخفض",
        "safe": "آمن",
        "suspicious": "مشبوه",
        "malicious": "ضار",
        
        // البحث والفلترة
        "search-events": "ابحث في الأحداث...",
        "advanced-filter": "فلترة متقدمة",
        "all-levels": "جميع المستويات",
        "filter-by-time": "فلترة حسب الوقت",
        "last-24h": "آخر 24 ساعة",
        "last-7d": "آخر 7 أيام",
        "last-30d": "آخر 30 يوم",
        
        // التقارير
        "daily-report": "تقرير يومي",
        "weekly-report": "تقرير أسبوعي",
        "monthly-report": "تقرير شهري",
        "generate-report": "إنشاء التقرير",
        "export-pdf": "تصدير PDF",
        "export-excel": "تصدير Excel",
        "daily-report-desc": "إنشاء تقرير شامل للأنشطة المشبوهة خلال اليوم",
        "weekly-report-desc": "ملخص الأنشطة والاتجاهات خلال الأسبوع",
        
        // الإعدادات
        "language": "اللغة",
        "theme": "المظهر",
        "toggle-mode": "تبديل الوضع",
        "dark-mode": "الوضع الليلي",
        "light-mode": "الوضع النهاري",
        "alert-settings": "إعدادات التنبيهات",
        "email-alerts": "تنبيهات البريد الإلكتروني",
        "critical-alerts": "تنبيهات الأحداث الحرجة",
        "save-settings": "حفظ الإعدادات",
        "sender-email": "بريد المرسل",
        "recipient-email": "بريد المستلم",
        "email-settings": "إعدادات البريد الإلكتروني",
        
        // النوافذ المنبثقة
        "event-details": "تفاصيل الحدث",
        "close": "إغلاق",
        "confirm": "تأكيد",
        "cancel": "إلغاء",
        
        // الرسائل
        "monitoring-started": "تم بدء المراقبة بنجاح",
        "monitoring-stopped": "تم إيقاف المراقبة",
        "logs-cleared": "تم مسح السجلات",
        "settings-saved": "تم حفظ الإعدادات",
        "report-generated": "تم إنشاء التقرير بنجاح",
        "email-sent": "تم إرسال البريد الإلكتروني",
        "error-occurred": "حدث خطأ",
        "loading": "جاري التحميل...",
        
        // إحصائيات النظام
        "cpu-usage": "استخدام المعالج",
        "memory-usage": "استخدام الذاكرة",
        "network-traffic": "حركة الشبكة",
        "disk-usage": "استخدام القرص",
        
        // أنواع الأحداث
        "safe-events": "الأحداث السليمة",
        "critical-events-list": "الأحداث الحرجة",
        "suspicious-events": "الأحداث المشبوهة",
        "malicious-events": "الأحداث الضارة",
        
        // الدائرة البيانية
        "security-overview": "نظرة عامة على الأمان",
        "safe-percentage": "نسبة الآمن",
        "suspicious-percentage": "نسبة المشبوه",
        "malicious-percentage": "نسبة الضار",
        
        // أخرى
        "no-data": "لا توجد بيانات",
        "loading-map": "جاري تحميل الخريطة...",
        "event-count": "عدد الأحداث",
        "percentage": "النسبة المئوية"
    },
    
    en: {
        // Main titles
        "dashboard": "Dashboard",
        "events": "Events",
        "reports": "Reports",
        "settings": "Settings",
        
        // Control buttons
        "start-monitoring": "Start Monitoring",
        "stop-monitoring": "Stop Monitoring",
        "clear-logs": "Clear Logs",
        "refresh": "Refresh",
        
        // System status
        "connected": "Connected",
        "disconnected": "Disconnected",
        "monitoring": "Monitoring",
        "stopped": "Stopped",
        
        // Dashboard statistics
        "total-events": "Total Events",
        "critical-events": "Critical Events",
        "top-source": "Top Source",
        "system-status": "System Status",
        "events-over-time": "Events Over Time",
        "threat-map": "Threat Map",
        
        // Events table
        "timestamp": "Timestamp",
        "source-ip": "Source IP",
        "destination-ip": "Destination IP",
        "protocol": "Protocol",
        "severity": "Severity",
        "threat-info": "Threat Info",
        "actions": "Actions",
        "details": "Details",
        
        // Severity levels
        "critical": "Critical",
        "high": "High",
        "medium": "Medium",
        "low": "Low",
        "safe": "Safe",
        "suspicious": "Suspicious",
        "malicious": "Malicious",
        
        // Search and filtering
        "search-events": "Search events...",
        "advanced-filter": "Advanced Filter",
        "all-levels": "All Levels",
        "filter-by-time": "Filter by Time",
        "last-24h": "Last 24 Hours",
        "last-7d": "Last 7 Days",
        "last-30d": "Last 30 Days",
        
        // Reports
        "daily-report": "Daily Report",
        "weekly-report": "Weekly Report",
        "monthly-report": "Monthly Report",
        "generate-report": "Generate Report",
        "export-pdf": "Export PDF",
        "export-excel": "Export Excel",
        "daily-report-desc": "Generate comprehensive report of suspicious activities for the day",
        "weekly-report-desc": "Summary of activities and trends for the week",
        
        // Settings
        "language": "Language",
        "theme": "Theme",
        "toggle-mode": "Toggle Mode",
        "dark-mode": "Dark Mode",
        "light-mode": "Light Mode",
        "alert-settings": "Alert Settings",
        "email-alerts": "Email Alerts",
        "critical-alerts": "Critical Event Alerts",
        "save-settings": "Save Settings",
        "sender-email": "Sender Email",
        "recipient-email": "Recipient Email",
        "email-settings": "Email Settings",
        
        // Modal windows
        "event-details": "Event Details",
        "close": "Close",
        "confirm": "Confirm",
        "cancel": "Cancel",
        
        // Messages
        "monitoring-started": "Monitoring started successfully",
        "monitoring-stopped": "Monitoring stopped",
        "logs-cleared": "Logs cleared",
        "settings-saved": "Settings saved",
        "report-generated": "Report generated successfully",
        "email-sent": "Email sent",
        "error-occurred": "An error occurred",
        "loading": "Loading...",
        
        // System statistics
        "cpu-usage": "CPU Usage",
        "memory-usage": "Memory Usage",
        "network-traffic": "Network Traffic",
        "disk-usage": "Disk Usage",
        
        // Event types
        "safe-events": "Safe Events",
        "critical-events-list": "Critical Events",
        "suspicious-events": "Suspicious Events",
        "malicious-events": "Malicious Events",
        
        // Pie chart
        "security-overview": "Security Overview",
        "safe-percentage": "Safe Percentage",
        "suspicious-percentage": "Suspicious Percentage",
        "malicious-percentage": "Malicious Percentage",
        
        // Others
        "no-data": "No Data",
        "loading-map": "Loading map...",
        "event-count": "Event Count",
        "percentage": "Percentage"
    },
    
    fr: {
        // Titres principaux
        "dashboard": "Tableau de Bord",
        "events": "Événements",
        "reports": "Rapports",
        "settings": "Paramètres",
        
        // Boutons de contrôle
        "start-monitoring": "Démarrer la Surveillance",
        "stop-monitoring": "Arrêter la Surveillance",
        "clear-logs": "Effacer les Journaux",
        "refresh": "Actualiser",
        
        // État du système
        "connected": "Connecté",
        "disconnected": "Déconnecté",
        "monitoring": "Surveillance",
        "stopped": "Arrêté",
        
        // Statistiques du tableau de bord
        "total-events": "Total des Événements",
        "critical-events": "Événements Critiques",
        "top-source": "Source Principale",
        "system-status": "État du Système",
        "events-over-time": "Événements dans le Temps",
        "threat-map": "Carte des Menaces",
        
        // Tableau des événements
        "timestamp": "Horodatage",
        "source-ip": "IP Source",
        "destination-ip": "IP Destination",
        "protocol": "Protocole",
        "severity": "Gravité",
        "threat-info": "Info Menace",
        "actions": "Actions",
        "details": "Détails",
        
        // Niveaux de gravité
        "critical": "Critique",
        "high": "Élevé",
        "medium": "Moyen",
        "low": "Faible",
        "safe": "Sûr",
        "suspicious": "Suspect",
        "malicious": "Malveillant",
        
        // Recherche et filtrage
        "search-events": "Rechercher des événements...",
        "advanced-filter": "Filtre Avancé",
        "all-levels": "Tous les Niveaux",
        "filter-by-time": "Filtrer par Temps",
        "last-24h": "Dernières 24 Heures",
        "last-7d": "7 Derniers Jours",
        "last-30d": "30 Derniers Jours",
        
        // Rapports
        "daily-report": "Rapport Quotidien",
        "weekly-report": "Rapport Hebdomadaire",
        "monthly-report": "Rapport Mensuel",
        "generate-report": "Générer le Rapport",
        "export-pdf": "Exporter PDF",
        "export-excel": "Exporter Excel",
        "daily-report-desc": "Générer un rapport complet des activités suspectes de la journée",
        "weekly-report-desc": "Résumé des activités et tendances de la semaine",
        
        // Paramètres
        "language": "Langue",
        "theme": "Thème",
        "toggle-mode": "Basculer le Mode",
        "dark-mode": "Mode Sombre",
        "light-mode": "Mode Clair",
        "alert-settings": "Paramètres d'Alerte",
        "email-alerts": "Alertes Email",
        "critical-alerts": "Alertes d'Événements Critiques",
        "save-settings": "Sauvegarder les Paramètres",
        "sender-email": "Email Expéditeur",
        "recipient-email": "Email Destinataire",
        "email-settings": "Paramètres Email",
        
        // Fenêtres modales
        "event-details": "Détails de l'Événement",
        "close": "Fermer",
        "confirm": "Confirmer",
        "cancel": "Annuler",
        
        // Messages
        "monitoring-started": "Surveillance démarrée avec succès",
        "monitoring-stopped": "Surveillance arrêtée",
        "logs-cleared": "Journaux effacés",
        "settings-saved": "Paramètres sauvegardés",
        "report-generated": "Rapport généré avec succès",
        "email-sent": "Email envoyé",
        "error-occurred": "Une erreur s'est produite",
        "loading": "Chargement...",
        
        // Statistiques système
        "cpu-usage": "Utilisation CPU",
        "memory-usage": "Utilisation Mémoire",
        "network-traffic": "Trafic Réseau",
        "disk-usage": "Utilisation Disque",
        
        // Types d'événements
        "safe-events": "Événements Sûrs",
        "critical-events-list": "Événements Critiques",
        "suspicious-events": "Événements Suspects",
        "malicious-events": "Événements Malveillants",
        
        // Graphique circulaire
        "security-overview": "Aperçu de la Sécurité",
        "safe-percentage": "Pourcentage Sûr",
        "suspicious-percentage": "Pourcentage Suspect",
        "malicious-percentage": "Pourcentage Malveillant",
        
        // Autres
        "no-data": "Aucune Donnée",
        "loading-map": "Chargement de la carte...",
        "event-count": "Nombre d'Événements",
        "percentage": "Pourcentage"
    }
};

// متغير لتخزين اللغة الحالية
let currentLanguage = 'ar';

// دالة تطبيق الترجمة
function applyTranslations(language) {
    currentLanguage = language;
    const langData = translations[language];
    
    if (!langData) {
        console.error('Language not supported:', language);
        return;
    }
    
    // تطبيق الترجمة على العناصر التي تحتوي على data-translate
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (langData[key]) {
            element.textContent = langData[key];
        }
    });
    
    // تطبيق الترجمة على العناصر بناءً على ID
    Object.keys(langData).forEach(key => {
        const element = document.getElementById(key);
        if (element && element.tagName !== 'SELECT' && element.tagName !== 'INPUT') {
            // تجنب تغيير النصوص في العناصر التفاعلية
            if (!element.querySelector('i') && !element.querySelector('span')) {
                element.textContent = langData[key];
            }
        }
        
        // تطبيق الترجمة على placeholder
        const placeholderElement = document.querySelector(`[placeholder*="${key}"]`);
        if (placeholderElement) {
            placeholderElement.placeholder = langData[key];
        }
    });
    
    // تطبيق الترجمة على أزرار التحكم
    updateControlButtonsText(language);
    
    // تطبيق الترجمة على عناوين الصفحات
    updatePageTitles(language);
    
    // تطبيق الترجمة على جدول الأحداث
    updateEventsTableHeaders(language);
    
    // تطبيق الترجمة على إعدادات اللغة والاتجاه
    updateLanguageSettings(language);
    
    // حفظ اللغة المختارة في التخزين المحلي
    localStorage.setItem('selectedLanguage', language);
}

// دالة تحديث نصوص أزرار التحكم
function updateControlButtonsText(language) {
    const langData = translations[language];
    
    const startBtn = document.getElementById('start-monitoring');
    const stopBtn = document.getElementById('stop-monitoring');
    const clearBtn = document.getElementById('clear-logs');
    
    if (startBtn) {
        const icon = startBtn.querySelector('i');
        startBtn.innerHTML = '';
        if (icon) startBtn.appendChild(icon);
        startBtn.appendChild(document.createTextNode(' ' + langData['start-monitoring']));
    }
    
    if (stopBtn) {
        const icon = stopBtn.querySelector('i');
        stopBtn.innerHTML = '';
        if (icon) stopBtn.appendChild(icon);
        stopBtn.appendChild(document.createTextNode(' ' + langData['stop-monitoring']));
    }
    
    if (clearBtn) {
        const icon = clearBtn.querySelector('i');
        clearBtn.innerHTML = '';
        if (icon) clearBtn.appendChild(icon);
        clearBtn.appendChild(document.createTextNode(' ' + langData['clear-logs']));
    }
}

// دالة تحديث عناوين الصفحات
function updatePageTitles(language) {
    const langData = translations[language];
    const pageTitle = document.getElementById('page-title');
    
    // تحديد الصفحة النشطة
    const activeSection = document.querySelector('.content-section.active');
    if (activeSection && pageTitle) {
        const sectionId = activeSection.id;
        if (langData[sectionId]) {
            pageTitle.textContent = langData[sectionId];
        }
    }
}

// دالة تحديث رؤوس جدول الأحداث
function updateEventsTableHeaders(language) {
    const langData = translations[language];
    const headers = document.querySelectorAll('.events-table th');
    
    const headerKeys = ['timestamp', 'source-ip', 'destination-ip', 'protocol', 'severity', 'threat-info', 'actions'];
    
    headers.forEach((header, index) => {
        if (headerKeys[index] && langData[headerKeys[index]]) {
            const icon = header.querySelector('i');
            header.innerHTML = '';
            header.appendChild(document.createTextNode(langData[headerKeys[index]]));
            if (icon) {
                header.appendChild(document.createTextNode(' '));
                header.appendChild(icon);
            }
        }
    });
}

// دالة تحديث إعدادات اللغة والاتجاه
function updateLanguageSettings(language) {
    const html = document.documentElement;
    
    // تحديث اتجاه النص
    if (language === 'ar') {
        html.setAttribute('dir', 'rtl');
        html.setAttribute('lang', 'ar');
    } else {
        html.setAttribute('dir', 'ltr');
        html.setAttribute('lang', language);
    }
    
    // تحديث عنوان الصفحة
    const langData = translations[language];
    if (langData['dashboard']) {
        document.title = langData['dashboard'] + ' - ' + 'Maltrail Alkaser';
    }
}

// دالة الحصول على النص المترجم
function getTranslation(key, language = currentLanguage) {
    const langData = translations[language];
    return langData && langData[key] ? langData[key] : key;
}

// دالة تهيئة نظام الترجمة
function initializeTranslations() {
    // استرجاع اللغة المحفوظة أو استخدام العربية كافتراضي
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'ar';
    
    // تطبيق الترجمة
    applyTranslations(savedLanguage);
    
    // تحديث قائمة اختيار اللغة
    const languageSelector = document.getElementById('language-selector');
    if (languageSelector) {
        languageSelector.value = savedLanguage;
        
        // إضافة مستمع للتغيير
        languageSelector.addEventListener('change', function() {
            applyTranslations(this.value);
        });
    }
}

// تصدير الدوال للاستخدام في ملفات أخرى
window.translations = translations;
window.applyTranslations = applyTranslations;
window.getTranslation = getTranslation;
window.initializeTranslations = initializeTranslations;

