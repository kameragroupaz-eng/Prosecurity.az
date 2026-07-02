import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Language, string>> = {
  // Navigation
  home: { az: 'Ana səhifə', en: 'Home', ru: 'Главная' },
  products: { az: 'Məhsullar', en: 'Products', ru: 'Продукты' },
  blog: { az: 'Blog & Xəbərlər', en: 'Blog & News', ru: 'Блог и Новости' },
  contact: { az: 'Əlaqə', en: 'Contact', ru: 'Контакты' },
  downloads: { az: 'Proqramlar', en: 'Downloads', ru: 'Скачать ПО' },
  admin: { az: 'Admin Panel', en: 'Admin Panel', ru: 'Админ панель' },
  login: { az: 'Giriş', en: 'Login', ru: 'Войти' },
  logout: { az: 'Çıxış', en: 'Logout', ru: 'Выйти' },
  register: { az: 'Qeydiyyat', en: 'Register', ru: 'Регистрация' },
  myProfile: { az: 'Profilim', en: 'My Profile', ru: 'Мой профиль' },

  // UI Actions & Labels
  searchPlaceholder: { az: 'Məhsul, brend və ya kod axtar...', en: 'Search products, brand or code...', ru: 'Поиск товаров, бренда или кода...' },
  addToCart: { az: 'Səbətə əlavə et', en: 'Add to Cart', ru: 'В корзину' },
  addToWishlist: { az: 'İstək siyahısına əlavə et', en: 'Add to Wishlist', ru: 'В список желаний' },
  addedToCart: { az: 'Səbətə əlavə olundu', en: 'Added to Cart', ru: 'Добавлено в корзину' },
  cart: { az: 'Səbət', en: 'Shopping Cart', ru: 'Корзина' },
  wishlist: { az: 'İstək Siyahısı', en: 'Wishlist', ru: 'Список желаний' },
  comparison: { az: 'Müqayisə', en: 'Comparison', ru: 'Сравнение' },
  removeFromComparison: { az: 'Müqayisədən çıxar', en: 'Remove from comparison', ru: 'Удалить из сравнения' },
  compareUpTo3: { az: 'Ən çox 3 məhsul müqayisə edilə bilər', en: 'You can compare up to 3 products', ru: 'Можно сравнить до 3 товаров' },
  clearComparison: { az: 'Müqayisəni təmizlə', en: 'Clear Comparison', ru: 'Очистить сравнение' },
  compareNow: { az: 'Müqayisə et', en: 'Compare Now', ru: 'Сравнить' },
  noProductsToCompare: { az: 'Müqayisə üçün məhsul seçilməyib', en: 'No products selected for comparison', ru: 'Нет товаров для сравнения' },
  workingHours: { az: 'İş saatları', en: 'Working hours', ru: 'Рабочие часы' },
  retailPrice: { az: 'Pərakəndə Qiymət', en: 'Retail Price', ru: 'Розничная цена' },
  dealerPrice: { az: 'Dilər Qiyməti', en: 'Dealer Price', ru: 'Дилерская цена' },
  dealerRefPrice: { az: 'Pərakəndə tövsiyə qiyməti', en: 'Retail reference price', ru: 'Рекомендованная розница' },
  stockStatus: { az: 'Anbar statusu', en: 'Stock Status', ru: 'Статус склада' },
  inStock: { az: 'Anbarda var', en: 'In Stock', ru: 'В наличии' },
  lowStock: { az: 'Az qalıb', en: 'Low Stock', ru: 'Мало на складе' },
  outOfStock: { az: 'Tükənib', en: 'Out of Stock', ru: 'Нет в наличии' },
  productCode: { az: 'Məhsul kodu', en: 'Product code', ru: 'Код товара' },
  brand: { az: 'Brend', en: 'Brand', ru: 'Бренд' },
  category: { az: 'Kateqoriya', en: 'Category', ru: 'Категория' },
  specs: { az: 'Texniki Göstəricilər', en: 'Specifications', ru: 'Характеристики' },
  variants: { az: 'Seçimlər', en: 'Variants', ru: 'Варианты' },
  noSpecs: { az: 'Texniki göstərici qeyd olunmayıb', en: 'No specifications available', ru: 'Характеристики отсутствуют' },
  whatsappOrder: { az: 'WhatsApp ilə Sifariş', en: 'WhatsApp Order', ru: 'Заказ через WhatsApp' },
  details: { az: 'Ətraflı Bax', en: 'View Details', ru: 'Подробнее' },
  
  // Filtering
  allCategories: { az: 'Bütün Kateqoriyalar', en: 'All Categories', ru: 'Все категории' },
  filterByPrice: { az: 'Qiymət aralığı', en: 'Filter by Price', ru: 'Фильтр по цене' },
  filterByBrand: { az: 'Brendə görə filtrlə', en: 'Filter by Brand', ru: 'Фильтр по бренду' },
  filterByAvailability: { az: 'Mövcudluq', en: 'Availability', ru: 'Наличие' },
  sortBy: { az: 'Sırala', en: 'Sort By', ru: 'Сортировка' },
  sortPriceAsc: { az: 'Qiymət: Ucuzdan bahaya', en: 'Price: Low to High', ru: 'Цена: по возрастанию' },
  sortPriceDesc: { az: 'Qiymət: Bahadan ucuza', en: 'Price: High to Low', ru: 'Цена: по убыванию' },
  sortName: { az: 'Ada görə', en: 'By Name', ru: 'По названию' },
  noProductsFound: { az: 'Axtarışa uyğun məhsul tapılmadı', en: 'No products match your criteria', ru: 'Товаров не найдено' },

  // Cart Sliding Panel
  cartEmpty: { az: 'Səbətiniz boşdur', en: 'Your cart is empty', ru: 'Ваша корзина пуста' },
  subtotal: { az: 'Cəmi', en: 'Subtotal', ru: 'Итого' },
  checkoutWhatsApp: { az: 'WhatsApp ilə Sifarişi Tamamla', en: 'Complete Order via WhatsApp', ru: 'Оформить заказ в WhatsApp' },
  clearCart: { az: 'Səbəti təmizlə', en: 'Clear Cart', ru: 'Очистить корзину' },
  
  // Home Page sections
  heroTitle: { az: 'MÜASİR TƏHLÜKƏSİZLİK SİSTEMLƏRİ VƏ HƏLLƏRİ', en: 'ENTERPRISE SECURITY EQUIPMENT & SOLUTIONS', ru: 'ПЕРЕДОВЫЕ СИСТЕМЫ И РЕШЕНИЯ БЕЗОПАСНОСТИ' },
  heroSubtitle: { az: 'PROSECURITY.AZ - İnnovativ kamera, keçid idarəetmə və yanğın təhlükəsizliyi sistemlərinin topdan və pərakəndə satışı və quraşdırılması.', en: 'PROSECURITY.AZ - Wholesale and retail distribution, installation of smart CCTV, access control, and fire alarm systems.', ru: 'PROSECURITY.AZ - Оптовая и розничная продажа и установка интеллектуальных систем видеонаблюдения, СКУД и пожарных сигнализаций.' },
  exploreSystems: { az: 'SİSTEMLƏRİ KƏŞF ET', en: 'EXPLORE OUR SYSTEMS', ru: 'ИССЛЕДОВАТЬ СИСТЕМЫ' },
  featuredSolutions: { az: 'SEÇİLMİŞ PROFESSIONAL HƏLLƏR', en: 'FEATURED SOLUTIONS', ru: 'РЕКОМЕНДУЕМЫЕ РЕШЕНИЯ' },
  whyChooseUs: { az: 'NİYƏ BİZ?', en: 'WHY CHOOSE US', ru: 'ПОЧЕМУ МЫ?' },
  statsTitle: { az: 'RƏQƏMLƏRLƏ BİZİM UĞURLARIMIZ', en: 'OUR SUCCESS BY NUMBERS', ru: 'НАШ УСПЕХ В ЦИФРАХ' },
  testimonials: { az: 'MÜŞTƏRİ RƏYLƏRİ', en: 'TESTIMONIALS', ru: 'ОТЗЫВЫ КЛИЕНТОВ' },
  latestNews: { az: 'ƏN SON BLOG VƏ XƏBƏRLƏR', en: 'LATEST NEWS & BLOGS', ru: 'ПОСЛЕДНИЕ НОВОСТИ И БЛОГ' },
  contactCTA: { az: 'PEŞƏKAR TƏHLÜKƏSİZLİK KONSULTASİYASI ALIN', en: 'GET PROFESSIONAL SECURITY CONSULTATION', ru: 'ПОЛУЧИТЬ ПРОФЕССИОНАЛЬНУЮ КОНСУЛЬТАЦИЮ' },
  getInTouch: { az: 'Əlaqə saxlayın', en: 'Get a Free Consultation', ru: 'Связаться с нами' },
  quickLinks: { az: 'Sürətli Keçidlər', en: 'Quick Links', ru: 'Быстрые ссылки' },

  // Counters
  yearsExperience: { az: 'İllik Təcrübə', en: 'Years Experience', ru: 'Лет опыта' },
  projectsCompleted: { az: 'Uğurlu Layihə', en: 'Projects Completed', ru: 'Выполненных проектов' },
  happyCustomers: { az: 'Məmnun Müştəri', en: 'Happy Customers', ru: 'Довольных клиентов' },
  supportHours: { az: '7/24 Dəstək', en: '7/24 Support', ru: 'Поддержка 24/7' },

  // Contact Page
  contactUs: { az: 'Bizimlə Əlaqə', en: 'Contact Us', ru: 'Связаться с нами' },
  phone: { az: 'Telefon', en: 'Phone', ru: 'Телефон' },
  email: { az: 'E-poçt', en: 'Email', ru: 'Эл. почта' },
  address: { az: 'Ünvan', en: 'Address', ru: 'Адрес' },
  hours: { az: 'İş Saatları', en: 'Business Hours', ru: 'Рабочие часы' },
  writeUs: { az: 'Bizə mesaj yazın', en: 'Send us a message', ru: 'Напишите нам' },
  fullName: { az: 'Ad və Soyad', en: 'Full Name', ru: 'Имя и Фамилия' },
  message: { az: 'Mesajınız', en: 'Your Message', ru: 'Ваше сообщение' },
  sendBtn: { az: 'Mesajı Göndər', en: 'Send Message', ru: 'Отправить сообщение' },
  formSuccess: { az: 'Mesajınız uğurla göndərildi! Əlaqə saxlayacağıq.', en: 'Message sent successfully! We will contact you soon.', ru: 'Ваше сообщение успешно отправлено! Мы свяжемся с вами.' },

  // Downloads Page
  downloadsTitle: { az: 'TƏHLÜKƏSİZLİK PROQRAMLARI VƏ UTİLİTLƏRİ', en: 'SECURITY SOFTWARE & TOOL UTILITIES', ru: 'ПО И УТИЛИТЫ ДЛЯ СИСТЕМ БЕЗОПАСНОСТИ' },
  downloadsSubtitle: { az: 'Hikvision, Dahua və digər aparıcı təhlükəsizlik sistemləri üçün ən son idarəetmə və quraşdırılma proqramlarını buradan yükləyin.', en: 'Download the latest configuration and management client tools for Hikvision, Dahua, and other leading security brands.', ru: 'Загрузите официальные утилиты конфигурации и клиенты для Hikvision, Dahua и других ведущих брендов.' },
  downloadNow: { az: 'Yüklə', en: 'Download Now', ru: 'Скачать' },
  fileSize: { az: 'Fayl ölçüsü', en: 'File Size', ru: 'Размер файла' },
  version: { az: 'Versiya', en: 'Version', ru: 'Версия' },

  // Authentication Page
  welcomeBack: { az: 'Xoş gəlmisiniz', en: 'Welcome Back', ru: 'С возвращением' },
  enterCredentials: { az: 'Giriş etmək üçün məlumatları daxil edin', en: 'Enter your credentials to access your account', ru: 'Введите учетные данные для доступа' },
  createAccount: { az: 'Yeni Profil Yaradın', en: 'Create Your Profile', ru: 'Создать новый профиль' },
  joinUs: { az: 'Dilər qiymətləri və xüsusi sifariş imkanları üçün qeydiyyatdan keçin', en: 'Register to unlock dealer prices and wholesale tools', ru: 'Зарегистрируйтесь для цен дилера и оптовых заказов' },
  password: { az: 'Şifrə', en: 'Password', ru: 'Пароль' },
  rememberMe: { az: 'Məni xatırla', en: 'Remember Me', ru: 'Запомнить меня' },
  forgotPassword: { az: 'Şifrəni unutmusunuz?', en: 'Forgot Password?', ru: 'Забыли пароль?' },
  resetPassword: { az: 'Şifrəni Sıfırla', en: 'Reset Password', ru: 'Сбросить пароль' },
  backToLogin: { az: 'Giriş səhifəsinə qayıt', en: 'Back to Login', ru: 'Назад к входу' },
  sendResetEmail: { az: 'Sıfırlama linki göndər', en: 'Send Reset Link', ru: 'Отправить ссылку' },
  googleSignIn: { az: 'Google ilə Giriş', en: 'Sign In with Google', ru: 'Войти через Google' },
  noAccount: { az: 'Hesabınız yoxdur? Qeydiyyatdan keçin', en: "Don't have an account? Register", ru: 'Нет аккаунта? Зарегистрируйтесь' },
  alreadyHaveAccount: { az: 'Artıq hesabınız var? Giriş edin', en: 'Already have an account? Login', ru: 'Уже есть аккаунт? Войти' },
  requestDealerStatus: { az: 'Dilər statusu müraciəti et (Müəssisələr üçün)', en: 'Request Dealer Status (For Businesses)', ru: 'Запросить статус Дилера (Для бизнеса)' },
  companyNameInput: { az: 'Şirkət adı (Dilər müraciəti üçün)', en: 'Company Name (For Dealer requests)', ru: 'Название компании (для дилеров)' },
  phoneInput: { az: 'Mobil Telefon', en: 'Phone Number', ru: 'Номер телефона' },

  // Admin Panel
  adminDashboard: { az: 'Admin İdarəetmə Paneli', en: 'Admin Dashboard', ru: 'Панель администратора' },
  totalProducts: { az: 'Cəmi Məhsul', en: 'Total Products', ru: 'Всего товаров' },
  totalUsers: { az: 'İstifadəçilər', en: 'Total Users', ru: 'Пользователи' },
  totalOrders: { az: 'Sifarişlər', en: 'Total Orders', ru: 'Заказы' },
  revenueStats: { az: 'Gəlir Statistikası', en: 'Revenue Statistics', ru: 'Статистика выручки' },
  recentLogs: { az: 'Son Əməliyyat Loqları', en: 'Recent System Logs', ru: 'Журнал последних событий' },
  dealerApprovals: { az: 'Dilər Təsdiqləmə Sistemi', en: 'Dealer Approval Queue', ru: 'Запросы статуса дилера' },
  approveBtn: { az: 'Təsdiqlə', en: 'Approve', ru: 'Одобрить' },
  rejectBtn: { az: 'Rədd et', en: 'Reject', ru: 'Отклонить' },
  productMgmt: { az: 'Məhsul İdarəçiliyi', en: 'Product Management', ru: 'Управление товарами' },
  categoryMgmt: { az: 'Kateqoriya İdarəçiliyi', en: 'Category Management', ru: 'Управление категориями' },
  addNewProduct: { az: 'Yeni Məhsul Əlavə Et', en: 'Add New Product', ru: 'Добавить новый товар' },
  editProduct: { az: 'Məhsulu Redaktə Et', en: 'Edit Product', ru: 'Редактировать товар' },
  deleteConfirm: { az: 'Bu elementi silmək istədiyinizdən əminsiniz?', en: 'Are you sure you want to delete this?', ru: 'Вы уверены, что хотите удалить это?' },
  saveBtn: { az: 'Yadda Saxla', en: 'Save Changes', ru: 'Сохранить изменения' },
  activeUsers: { az: 'Aktiv İstifadəçilər', en: 'Active Users', ru: 'Активные пользователи' },
  deactivateUser: { az: 'Blokla', en: 'Deactivate', ru: 'Заблокировать' },
  activateUser: { az: 'Aktivləşdir', en: 'Activate', ru: 'Активировать' }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('prosecurity_lang');
    return (saved as Language) || 'az';
  });

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('prosecurity_lang', lang);
  };

  const t = (key: string): string => {
    if (!translations[key]) {
      return key;
    }
    return translations[key][language] || translations[key]['az'] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
