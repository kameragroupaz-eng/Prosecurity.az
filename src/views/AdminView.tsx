import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, LayoutDashboard, Package, FolderTree, Users, Settings, 
  Plus, Edit2, Trash2, Check, X, ArrowUpRight, DollarSign, Activity, ShoppingBag, Eye 
} from 'lucide-react';
import { useLanguage } from '../components/LanguageContext';
import { Product, Category, UserProfile, Order, BlogPost, ActivityLog, SiteSettings, UserRole } from '../types';
import { 
  db, 
  collection, 
  getDocs, 
  doc, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  logActivity 
} from '../lib/firebase';
import { motion, AnimatePresence } from 'motion/react';
import { ImageUploader } from '../components/ImageUploader';

interface AdminViewProps {
  products: Product[];
  categories: Category[];
  users: UserProfile[];
  orders: Order[];
  logs: ActivityLog[];
  settings: SiteSettings;
  onRefreshData: () => void;
  setCurrentView: (view: string) => void;
}

export const AdminView: React.FC<AdminViewProps> = ({
  products,
  categories,
  users,
  orders,
  logs,
  settings,
  onRefreshData,
  setCurrentView
}) => {
  const { language, t } = useLanguage();

  // Active Admin Sub-tab
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'categories' | 'users' | 'settings' | 'orders'>('dashboard');

  // Order Search & Filter states
  const [orderSearchQuery, setOrderSearchQuery] = useState('');
  const [orderFilterStatus, setOrderFilterStatus] = useState<'all' | 'pending' | 'completed' | 'cancelled'>('all');
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  // Form Modals / Expandable states
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productFormData, setProductFormData] = useState({
    nameAz: '', nameEn: '', nameRu: '',
    code: '', brand: '', category: 'cctv',
    retailPrice: 100, dealerPrice: 70, stock: 10,
    badge: 'new' as 'new' | 'sale' | 'hot' | 'featured' | undefined,
    imageUrl1: '', imageUrl2: '',
    descAz: '', descEn: '', descRu: '',
    specs: [] as { nameAz: string, nameEn: string, nameRu: string, valAz: string, valEn: string, valRu: string }[]
  });

  const [newSpecNameAz, setNewSpecNameAz] = useState('');
  const [newSpecValAz, setNewSpecValAz] = useState('');

  // Category Form
  const [showCatForm, setShowCatForm] = useState(false);
  const [catNameAz, setCatNameAz] = useState('');
  const [catNameEn, setCatNameEn] = useState('');
  const [catNameRu, setCatNameRu] = useState('');
  const [catIcon, setCatIcon] = useState('Camera');

  // Site Settings Form
  const [settingPhone, setSettingPhone] = useState(settings?.phone || '077 611 77 80');
  const [settingWhatsapp, setSettingWhatsapp] = useState(settings?.whatsapp || '0776117780');
  const [settingEmail, setSettingEmail] = useState(settings?.email || 'info@prosecurity.az');
  const [settingAddressAz, setSettingAddressAz] = useState(settings?.address?.az || '');
  const [settingHoursAz, setSettingHoursAz] = useState(settings?.workingHours?.az || '');
  const [settingHeroTitleAz, setSettingHeroTitleAz] = useState(settings?.heroTitleAz || '');
  const [settingHeroSubtitleAz, setSettingHeroSubtitleAz] = useState(settings?.heroSubtitleAz || '');
  const [settingHomeBannerUrl, setSettingHomeBannerUrl] = useState(settings?.homeBannerUrl || '');
  const [settingHomePromoTextAz, setSettingHomePromoTextAz] = useState(settings?.homePromoTextAz || '');

  useEffect(() => {
    if (settings) {
      setSettingPhone(settings.phone || '077 611 77 80');
      setSettingWhatsapp(settings.whatsapp || '0776117780');
      setSettingEmail(settings.email || 'info@prosecurity.az');
      setSettingAddressAz(settings.address?.az || '');
      setSettingHoursAz(settings.workingHours?.az || '');
      setSettingHeroTitleAz(settings.heroTitleAz || '');
      setSettingHeroSubtitleAz(settings.heroSubtitleAz || '');
      setSettingHomeBannerUrl(settings.homeBannerUrl || '');
      setSettingHomePromoTextAz(settings.homePromoTextAz || '');
    }
  }, [settings]);

  // Stats calculation
  const totalRetailRevenue = orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingOrdersCount = orders.filter(o => o.status === 'pending').length;

  const handleAddSpec = () => {
    if (!newSpecNameAz || !newSpecValAz) return;
    setProductFormData(prev => ({
      ...prev,
      specs: [...prev.specs, {
        nameAz: newSpecNameAz, nameEn: newSpecNameAz, nameRu: newSpecNameAz,
        valAz: newSpecValAz, valEn: newSpecValAz, valRu: newSpecValAz
      }]
    }));
    setNewSpecNameAz('');
    setNewSpecValAz('');
  };

  const handleOpenEditProduct = (prod: Product) => {
    setEditingProduct(prod);
    setProductFormData({
      nameAz: prod.name.az, nameEn: prod.name.en, nameRu: prod.name.ru,
      code: prod.code, brand: prod.brand, category: prod.category,
      retailPrice: prod.retailPrice, dealerPrice: prod.dealerPrice, stock: prod.stock,
      badge: prod.badge,
      imageUrl1: prod.images[0] || '',
      imageUrl2: prod.images[1] || '',
      descAz: prod.description.az, descEn: prod.description.en, descRu: prod.description.ru,
      specs: prod.specifications.map(s => ({
        nameAz: s.name.az, nameEn: s.name.en, nameRu: s.name.ru,
        valAz: s.value.az, valEn: s.value.en, valRu: s.value.ru
      }))
    });
    setShowProductForm(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productFormData.imageUrl1) {
      alert('Xahiş olunur məhsulun əsas şəklini yükləyin.');
      return;
    }
    const images = [productFormData.imageUrl1];
    if (productFormData.imageUrl2) images.push(productFormData.imageUrl2);

    const specifications = productFormData.specs.map(s => ({
      name: { az: s.nameAz, en: s.nameEn, ru: s.nameRu },
      value: { az: s.valAz, en: s.valEn, ru: s.valRu }
    }));

    const prodId = editingProduct ? editingProduct.id : `prod-${Date.now()}`;

    const newProduct: Product = {
      id: prodId,
      name: { az: productFormData.nameAz, en: productFormData.nameEn, ru: productFormData.nameRu },
      code: productFormData.code,
      brand: productFormData.brand,
      category: productFormData.category,
      retailPrice: Number(productFormData.retailPrice),
      dealerPrice: Number(productFormData.dealerPrice),
      stock: Number(productFormData.stock),
      badge: productFormData.badge || undefined,
      images: images.filter(Boolean),
      description: { az: productFormData.descAz, en: productFormData.descEn, ru: productFormData.descRu },
      specifications
    };

    try {
      await setDoc(doc(db, 'products', prodId), newProduct);
      await logActivity(
        editingProduct ? 'Product Edited' : 'Product Added',
        `${editingProduct ? 'Updated' : 'Added'} camera equipment: ${productFormData.nameAz} (${productFormData.code})`
      );

      setShowProductForm(false);
      setEditingProduct(null);
      setProductFormData({
        nameAz: '', nameEn: '', nameRu: '',
        code: '', brand: '', category: 'cctv',
        retailPrice: 100, dealerPrice: 70, stock: 10,
        badge: 'new', imageUrl1: '', imageUrl2: '',
        descAz: '', descEn: '', descRu: '', specs: []
      });
      onRefreshData();
    } catch (err) {
      console.error('Error saving product to Firestore:', err);
    }
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    if (!window.confirm(t('deleteConfirm'))) return;
    try {
      await deleteDoc(doc(db, 'products', id));
      await logActivity('Product Deleted', `Removed security equipment item: ${name}`);
      onRefreshData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!catNameAz) return;
    const catId = catNameAz.toLowerCase().replace(/\s+/g, '-');

    const newCat: Category = {
      id: catId,
      name: { az: catNameAz, en: catNameEn || catNameAz, ru: catNameRu || catNameAz },
      description: { az: `${catNameAz} kateqoriyası`, en: `${catNameAz} category`, ru: `${catNameAz} категория` },
      icon: catIcon
    };

    try {
      await setDoc(doc(db, 'categories', catId), newCat);
      await logActivity('Category Created', `New equipment category initialized: ${catNameAz}`);
      setShowCatForm(false);
      setCatNameAz('');
      onRefreshData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleApproveDealer = async (user: UserProfile) => {
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        role: 'dealer',
        isApprovedDealer: true
      });
      await logActivity(
        'Dealer Approved',
        `Wholesale status approved for: ${user.fullName} of ${user.companyName || 'Private Unit'}`,
        user.email
      );
      onRefreshData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeactivateUser = async (user: UserProfile) => {
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        isActive: !user.isActive
      });
      await logActivity(
        'User Status Toggle',
        `Account of ${user.fullName} (${user.email}) toggled to: ${!user.isActive}`,
        user.email
      );
      onRefreshData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await setDoc(doc(db, 'settings', 'general'), {
        companyName: 'PROSECURITY.AZ',
        phone: settingPhone,
        whatsapp: settingWhatsapp,
        email: settingEmail,
        address: { az: settingAddressAz, en: settingAddressAz, ru: settingAddressAz },
        workingHours: { az: settingHoursAz, en: settingHoursAz, ru: settingHoursAz },
        instagram: 'https://instagram.com/prosecurity.az',
        tiktok: 'https://tiktok.com/@prosecurity.az',
        heroTitleAz: settingHeroTitleAz,
        heroSubtitleAz: settingHeroSubtitleAz,
        homeBannerUrl: settingHomeBannerUrl,
        homePromoTextAz: settingHomePromoTextAz
      });
      await logActivity('Settings Updated', 'Global enterprise contact points and home text templates modified');
      onRefreshData();
      alert('Tənzimləmələr uğurla yadda saxlanıldı!');
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, newStatus: 'pending' | 'completed' | 'cancelled') => {
    try {
      await updateDoc(doc(db, 'orders', orderId), { status: newStatus });
      await logActivity(
        'Sifariş Statusu Yeniləndi',
        `Sifarişin (${orderId}) statusu dəyişdirildi: ${newStatus}`,
        settings?.email || 'admin@prosecurity.az'
      );
      onRefreshData();
    } catch (err) {
      console.error("Error updating order status:", err);
    }
  };

  const handleDeleteOrder = async (orderId: string) => {
    if (!window.confirm(t('deleteConfirm'))) return;
    try {
      await deleteDoc(doc(db, 'orders', orderId));
      await logActivity(
        'Sifariş Silindi',
        `Sifariş sistemdən tamamilə silindi: ${orderId}`,
        settings?.email || 'admin@prosecurity.az'
      );
      onRefreshData();
    } catch (err) {
      console.error("Error deleting order:", err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10 pb-6 border-b border-gray-900">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-2xl">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-white font-sans font-extrabold text-xl sm:text-2xl uppercase tracking-wider leading-none">
              PROSECURITY.AZ
            </h1>
            <p className="text-gray-500 text-xs font-mono uppercase tracking-widest mt-1.5 font-bold">
              SYSTEM COMMAND OVERSEER
            </p>
          </div>
        </div>

        {/* Sync Indicator */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 text-green-400 font-mono text-[10px] uppercase rounded-full">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
          Database Online Syncing
        </div>
      </div>

      {/* Tabs Menu */}
      <div className="flex flex-wrap gap-2 border-b border-gray-900 pb-4 mb-8">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer ${
            activeTab === 'dashboard' ? 'bg-amber-500 text-black' : 'text-gray-400 hover:bg-gray-900'
          }`}
        >
          <LayoutDashboard className="w-4 h-4" />
          Dashboard
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer ${
            activeTab === 'orders' ? 'bg-amber-500 text-black' : 'text-gray-400 hover:bg-gray-900'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          Sifarişlər ({orders.length})
        </button>
        <button
          onClick={() => setActiveTab('products')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer ${
            activeTab === 'products' ? 'bg-amber-500 text-black' : 'text-gray-400 hover:bg-gray-900'
          }`}
        >
          <Package className="w-4 h-4" />
          {t('productMgmt')}
        </button>
        <button
          onClick={() => setActiveTab('categories')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer ${
            activeTab === 'categories' ? 'bg-amber-500 text-black' : 'text-gray-400 hover:bg-gray-900'
          }`}
        >
          <FolderTree className="w-4 h-4" />
          {t('categoryMgmt')}
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer ${
            activeTab === 'users' ? 'bg-amber-500 text-black' : 'text-gray-400 hover:bg-gray-900'
          }`}
        >
          <Users className="w-4 h-4" />
          {t('totalUsers')}
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer ${
            activeTab === 'settings' ? 'bg-amber-500 text-black' : 'text-gray-400 hover:bg-gray-900'
          }`}
        >
          <Settings className="w-4 h-4" />
          İdarəetmə
        </button>
      </div>

      {/* TAB 1: DASHBOARD STATS */}
      {activeTab === 'dashboard' && (
        <div className="space-y-8 animate-fade-in">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-[#0c0f16] to-[#06080c] border border-gray-850 rounded-2xl p-6 flex items-center justify-between shadow-lg">
              <div className="space-y-1">
                <span className="text-gray-500 text-[10px] uppercase font-mono tracking-wider font-bold block">{t('totalProducts')}</span>
                <span className="text-white text-3xl font-black font-mono">{products.length}</span>
              </div>
              <div className="p-3 bg-amber-500/15 text-amber-500 border border-amber-500/10 rounded-xl"><Package className="w-6 h-6" /></div>
            </div>

            <div className="bg-gradient-to-br from-[#0c0f16] to-[#06080c] border border-gray-850 rounded-2xl p-6 flex items-center justify-between shadow-lg">
              <div className="space-y-1">
                <span className="text-gray-500 text-[10px] uppercase font-mono tracking-wider font-bold block">{t('totalUsers')}</span>
                <span className="text-white text-3xl font-black font-mono">{users.length}</span>
              </div>
              <div className="p-3 bg-blue-500/15 text-blue-500 border border-blue-500/10 rounded-xl"><Users className="w-6 h-6" /></div>
            </div>

            <div className="bg-gradient-to-br from-[#0c0f16] to-[#06080c] border border-gray-850 rounded-2xl p-6 flex items-center justify-between shadow-lg">
              <div className="space-y-1">
                <span className="text-gray-500 text-[10px] uppercase font-mono tracking-wider font-bold block">Dilər Müraciətləri</span>
                <span className="text-white text-3xl font-black font-mono">
                  {users.filter(u => u.role === 'customer' && u.isApprovedDealer === false).length}
                </span>
              </div>
              <div className="p-3 bg-purple-500/15 text-purple-500 border border-purple-500/10 rounded-xl"><ShieldCheck className="w-6 h-6" /></div>
            </div>

            <div className="bg-gradient-to-br from-[#0c0f16] to-[#06080c] border border-gray-850 rounded-2xl p-6 flex items-center justify-between shadow-lg">
              <div className="space-y-1">
                <span className="text-gray-500 text-[10px] uppercase font-mono tracking-wider font-bold block">Ümumi Satış Məbləği</span>
                <span className="text-emerald-400 text-2xl font-black font-mono">{totalRetailRevenue} AZN</span>
              </div>
              <div className="p-3 bg-emerald-500/15 text-emerald-400 border border-emerald-500/10 rounded-xl"><DollarSign className="w-6 h-6" /></div>
            </div>
          </div>

          {/* Graphical Analytics & Business Intelligence Dashboard Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Visual Analytics Bar Chart */}
            <div className="lg:col-span-8 bg-[#0c0f16] border border-gray-850 rounded-3xl p-6 shadow-lg space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-gray-900">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-amber-500 animate-pulse" />
                  <h3 className="text-white text-sm font-bold uppercase tracking-wider font-sans">Sifariş Analitikası & Satış Bölgüsü</h3>
                </div>
                <span className="text-[10px] text-gray-500 font-mono uppercase font-bold">Dynamic Live Report</span>
              </div>

              {/* Status breakdown with animated bar chart */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* Completed */}
                <div className="bg-black/30 border border-gray-900 rounded-2xl p-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-[11px] font-sans font-bold uppercase">Tamamlanmış</span>
                    <span className="text-emerald-400 text-xs font-bold font-mono">
                      {orders.filter(o => o.status === 'completed').length} orders
                    </span>
                  </div>
                  <div className="text-white text-xl font-black font-mono">
                    {orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.totalAmount, 0)} AZN
                  </div>
                  <div className="w-full bg-gray-950 rounded-full h-2 overflow-hidden">
                    <div 
                      className="bg-emerald-500 h-2 rounded-full transition-all duration-1000" 
                      style={{ 
                        width: `${orders.length > 0 ? (orders.filter(o => o.status === 'completed').length / orders.length) * 100 : 0}%` 
                      }} 
                    />
                  </div>
                </div>

                {/* Pending */}
                <div className="bg-black/30 border border-gray-900 rounded-2xl p-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-[11px] font-sans font-bold uppercase">Gözləmədə</span>
                    <span className="text-amber-500 text-xs font-bold font-mono">
                      {orders.filter(o => o.status === 'pending').length} orders
                    </span>
                  </div>
                  <div className="text-white text-xl font-black font-mono">
                    {orders.filter(o => o.status === 'pending').reduce((sum, o) => sum + o.totalAmount, 0)} AZN
                  </div>
                  <div className="w-full bg-gray-950 rounded-full h-2 overflow-hidden">
                    <div 
                      className="bg-amber-500 h-2 rounded-full transition-all duration-1000" 
                      style={{ 
                        width: `${orders.length > 0 ? (orders.filter(o => o.status === 'pending').length / orders.length) * 100 : 0}%` 
                      }} 
                    />
                  </div>
                </div>

                {/* Cancelled */}
                <div className="bg-black/30 border border-gray-900 rounded-2xl p-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-[11px] font-sans font-bold uppercase">Ləğv Edilmiş</span>
                    <span className="text-red-400 text-xs font-bold font-mono">
                      {orders.filter(o => o.status === 'cancelled').length} orders
                    </span>
                  </div>
                  <div className="text-white text-xl font-black font-mono">
                    {orders.filter(o => o.status === 'cancelled').reduce((sum, o) => sum + o.totalAmount, 0)} AZN
                  </div>
                  <div className="w-full bg-gray-950 rounded-full h-2 overflow-hidden">
                    <div 
                      className="bg-red-500 h-2 rounded-full transition-all duration-1000" 
                      style={{ 
                        width: `${orders.length > 0 ? (orders.filter(o => o.status === 'cancelled').length / orders.length) * 100 : 0}%` 
                      }} 
                    />
                  </div>
                </div>
              </div>

              {/* Order Channel Breakout Bar */}
              <div className="p-4 bg-black/40 border border-gray-900 rounded-2xl space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400 font-sans font-bold">Sifariş Kanalları Bölgüsü</span>
                  <div className="flex gap-4 font-mono text-[10px] uppercase font-bold">
                    <span className="text-green-400">WhatsApp: {orders.filter(o => o.channel === 'whatsapp').length}</span>
                    <span className="text-amber-500">Veb Sayt: {orders.filter(o => o.channel === 'web').length}</span>
                  </div>
                </div>
                <div className="w-full bg-gray-950 rounded-full h-3 overflow-hidden flex">
                  <div 
                    className="bg-green-500 h-full transition-all duration-1000" 
                    style={{ 
                      width: `${orders.length > 0 ? (orders.filter(o => o.channel === 'whatsapp').length / orders.length) * 100 : 60}%` 
                    }} 
                    title="WhatsApp"
                  />
                  <div 
                    className="bg-amber-500 h-full transition-all duration-1000" 
                    style={{ 
                      width: `${orders.length > 0 ? (orders.filter(o => o.channel === 'web').length / orders.length) * 100 : 40}%` 
                    }} 
                    title="Veb Sayt"
                  />
                </div>
              </div>
            </div>

            {/* Quick Dealer Approve queue widget */}
            <div className="lg:col-span-4 bg-[#0c0f16] border border-gray-850 rounded-3xl p-6 shadow-lg space-y-4">
              <div className="flex items-center gap-2 pb-4 border-b border-gray-900">
                <ShieldCheck className="w-5 h-5 text-amber-500" />
                <h3 className="text-white text-sm font-bold uppercase tracking-wider font-sans">Növbədə olan Dilərlər</h3>
              </div>
              <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
                {users.filter(u => u.role === 'customer' && u.isApprovedDealer === false).length === 0 ? (
                  <p className="text-gray-500 text-xs font-sans py-4">Müraciət gözləyən yeni dilər yoxdur.</p>
                ) : (
                  users.filter(u => u.role === 'customer' && u.isApprovedDealer === false).map((u) => (
                    <div key={u.uid} className="p-4 bg-black/30 border border-gray-900 rounded-xl space-y-3">
                      <div>
                        <div className="text-white text-xs font-bold font-sans">{u.fullName}</div>
                        <div className="text-amber-500 text-[10px] font-mono tracking-wider uppercase font-bold mt-0.5">{u.companyName}</div>
                        <div className="text-gray-500 text-[10px] font-mono mt-0.5">{u.phone}</div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApproveDealer(u)}
                          className="flex-1 py-1.5 bg-amber-500 hover:bg-amber-400 text-black font-sans font-bold text-[10px] uppercase rounded-lg cursor-pointer transition-colors"
                        >
                          Təsdiqlə
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Activity Logs row */}
          <div className="bg-[#0c0f16] border border-gray-850 rounded-3xl p-6 shadow-lg space-y-4">
            <div className="flex items-center gap-2 pb-4 border-b border-gray-900">
              <Activity className="w-5 h-5 text-amber-500 animate-pulse" />
              <h3 className="text-white text-sm font-bold uppercase tracking-wider font-sans">{t('recentLogs')}</h3>
            </div>
            <div className="space-y-3 max-h-[350px] overflow-y-auto">
              {logs.length === 0 ? (
                <p className="text-gray-500 text-xs font-sans">Sistem loqu boşdur.</p>
              ) : (
                logs.slice().reverse().map((log) => (
                  <div key={log.id} className="p-3 bg-black/40 border border-gray-900 rounded-xl flex items-start gap-3">
                    <div className="text-[10px] text-amber-500 font-mono tracking-wider font-bold uppercase bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/15 shrink-0 mt-0.5">
                      Log
                    </div>
                    <div className="flex-1 space-y-0.5">
                      <div className="text-white text-xs font-semibold font-sans">{log.action}</div>
                      <div className="text-gray-400 text-[11px] font-sans leading-relaxed">{log.details}</div>
                      <div className="flex items-center gap-3 font-mono text-[9px] text-gray-500 pt-1">
                        <span>{log.userEmail || 'Guest'}</span>
                        <span>|</span>
                        <span>{new Date(log.timestamp).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB: ORDERS MANAGEMENT */}
      {activeTab === 'orders' && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider font-sans">
              Sifarişlərin İdarə Edilməsi ({orders.length} ədəd)
            </h3>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <input
                type="text"
                placeholder="Müştəri və ya Sifariş ID axtar..."
                value={orderSearchQuery}
                onChange={(e) => setOrderSearchQuery(e.target.value)}
                className="px-4 py-2 bg-black border border-gray-800 rounded-xl text-white text-xs font-sans placeholder-gray-500 w-full sm:w-64 focus:border-amber-500 focus:outline-none"
              />
              <select
                value={orderFilterStatus}
                onChange={(e) => setOrderFilterStatus(e.target.value as any)}
                className="px-4 py-2 bg-black border border-gray-800 rounded-xl text-white text-xs font-sans cursor-pointer focus:border-amber-500 focus:outline-none"
              >
                <option value="all">Bütün Statuslar</option>
                <option value="pending">Gözləmədə</option>
                <option value="completed">Tamamlanmış</option>
                <option value="cancelled">Ləğv edilmiş</option>
              </select>
            </div>
          </div>

          {/* Orders Table/Cards List */}
          <div className="bg-[#0c0f16] border border-gray-850 rounded-3xl overflow-hidden shadow-lg">
            {orders.length === 0 ? (
              <div className="p-12 text-center text-gray-500 text-xs font-sans">
                Sistemdə heç bir sifariş tapılmadı.
              </div>
            ) : (
              <div className="divide-y divide-gray-900">
                {orders
                  .filter(o => {
                    const matchesSearch = 
                      (o.customerName || '').toLowerCase().includes(orderSearchQuery.toLowerCase()) ||
                      (o.customerEmail || '').toLowerCase().includes(orderSearchQuery.toLowerCase()) ||
                      (o.id || '').toLowerCase().includes(orderSearchQuery.toLowerCase());
                    const matchesStatus = orderFilterStatus === 'all' || o.status === orderFilterStatus;
                    return matchesSearch && matchesStatus;
                  })
                  .slice()
                  .reverse()
                  .map((order) => {
                    const isExpanded = expandedOrderId === order.id;
                    return (
                      <div key={order.id} className="p-6 transition-all hover:bg-black/10">
                        {/* Order Header / Summary Row */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="text-white font-mono font-bold text-xs bg-gray-950 border border-gray-800 px-3 py-1 rounded-lg">
                              {order.id}
                            </span>
                            <span className="text-gray-400 text-xs font-sans">
                              {new Date(order.createdAt).toLocaleString()}
                            </span>
                            {/* Channel Badge */}
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                              order.channel === 'whatsapp' 
                                ? 'bg-green-500/10 text-green-400 border border-green-500/15' 
                                : 'bg-blue-500/10 text-blue-400 border border-blue-500/15'
                            }`}>
                              {order.channel}
                            </span>
                            {/* Role Badge */}
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                              order.customerRole === 'dealer' 
                                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/15' 
                                : 'bg-gray-800 text-gray-400'
                            }`}>
                              {order.customerRole}
                            </span>
                          </div>

                          <div className="flex items-center justify-between md:justify-end gap-6">
                            <div className="text-right">
                              <span className="text-gray-500 text-[10px] uppercase font-mono block">Cəmi Məbləğ</span>
                              <span className="text-amber-500 font-mono font-black text-sm">{order.totalAmount} AZN</span>
                            </div>

                            {/* Status Badge */}
                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                              order.status === 'completed' ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20' :
                              order.status === 'pending' ? 'bg-amber-500/15 text-amber-400 border border-amber-500/20' :
                              'bg-red-500/15 text-red-400 border border-red-500/20'
                            }`}>
                              {order.status === 'completed' ? 'Tamamlanıb' :
                               order.status === 'pending' ? 'Gözləyir' : 'Ləğv edilib'}
                            </span>

                            {/* Expand toggle */}
                            <button
                              onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
                              className="p-2 bg-gray-950 hover:bg-gray-900 border border-gray-800 hover:border-gray-700 text-gray-400 hover:text-white rounded-lg transition-all text-xs flex items-center gap-1 cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>{isExpanded ? 'Gizlə' : 'Detallar'}</span>
                            </button>
                          </div>
                        </div>

                        {/* Customer Information Block */}
                        <div className="mt-3 flex flex-wrap gap-x-8 gap-y-1 text-xs text-gray-400 font-sans border-t border-gray-950 pt-3">
                          <div>
                            <span className="text-gray-500">Müştəri:</span> <strong className="text-white">{order.customerName}</strong>
                          </div>
                          <div>
                            <span className="text-gray-500">Telefon:</span> <strong className="text-white">{order.customerPhone}</strong>
                          </div>
                          <div>
                            <span className="text-gray-500">E-poçt:</span> <strong className="text-white">{order.customerEmail}</strong>
                          </div>
                        </div>

                        {/* Expanded details (Items list & Action controls) */}
                        {isExpanded && (
                          <div className="mt-5 pt-4 border-t border-gray-900/60 space-y-4 animate-fade-in">
                            <h4 className="text-gray-400 text-[11px] uppercase tracking-wider font-mono font-bold">Məhsulların Siyahısı</h4>
                            <div className="bg-black/30 border border-gray-950 rounded-xl overflow-hidden divide-y divide-gray-950">
                              {order.items.map((item, idx) => (
                                <div key={idx} className="p-4 flex justify-between items-center text-xs">
                                  <div className="space-y-0.5">
                                    <div className="text-white font-bold font-sans">{item.name}</div>
                                    <div className="text-gray-500 font-mono text-[10px]">
                                      Kod: {item.code} {item.variantSelected ? `| Seçim: ${item.variantSelected}` : ''}
                                    </div>
                                  </div>
                                  <div className="text-right font-mono">
                                    <div className="text-gray-300">{item.quantity} ədəd x {item.price} AZN</div>
                                    <div className="text-amber-500 font-bold">{item.quantity * item.price} AZN</div>
                                  </div>
                                </div>
                              ))}
                            </div>

                            {/* Order Status Action Controls */}
                            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <button
                                  onClick={() => handleUpdateOrderStatus(order.id, 'completed')}
                                  disabled={order.status === 'completed'}
                                  className={`px-3 py-1.5 rounded-lg text-[10px] font-sans font-bold uppercase tracking-wider cursor-pointer transition-colors flex items-center gap-1.5 ${
                                    order.status === 'completed'
                                      ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/10 cursor-not-allowed'
                                      : 'bg-emerald-500 text-black hover:bg-emerald-400'
                                  }`}
                                >
                                  <Check className="w-3.5 h-3.5" />
                                  Tamamla
                                </button>
                                <button
                                  onClick={() => handleUpdateOrderStatus(order.id, 'pending')}
                                  disabled={order.status === 'pending'}
                                  className={`px-3 py-1.5 rounded-lg text-[10px] font-sans font-bold uppercase tracking-wider cursor-pointer transition-colors flex items-center gap-1.5 ${
                                    order.status === 'pending'
                                      ? 'bg-amber-500/10 text-amber-500 border border-amber-500/10 cursor-not-allowed'
                                      : 'bg-amber-500 text-black hover:bg-amber-400'
                                  }`}
                                >
                                  <Activity className="w-3.5 h-3.5" />
                                  Gözləməyə Al
                                </button>
                                <button
                                  onClick={() => handleUpdateOrderStatus(order.id, 'cancelled')}
                                  disabled={order.status === 'cancelled'}
                                  className={`px-3 py-1.5 rounded-lg text-[10px] font-sans font-bold uppercase tracking-wider cursor-pointer transition-colors flex items-center gap-1.5 ${
                                    order.status === 'cancelled'
                                      ? 'bg-red-500/10 text-red-500 border border-red-500/10 cursor-not-allowed'
                                      : 'bg-red-500 text-white hover:bg-red-400'
                                  }`}
                                >
                                  <X className="w-3.5 h-3.5" />
                                  Ləğv Et
                                </button>
                              </div>

                              <button
                                onClick={() => handleDeleteOrder(order.id)}
                                className="px-3 py-1.5 bg-transparent hover:bg-red-500/10 border border-gray-900 hover:border-red-500/20 text-gray-500 hover:text-red-400 text-[10px] font-sans font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer"
                              >
                                Sifarişi Sil
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: PRODUCTS CRUD */}
      {activeTab === 'products' && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex justify-between items-center">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider font-sans">
              Məhsulların Siyahısı ({products.length} ədəd)
            </h3>
            <button
              onClick={() => { setEditingProduct(null); setShowProductForm(true); }}
              className="flex items-center gap-1.5 px-4 py-2 bg-amber-500 text-black font-sans font-bold text-xs uppercase rounded-xl shadow-md cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              {t('addNewProduct')}
            </button>
          </div>

          {/* Product form overlay */}
          {showProductForm && (
            <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
              <div className="bg-[#0c0e14] border border-gray-800 rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 space-y-6 relative shadow-2xl">
                <button
                  onClick={() => setShowProductForm(false)}
                  className="absolute top-4 right-4 p-2 bg-gray-900 border border-gray-800 rounded-full text-gray-400 hover:text-white"
                >
                  <X className="w-4.5 h-4.5" />
                </button>

                <h3 className="text-white text-lg font-bold uppercase tracking-wide font-sans border-b border-gray-900 pb-3">
                  {editingProduct ? t('editProduct') : t('addNewProduct')}
                </h3>

                <form onSubmit={handleSaveProduct} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-gray-400 text-[10px] uppercase font-mono font-bold">Məhsul adı (AZ)</label>
                      <input
                        type="text"
                        required
                        value={productFormData.nameAz}
                        onChange={(e) => setProductFormData(prev => ({ ...prev, nameAz: e.target.value }))}
                        className="w-full px-3 py-2 bg-black border border-gray-800 rounded-lg text-white text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-gray-400 text-[10px] uppercase font-mono font-bold">Name (EN)</label>
                      <input
                        type="text"
                        required
                        value={productFormData.nameEn}
                        onChange={(e) => setProductFormData(prev => ({ ...prev, nameEn: e.target.value }))}
                        className="w-full px-3 py-2 bg-black border border-gray-800 rounded-lg text-white text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-gray-400 text-[10px] uppercase font-mono font-bold">Название (RU)</label>
                      <input
                        type="text"
                        required
                        value={productFormData.nameRu}
                        onChange={(e) => setProductFormData(prev => ({ ...prev, nameRu: e.target.value }))}
                        className="w-full px-3 py-2 bg-black border border-gray-800 rounded-lg text-white text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="space-y-1">
                      <label className="text-gray-400 text-[10px] uppercase font-mono font-bold">Kod</label>
                      <input
                        type="text"
                        required
                        value={productFormData.code}
                        onChange={(e) => setProductFormData(prev => ({ ...prev, code: e.target.value }))}
                        className="w-full px-3 py-2 bg-black border border-gray-800 rounded-lg text-white text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-gray-400 text-[10px] uppercase font-mono font-bold">Brend</label>
                      <input
                        type="text"
                        required
                        value={productFormData.brand}
                        onChange={(e) => setProductFormData(prev => ({ ...prev, brand: e.target.value }))}
                        className="w-full px-3 py-2 bg-black border border-gray-800 rounded-lg text-white text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-gray-400 text-[10px] uppercase font-mono font-bold">Kateqoriya</label>
                      <select
                        value={productFormData.category}
                        onChange={(e) => setProductFormData(prev => ({ ...prev, category: e.target.value }))}
                        className="w-full px-3 py-2 bg-black border border-gray-800 rounded-lg text-gray-300 text-xs focus:outline-none"
                      >
                        {categories.map((c) => (
                          <option key={c.id} value={c.id}>{c.name.az}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-gray-400 text-[10px] uppercase font-mono font-bold">Badge</label>
                      <select
                        value={productFormData.badge || ''}
                        onChange={(e) => setProductFormData(prev => ({ ...prev, badge: (e.target.value as any) || undefined }))}
                        className="w-full px-3 py-2 bg-black border border-gray-800 rounded-lg text-gray-300 text-xs focus:outline-none"
                      >
                        <option value="">Yoxdur</option>
                        <option value="new">New</option>
                        <option value="sale">Sale</option>
                        <option value="hot">Hot</option>
                        <option value="featured">Featured</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-gray-400 text-[10px] uppercase font-mono font-bold">Pərakəndə Qiymət (AZN)</label>
                      <input
                        type="number"
                        required
                        value={productFormData.retailPrice}
                        onChange={(e) => setProductFormData(prev => ({ ...prev, retailPrice: Number(e.target.value) }))}
                        className="w-full px-3 py-2 bg-black border border-gray-800 rounded-lg text-white text-xs font-mono"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-gray-400 text-[10px] uppercase font-mono font-bold">Dilər Qiyməti (AZN)</label>
                      <input
                        type="number"
                        required
                        value={productFormData.dealerPrice}
                        onChange={(e) => setProductFormData(prev => ({ ...prev, dealerPrice: Number(e.target.value) }))}
                        className="w-full px-3 py-2 bg-black border border-gray-800 rounded-lg text-white text-xs font-mono"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-gray-400 text-[10px] uppercase font-mono font-bold">Anbar Sayı (Stock)</label>
                      <input
                        type="number"
                        required
                        value={productFormData.stock}
                        onChange={(e) => setProductFormData(prev => ({ ...prev, stock: Number(e.target.value) }))}
                        className="w-full px-3 py-2 bg-black border border-gray-800 rounded-lg text-white text-xs font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <ImageUploader
                      id="product-image-1"
                      label="Məhsul Şəkli (Əsas)"
                      value={productFormData.imageUrl1}
                      onChange={(base64) => setProductFormData(prev => ({ ...prev, imageUrl1: base64 }))}
                      onClear={() => setProductFormData(prev => ({ ...prev, imageUrl1: '' }))}
                    />
                    <ImageUploader
                      id="product-image-2"
                      label="Məhsul Şəkli (Köməkçi - Könüllü)"
                      value={productFormData.imageUrl2}
                      onChange={(base64) => setProductFormData(prev => ({ ...prev, imageUrl2: base64 }))}
                      onClear={() => setProductFormData(prev => ({ ...prev, imageUrl2: '' }))}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-gray-400 text-[10px] uppercase font-mono font-bold">Təsvir (AZ)</label>
                      <textarea
                        value={productFormData.descAz}
                        onChange={(e) => setProductFormData(prev => ({ ...prev, descAz: e.target.value }))}
                        rows={3}
                        className="w-full px-3 py-2 bg-black border border-gray-800 rounded-lg text-white text-xs resize-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-gray-400 text-[10px] uppercase font-mono font-bold">Description (EN)</label>
                      <textarea
                        value={productFormData.descEn}
                        onChange={(e) => setProductFormData(prev => ({ ...prev, descEn: e.target.value }))}
                        rows={3}
                        className="w-full px-3 py-2 bg-black border border-gray-800 rounded-lg text-white text-xs resize-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-gray-400 text-[10px] uppercase font-mono font-bold">Описание (RU)</label>
                      <textarea
                        value={productFormData.descRu}
                        onChange={(e) => setProductFormData(prev => ({ ...prev, descRu: e.target.value }))}
                        rows={3}
                        className="w-full px-3 py-2 bg-black border border-gray-800 rounded-lg text-white text-xs resize-none"
                      />
                    </div>
                  </div>

                  {/* Specifications sub-add tool */}
                  <div className="space-y-2 border-t border-gray-900 pt-4">
                    <label className="text-gray-400 text-[10px] uppercase font-mono font-bold block">Texniki Göstəricilər ({productFormData.specs.length})</label>
                    
                    {/* Added specs row */}
                    {productFormData.specs.map((s, i) => (
                      <div key={i} className="flex items-center justify-between text-xs p-2 bg-black/65 border border-gray-900 rounded-lg">
                        <span className="font-bold text-gray-300 font-mono text-[10px]">{s.nameAz}: <span className="text-amber-500 font-normal font-sans">{s.valAz}</span></span>
                        <button
                          type="button"
                          onClick={() => setProductFormData(prev => ({ ...prev, specs: prev.specs.filter((_, idx) => idx !== i) }))}
                          className="text-red-500 text-[10px] font-bold"
                        >
                          Sil
                        </button>
                      </div>
                    ))}

                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Göstərici adı (məs. Gecəgörmə)"
                        value={newSpecNameAz}
                        onChange={(e) => setNewSpecNameAz(e.target.value)}
                        className="px-3 py-1.5 bg-black border border-gray-800 rounded-lg text-xs"
                      />
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Dəyəri (məs. 30 metr)"
                          value={newSpecValAz}
                          onChange={(e) => setNewSpecValAz(e.target.value)}
                          className="flex-1 px-3 py-1.5 bg-black border border-gray-800 rounded-lg text-xs"
                        />
                        <button
                          type="button"
                          onClick={handleAddSpec}
                          className="px-3 py-1.5 bg-amber-500 text-black font-bold text-xs rounded-lg"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase rounded-xl tracking-wider shadow-md"
                  >
                    Yadda Saxla
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* Simple Product table list */}
          <div className="bg-[#0c0f16] border border-gray-850 rounded-3xl overflow-hidden shadow-lg">
            <div className="overflow-x-auto">
              <table className="w-full text-left font-sans text-xs sm:text-sm">
                <thead>
                  <tr className="bg-black text-gray-500 uppercase tracking-widest font-mono text-[9px] border-b border-gray-900">
                    <th className="px-6 py-4">Avadanlıq</th>
                    <th className="px-6 py-4">Kod</th>
                    <th className="px-6 py-4 font-mono">Pərakəndə / Dilər</th>
                    <th className="px-6 py-4">Stock</th>
                    <th className="px-6 py-4 text-center">Əməliyyat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-900">
                  {products.map((prod) => (
                    <tr key={prod.id} className="hover:bg-gray-900/30 transition-all">
                      <td className="px-6 py-4 flex items-center gap-3">
                        <img src={prod.images[0]} alt="" className="w-10 h-10 object-cover rounded-lg border border-gray-800" referrerPolicy="no-referrer" />
                        <div>
                          <div className="text-white font-bold leading-tight line-clamp-1">{prod.name.az}</div>
                          <div className="text-gray-500 text-[10px] font-mono uppercase tracking-wider">{prod.brand}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-mono text-[11px] text-gray-400">{prod.code}</td>
                      <td className="px-6 py-4 font-mono text-gray-300">
                        <span className="text-amber-500">{prod.retailPrice} AZN</span> / <span className="text-amber-400/80">{prod.dealerPrice} AZN</span>
                      </td>
                      <td className="px-6 py-4">
                        {prod.stock === 0 ? (
                          <span className="text-red-500 font-bold font-mono">Tükənib</span>
                        ) : (
                          <span className="text-emerald-500 font-mono">{prod.stock} ədəd</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => handleOpenEditProduct(prod)}
                            className="p-1.5 bg-gray-900 hover:bg-gray-800 border border-gray-800 rounded-lg text-gray-400 hover:text-amber-500 transition-colors"
                            title="Redaktə et"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(prod.id, prod.name.az)}
                            className="p-1.5 bg-gray-900 hover:bg-red-500/10 border border-gray-800 rounded-lg text-gray-400 hover:text-red-500 transition-colors"
                            title="Sil"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: CATEGORIES CRUD */}
      {activeTab === 'categories' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start animate-fade-in">
          
          {/* Add form */}
          <div className="md:col-span-5 bg-[#0c0f16] border border-gray-850 rounded-3xl p-6 shadow-lg space-y-4">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider font-sans pb-3 border-b border-gray-900">
              Yeni Kateqoriya
            </h3>
            <form onSubmit={handleAddCategory} className="space-y-4">
              <div className="space-y-1">
                <label className="text-gray-400 text-[10px] uppercase font-mono font-bold block">Kateqoriya adı (AZ) *</label>
                <input
                  type="text"
                  required
                  value={catNameAz}
                  onChange={(e) => setCatNameAz(e.target.value)}
                  className="w-full px-3 py-2 bg-black border border-gray-800 rounded-lg text-white text-xs"
                  placeholder="Məsələn: Siqnalizasiya"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-400 text-[10px] uppercase font-mono font-bold block">Category Name (EN)</label>
                <input
                  type="text"
                  value={catNameEn}
                  onChange={(e) => setCatNameEn(e.target.value)}
                  className="w-full px-3 py-2 bg-black border border-gray-800 rounded-lg text-white text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-400 text-[10px] uppercase font-mono font-bold block">Название (RU)</label>
                <input
                  type="text"
                  value={catNameRu}
                  onChange={(e) => setCatNameRu(e.target.value)}
                  className="w-full px-3 py-2 bg-black border border-gray-800 rounded-lg text-white text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-400 text-[10px] uppercase font-mono font-bold block">İkon tipi (Lucide name)</label>
                <select
                  value={catIcon}
                  onChange={(e) => setCatIcon(e.target.value)}
                  className="w-full px-3 py-2 bg-black border border-gray-800 rounded-lg text-gray-300 text-xs"
                >
                  <option value="Camera">Camera (Kamera)</option>
                  <option value="ShieldAlert">ShieldAlert (Keçid İdarəçiliyi)</option>
                  <option value="Flame">Flame (Yanğın söndürmə)</option>
                  <option value="Cpu">Cpu (Şəbəkə təhlükəsizliyi)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase rounded-xl tracking-wider shadow-md"
              >
                Yarat
              </button>
            </form>
          </div>

          {/* List of categories */}
          <div className="md:col-span-7 bg-[#0c0f16] border border-gray-850 rounded-3xl p-6 shadow-lg space-y-4">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider font-sans pb-3 border-b border-gray-900">
              Mövcud Kateqoriyalar ({categories.length})
            </h3>
            <div className="space-y-3">
              {categories.map((cat) => (
                <div key={cat.id} className="p-4 bg-black/35 border border-gray-900 rounded-xl flex items-center justify-between">
                  <div>
                    <div className="text-white font-bold text-sm font-sans">{cat.name.az}</div>
                    <div className="text-gray-500 text-[10px] font-mono mt-0.5">ID: {cat.id} | Icon: {cat.icon}</div>
                  </div>
                  <button
                    onClick={async () => {
                      if (!window.confirm(t('deleteConfirm'))) return;
                      await deleteDoc(doc(db, 'categories', cat.id));
                      await logActivity('Category Removed', `Deleted equipment category: ${cat.name.az}`);
                      onRefreshData();
                    }}
                    className="p-2 bg-gray-900 hover:bg-red-500/10 border border-gray-800 rounded-lg text-gray-500 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: USERS ROLE ASSIGNMENT */}
      {activeTab === 'users' && (
        <div className="bg-[#0c0f16] border border-gray-850 rounded-3xl overflow-hidden shadow-lg animate-fade-in">
          <div className="p-6 border-b border-gray-900">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider font-sans">
              İstifadəçilərin siyahısı ({users.length} qeyd)
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left font-sans text-xs sm:text-sm">
              <thead>
                <tr className="bg-black text-gray-500 uppercase tracking-widest font-mono text-[9px] border-b border-gray-900">
                  <th className="px-6 py-4">Ad və Soyad</th>
                  <th className="px-6 py-4">E-poçt</th>
                  <th className="px-6 py-4">Telefon</th>
                  <th className="px-6 py-4">Status / Role</th>
                  <th className="px-6 py-4 text-center">Əməliyyatlar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-900">
                {users.map((u) => (
                  <tr key={u.uid} className="hover:bg-gray-900/30 transition-all">
                    <td className="px-6 py-4">
                      <div className="text-white font-bold font-sans">{u.fullName}</div>
                      {u.companyName && <div className="text-amber-500 text-[10px] font-mono mt-0.5">{u.companyName}</div>}
                    </td>
                    <td className="px-6 py-4 font-mono text-gray-400">{u.email}</td>
                    <td className="px-6 py-4 font-mono text-gray-400">{u.phone || '-'}</td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider w-fit ${
                          u.role === 'admin' ? 'bg-amber-500 text-black' :
                          u.role === 'dealer' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400'
                        }`}>
                          {u.role}
                        </span>
                        {u.isApprovedDealer === false && (
                          <span className="text-[10px] font-mono text-amber-500 italic">Dilər müraciəti gözləyir</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex justify-center gap-2">
                        {u.role === 'customer' && u.isApprovedDealer === false && (
                          <button
                            onClick={() => handleApproveDealer(u)}
                            className="px-3 py-1 bg-green-600 hover:bg-green-500 text-white font-sans font-bold text-[10px] uppercase rounded-lg cursor-pointer"
                          >
                            Diləri Təsdiqlə
                          </button>
                        )}
                        <button
                          onClick={() => handleDeactivateUser(u)}
                          className={`px-3 py-1 font-sans font-bold text-[10px] uppercase rounded-lg border cursor-pointer ${
                            u.isActive 
                              ? 'border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/20' 
                              : 'border-green-500/20 bg-green-500/10 text-green-400 hover:bg-green-500/20'
                          }`}
                        >
                          {u.isActive ? t('deactivateUser') : t('activateUser')}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: SITE SETTINGS */}
      {activeTab === 'settings' && (
        <div className="max-w-2xl bg-[#0c0f16] border border-gray-850 rounded-3xl p-6 sm:p-8 shadow-lg animate-fade-in">
          <h3 className="text-white text-sm font-bold uppercase tracking-wider font-sans pb-3 border-b border-gray-900 mb-6">
            Biznes və Əlaqə Parametrləri
          </h3>
          <form onSubmit={handleUpdateSettings} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-gray-400 text-[10px] uppercase font-mono font-bold block">Şirkət Adı</label>
              <input
                type="text"
                disabled
                value="PROSECURITY.AZ"
                className="w-full px-3 py-2.5 bg-black border border-gray-800 rounded-lg text-gray-500 font-sans font-bold cursor-not-allowed"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-gray-400 text-[10px] uppercase font-mono font-bold block">Biznes Telefonu</label>
                <input
                  type="text"
                  required
                  value={settingPhone}
                  onChange={(e) => setSettingPhone(e.target.value)}
                  className="w-full px-3 py-2.5 bg-black border border-gray-800 rounded-lg text-white font-sans font-medium"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-gray-400 text-[10px] uppercase font-mono font-bold block">WhatsApp Sifariş Nömrəsi</label>
                <input
                  type="text"
                  required
                  value={settingWhatsapp}
                  onChange={(e) => setSettingWhatsapp(e.target.value)}
                  className="w-full px-3 py-2.5 bg-black border border-gray-800 rounded-lg text-white font-sans font-medium"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-gray-400 text-[10px] uppercase font-mono font-bold block">Email Ünvanı</label>
              <input
                type="email"
                required
                value={settingEmail}
                onChange={(e) => setSettingEmail(e.target.value)}
                className="w-full px-3 py-2.5 bg-black border border-gray-800 rounded-lg text-white font-sans font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-gray-400 text-[10px] uppercase font-mono font-bold block">Ofis Ünvanı (AZ)</label>
              <input
                type="text"
                required
                value={settingAddressAz}
                onChange={(e) => setSettingAddressAz(e.target.value)}
                className="w-full px-3 py-2.5 bg-black border border-gray-800 rounded-lg text-white font-sans font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-gray-400 text-[10px] uppercase font-mono font-bold block">İş Saatları (AZ)</label>
              <input
                type="text"
                required
                value={settingHoursAz}
                onChange={(e) => setSettingHoursAz(e.target.value)}
                className="w-full px-3 py-2.5 bg-black border border-gray-800 rounded-lg text-white font-sans font-medium"
              />
            </div>

            <div className="border-t border-gray-900 pt-5 mt-5 space-y-4">
              <h4 className="text-amber-500 text-[11px] font-mono font-bold uppercase tracking-wider">
                Ana Səhifə Şüarları və Dizayn Şablonu (Real-time Update)
              </h4>
              
              <div className="space-y-1.5">
                <label className="text-gray-400 text-[10px] uppercase font-mono font-bold block">Əsas Reklam Başlığı (AZ)</label>
                <input
                  type="text"
                  value={settingHeroTitleAz}
                  onChange={(e) => setSettingHeroTitleAz(e.target.value)}
                  placeholder="Məsələn: MÜASİR TƏHLÜKƏSİZLİK SİSTEMLƏRİ VƏ HƏLLƏRİ"
                  className="w-full px-3 py-2.5 bg-black border border-gray-800 rounded-lg text-white font-sans font-medium"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-gray-400 text-[10px] uppercase font-mono font-bold block">Alt Reklam Mətni (AZ)</label>
                <textarea
                  value={settingHeroSubtitleAz}
                  onChange={(e) => setSettingHeroSubtitleAz(e.target.value)}
                  placeholder="Məsələn: PROSECURITY.AZ - İnnovativ kamera, keçid idarəetmə və yanğın sistemləri..."
                  rows={2}
                  className="w-full px-3 py-2.5 bg-black border border-gray-800 rounded-lg text-white font-sans font-medium text-xs leading-relaxed"
                />
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <ImageUploader
                    id="setting-banner"
                    label="Özəl Banner Şəkli"
                    value={settingHomeBannerUrl}
                    onChange={(base64) => setSettingHomeBannerUrl(base64)}
                    onClear={() => setSettingHomeBannerUrl('')}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-gray-400 text-[10px] uppercase font-mono font-bold block">Özəl Kampaniya Mətni</label>
                  <input
                    type="text"
                    value={settingHomePromoTextAz}
                    onChange={(e) => setSettingHomePromoTextAz(e.target.value)}
                    placeholder="Məsələn: Quraşdırıcılara 15% endirim"
                    className="w-full px-3 py-2.5 bg-black border border-gray-800 rounded-lg text-white font-sans font-medium text-xs"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-black font-sans font-bold text-xs uppercase rounded-xl tracking-wider shadow-md hover:brightness-105"
            >
              Parametrləri Yadda Saxla
            </button>
          </form>
        </div>
      )}

    </div>
  );
};
