import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { regulationsService } from '../services/api';
import { 
  Search, 
  Filter, 
  Plus, 
  Download, 
  Eye, 
  Edit, 
  Trash2,
  ChevronDown,
  FileText,
  Calendar,
  Tag
} from 'lucide-react';
import Loading from '../components/UI/Loading';
import RegulationCard from '../components/Regulations/RegulationCard';

const Regulations = () => {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const { data: regulations, isLoading } = useQuery({
    queryKey: ['regulations', { page: currentPage, search: searchQuery, category: selectedCategory, status: selectedStatus }],
    queryFn: () => regulationsService.getAll({ 
      page: currentPage, 
      search: searchQuery,
      category: selectedCategory !== 'all' ? selectedCategory : undefined,
      status: selectedStatus !== 'all' ? selectedStatus : undefined,
    }),
  });

  const { data: categories } = useQuery({
    queryKey: ['regulation-categories'],
    queryFn: () => regulationsService.getCategories(),
  });

  const defaultRegulations = [
    {
      id: 1,
      title: 'نظام مكافحة غسل الأموال',
      category: 'مالية',
      status: 'ساري',
      effective_date: '2025-01-15',
      last_updated: '2026-02-01',
      description: 'نظامFederal minimum regulations for anti-money laundering in financial institutions.',
    },
    {
      id: 2,
      title: 'لائحة حماية البيانات الشخصية',
      category: 'خصوصية',
      status: 'ساري',
      effective_date: '2024-09-01',
      last_updated: '2026-01-20',
      description: 'تحدد هذه اللائحة متطلبات حماية البيانات الشخصية في المملكة العربية السعودية.',
    },
    {
      id: 3,
      title: 'نظام أمن المعلومات',
      category: 'أمن',
      status: 'ساري',
      effective_date: '2025-03-01',
      last_updated: '2026-02-10',
      description: 'يحدد المعايير والإجراءات اللازمة لضمان أمان المعلومات.',
    },
    {
      id: 4,
      title: 'لائحة الإفصاح والشفافية',
      category: 'مالية',
      status: 'قيد المراجعة',
      effective_date: '2024-06-15',
      last_updated: '2026-01-15',
      description: 'تحدد متطلبات الإفصاح والشفافية للشركات المدرجة.',
    },
    {
      id: 5,
      title: 'نظام حوكمة الشركات',
      category: 'إدارة',
      status: 'ساري',
      effective_date: '2025-02-01',
      last_updated: '2025-12-01',
      description: 'يحدد أفضل الممارسات لحوكمة الشركات والجهات الاعتبارية.',
    },
    {
      id: 6,
      title: 'لائحة الالتزام الضريبي',
      category: 'ضرائب',
      status: 'ساري',
      effective_date: '2024-01-01',
      last_updated: '2026-01-05',
      description: 'توضح المتطلبات الضريبية والإجراءات اللازمة للامتثال.',
    },
  ];

  const displayRegulations = regulations?.data?.results || defaultRegulations;
  const displayCategories = categories?.data || ['مالية', 'خصوصية', 'أمن', 'إدارة', 'ضرائب'];

  const getStatusColor = (status) => {
    switch (status) {
      case 'ساري':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'قيد المراجعة':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'ملغي':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default:
        return 'bg-secondary-100 text-secondary-700 dark:bg-secondary-700 dark:text-secondary-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
            اللوائح والتشريعات
          </h1>
          <p className="text-secondary-500 dark:text-secondary-400 mt-1">
            استعراض وإدارة اللوائح والتشريعات
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
          <Plus className="w-4 h-4" />
          إضافة لائحة
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-secondary-800 rounded-xl p-4 shadow-sm border border-secondary-100 dark:border-secondary-700">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
            <input
              type="text"
              placeholder="البحث في اللوائح..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-10 pl-4 py-2.5 bg-secondary-50 dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 dark:text-white placeholder-secondary-400"
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="appearance-none px-4 py-2.5 pr-10 bg-secondary-50 dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 dark:text-white"
            >
              <option value="all">جميع الفئات</option>
              {displayCategories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <ChevronDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-400 pointer-events-none" />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="appearance-none px-4 py-2.5 pr-10 bg-secondary-50 dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 dark:text-white"
            >
              <option value="all">جميع الحالات</option>
              <option value="ساري">ساري</option>
              <option value="قيد المراجعة">قيد المراجعة</option>
              <option value="ملغي">ملغي</option>
            </select>
            <ChevronDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Regulations List */}
      {isLoading ? (
        <Loading />
      ) : (
        <div className="grid gap-4">
          {displayRegulations.map((regulation) => (
            <div
              key={regulation.id}
              className="bg-white dark:bg-secondary-800 rounded-xl p-5 shadow-sm border border-secondary-100 dark:border-secondary-700 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                    <FileText className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                      {regulation.title}
                    </h3>
                    <p className="text-sm text-secondary-500 dark:text-secondary-400 mt-1">
                      {regulation.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 mt-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(regulation.status)}`}>
                        <Tag className="w-3 h-3" />
                        {regulation.status}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-secondary-500 dark:text-secondary-400">
                        <Calendar className="w-3 h-3" />
                        ساري منذ: {regulation.effective_date}
                      </span>
                      <span className="text-xs text-secondary-400 dark:text-secondary-500">
                        الفئة: {regulation.category}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-lg hover:bg-secondary-100 dark:hover:bg-secondary-700 text-secondary-600 dark:text-secondary-400">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-secondary-100 dark:hover:bg-secondary-700 text-secondary-600 dark:text-secondary-400">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-secondary-100 dark:hover:bg-secondary-700 text-secondary-600 dark:text-secondary-400">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-secondary-500 dark:text-secondary-400">
          عرض {displayRegulations.length} من {regulations?.data?.count || 20} نتيجة
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-3 py-1.5 text-sm rounded-lg border border-secondary-200 dark:border-secondary-600 text-secondary-600 dark:text-secondary-400 hover:bg-secondary-50 dark:hover:bg-secondary-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            السابق
          </button>
          <span className="px-3 py-1.5 text-sm text-secondary-900 dark:text-white">
            {currentPage}
          </span>
          <button
            onClick={() => setCurrentPage((p) => p + 1)}
            className="px-3 py-1.5 text-sm rounded-lg border border-secondary-200 dark:border-secondary-600 text-secondary-600 dark:text-secondary-400 hover:bg-secondary-50 dark:hover:bg-secondary-700"
          >
            التالي
          </button>
        </div>
      </div>
    </div>
  );
};

export default Regulations;
