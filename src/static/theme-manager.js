// مدير المظهر (الوضع الليلي والنهاري)
class ThemeManager {
    constructor() {
        this.currentTheme = 'dark'; // المظهر الافتراضي
        this.init();
    }

    // تهيئة مدير المظهر
    init() {
        // استرجاع المظهر المحفوظ أو استخدام الافتراضي
        const savedTheme = localStorage.getItem('selectedTheme') || 'dark';
        this.setTheme(savedTheme);
        
        // ربط أزرار تبديل المظهر
        this.bindToggleButtons();
        
        // مراقبة تفضيلات النظام
        this.watchSystemPreference();
    }

    // تطبيق المظهر
    setTheme(theme) {
        this.currentTheme = theme;
        const html = document.documentElement;
        
        if (theme === 'light') {
            html.setAttribute('data-theme', 'light');
        } else {
            html.removeAttribute('data-theme');
        }
        
        // تحديث أيقونة زر التبديل
        this.updateToggleButton();
        
        // حفظ المظهر في التخزين المحلي
        localStorage.setItem('selectedTheme', theme);
        
        // إرسال حدث تغيير المظهر
        this.dispatchThemeChangeEvent(theme);
    }

    // تبديل المظهر
    toggleTheme() {
        const newTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme);
    }

    // تحديث زر التبديل
    updateToggleButton() {
        const toggleBtn = document.getElementById('toggle-dark-mode');
        if (!toggleBtn) return;

        const icon = toggleBtn.querySelector('i');
        const text = toggleBtn.querySelector('span');
        
        if (this.currentTheme === 'dark') {
            if (icon) {
                icon.className = 'fas fa-sun';
            }
            if (text) {
                text.textContent = getTranslation('light-mode');
            }
        } else {
            if (icon) {
                icon.className = 'fas fa-moon';
            }
            if (text) {
                text.textContent = getTranslation('dark-mode');
            }
        }
    }

    // ربط أزرار التبديل
    bindToggleButtons() {
        const toggleBtn = document.getElementById('toggle-dark-mode');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                this.toggleTheme();
            });
        }

        // دعم اختصار لوحة المفاتيح
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'l') {
                e.preventDefault();
                this.toggleTheme();
            }
        });
    }

    // مراقبة تفضيلات النظام
    watchSystemPreference() {
        if (window.matchMedia) {
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            
            // التحقق من عدم وجود تفضيل محفوظ
            if (!localStorage.getItem('selectedTheme')) {
                const systemTheme = mediaQuery.matches ? 'dark' : 'light';
                this.setTheme(systemTheme);
            }
            
            // مراقبة تغييرات تفضيلات النظام
            mediaQuery.addEventListener('change', (e) => {
                // تطبيق تفضيل النظام فقط إذا لم يكن هناك تفضيل محفوظ
                if (!localStorage.getItem('selectedTheme')) {
                    const systemTheme = e.matches ? 'dark' : 'light';
                    this.setTheme(systemTheme);
                }
            });
        }
    }

    // إرسال حدث تغيير المظهر
    dispatchThemeChangeEvent(theme) {
        const event = new CustomEvent('themeChanged', {
            detail: { theme: theme }
        });
        document.dispatchEvent(event);
    }

    // الحصول على المظهر الحالي
    getCurrentTheme() {
        return this.currentTheme;
    }

    // التحقق من كون المظهر داكن
    isDarkTheme() {
        return this.currentTheme === 'dark';
    }

    // التحقق من كون المظهر فاتح
    isLightTheme() {
        return this.currentTheme === 'light';
    }

    // تطبيق مظهر مخصص للرسوم البيانية
    getChartTheme() {
        if (this.isDarkTheme()) {
            return {
                backgroundColor: 'transparent',
                textColor: '#e1e1e1',
                gridColor: '#3e424a',
                borderColor: '#3e424a'
            };
        } else {
            return {
                backgroundColor: 'transparent',
                textColor: '#212529',
                gridColor: '#dee2e6',
                borderColor: '#dee2e6'
            };
        }
    }

    // تطبيق مظهر مخصص للجداول
    getTableTheme() {
        if (this.isDarkTheme()) {
            return {
                headerBg: '#252830',
                rowBg: '#1a1c23',
                alternateRowBg: '#252830',
                borderColor: '#3e424a',
                textColor: '#e1e1e1'
            };
        } else {
            return {
                headerBg: '#f8f9fa',
                rowBg: '#ffffff',
                alternateRowBg: '#f8f9fa',
                borderColor: '#dee2e6',
                textColor: '#212529'
            };
        }
    }

    // تطبيق مظهر مخصص للنوافذ المنبثقة
    getModalTheme() {
        if (this.isDarkTheme()) {
            return {
                backgroundColor: '#252830',
                borderColor: '#3e424a',
                textColor: '#e1e1e1',
                overlayColor: 'rgba(0, 0, 0, 0.7)'
            };
        } else {
            return {
                backgroundColor: '#ffffff',
                borderColor: '#dee2e6',
                textColor: '#212529',
                overlayColor: 'rgba(0, 0, 0, 0.5)'
            };
        }
    }
}

// إنشاء مثيل مدير المظهر
const themeManager = new ThemeManager();

// تصدير للاستخدام في ملفات أخرى
window.themeManager = themeManager;

