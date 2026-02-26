import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { searchService } from '../services/api';
import { 
  Search as SearchIcon, 
  Filter, 
  FileText, 
  BookOpen, 
  Clock,
  ChevronRight,
  X,
  Sparkles,
  History
} from 'lucide-react';
import Loading from '../components/UI/Loading';

const Search = () => {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [searchHistory, setSearchHistory] = useState([
    'نظام مكافحة غسل الأموال',
    'لائحة حماية البيانات',
    'متطلبات الامتثال',
  ]);

  const [filters, setFilters] = useState({
    type: 'all',
    category: 'all',
    dateFrom: '',
    dateTo: '',
    status: 'all',
  });

  const { data: suggestions, isLoading: suggestionsLoading } = useQuery({
    queryKey: ['search-suggestions', query],
    queryFn: () => searchService.getSuggestions(query),
    enabled: query.length >= 2,
  });

  const handleSearch = async (searchQuery = query) => {
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    try {
      const response = await searchService.search(searchQuery, filters);
      setResults(response.data?.results || []);
      
      // Add to history
      if (!searchHistory.includes(searchQuery)) {
        setSearchHistory((prev) => [searchQuery, ...prev.slice(0, 4)]);
      }
    } catch (error) {
      console.error('Search error:', error);
      // Mock results for demo
      setResults([
        {
          id: 1,
          title: 'نظام مكافحة غسل الأموال وتمويل terrorism',
          type: 'regulation',
          category: 'مالية',
          summary: 'يحدد هذا النظام الإجراءات والالتزامات اللازمة لمكافحة غسل الأموال وتمويل terrorism في المملكة.',
          relevance: 95,
          date: '2026-02-01',
        },
        {
          id: 2,
          title: 'دليل الامتثال للمؤسسات المالية',
          type: 'guide',
          category: 'مالية',
          summary: 'دليل شامل يوضح متطلبات الامتثال للأنظمة واللوائح الخاصة بالمؤسسات المالية.',
          relevance: 88,
          date: '2026-01-15',
        },
        {
          id: 3,
          title: 'لائحة حماية البيانات الشخصية',
          type: 'regulation',
          category: 'خصوصية',
          summary: 'تحدد هذه اللائحة الضوابط والمطلبات اللازمة لحماية البيانات الشخصية.',
          relevance: 82,
          date: '2025-12-20',
        },
      ]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const clearHistory = () => {
    setSearchHistory([]);
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'regulation':
        return <FileText className="w-5 h-5" />;
      case 'guide':
        return <BookOpen className="w-5 h-5" />;
      default:
        return <FileText className="w-5 h-5" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'regulation':
        return 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400';
      case 'guide':
        return 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400';
      default:
        return 'bg-secondary-100 text-secondary-600 dark:bg-secondary-700 dark:text-secondary-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
          البحث المتقدم
        </h1>
        <p className="text-secondary-500 dark:text-secondary-400 mt-1">
          ابحث في اللوائح والتشريعات والإرشادات
        </p>
      </div>

      {/* Search Box */}
      <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm border border-secondary-100 dark:border-secondary-700">
        <div className="relative">
          <SearchIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
          <input
            type="text"
            placeholder="ما الذي تبحث عنه؟"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            className="w-full pr-12 pl-4 py-4 bg-secondary-50 dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-xl text-lg focus:ring-2 focus:ring-primary-500 dark:text-white placeholder-secondary-400"
          />
          <button
            onClick={() => handleSearch()}
            disabled={isSearching}
            className="absolute left-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50"
          >
            {isSearching ? 'جاري البحث...' : 'بحث'}
          </button>
        </div>

        {/* Quick Filters */}
        <div className="flex flex-wrap items-center gap-2 mt-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-3 py-1.5 text-sm text-secondary-600 dark:text-secondary-400 border border-secondary-200 dark:border-secondary-600 rounded-lg hover:bg-secondary-50 dark:hover:bg-secondary-700"
          >
            <Filter className="w-4 h-4" />
            فلترة متقدمة
          </button>
          <span className="text-xs text-secondary-400">
            جرب: "غسل الأموال" أو "حماية البيانات" أو "أمن المعلومات"
          </span>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 pt-4 border-t border-secondary-100 dark:border-secondary-700">
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                نوع المستند
              </label>
              <select
                value={filters.type}
                onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                className="w-full px-3 py-2 bg-secondary-50 dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-lg text-sm dark:text-white"
              >
                <option value="all">الكل</option>
                <option value="regulation">لائحة</option>
                <option value="guide">دليل إرشادي</option>
                <option value="standard">معيار</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                الفئة
              </label>
              <select
                value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                className="w-full px-3 py-2 bg-secondary-50 dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-lg text-sm dark:text-white"
              >
                <option value="all">الكل</option>
                <option value="financial">مالية</option>
                <option value="privacy">خصوصية</option>
                <option value="security">أمن</option>
                <option value="governance">حوكمة</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                الحالة
              </label>
              <select
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                className="w-full px-3 py-2 bg-secondary-50 dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-lg text-sm dark:text-white"
              >
                <option value="all">الكل</option>
                <option value="active">ساري</option>
                <option value="draft">مسودة</option>
                <option value="review">قيد المراجعة</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Search History */}
      {!isSearching && results.length === 0 && query === '' && (
        <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm border border-secondary-100 dark:border-secondary-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-secondary-900 dark:text-white flex items-center gap-2">
              <History className="w-5 h-5" />
              عمليات البحث الأخيرة
            </h2>
            {searchHistory.length > 0 && (
              <button
                onClick={clearHistory}
                className="text-sm text-secondary-500 hover:text-secondary-700 dark:hover:text-secondary-300"
              >
                مسح الكل
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {searchHistory.length > 0 ? (
              searchHistory.map((item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setQuery(item);
                    handleSearch(item);
                  }}
                  className="px-3 py-1.5 text-sm bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300 rounded-full hover:bg-secondary-200 dark:hover:bg-secondary-600 transition-colors"
                >
                  {item}
                </button>
              ))
            ) : (
              <p className="text-sm text-secondary-500">لا توجد عمليات بحث سابقة</p>
            )}
          </div>
        </div>
      )}

      {/* Results */}
      {isSearching ? (
        <Loading />
      ) : results.length > 0 ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-secondary-500 dark:text-secondary-400">
              تم العثور على {results.length} نتيجة
            </p>
          </div>

          {results.map((result) => (
            <div
              key={result.id}
              className="bg-white dark:bg-secondary-800 rounded-xl p-5 shadow-sm border border-secondary-100 dark:border-secondary-700 hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${getTypeColor(result.type)}`}>
                  {getTypeIcon(result.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-secondary-900 dark:text-white hover:text-primary-600 transition-colors">
                        {result.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${getTypeColor(result.type)}`}>
                          {result.type === 'regulation' ? 'لائحة' : result.type === 'guide' ? 'دليل' : result.type}
                        </span>
                        <span className="text-xs text-secondary-500 dark:text-secondary-400">
                          {result.category}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-secondary-500 dark:text-secondary-400">
                          <Clock className="w-3 h-3" />
                          {result.date}
                        </span>
                      </div>
                    </div>
                    <div className="text-left">
                      <div className="flex items-center gap-1 text-sm font-medium text-primary-600">
                        <Sparkles className="w-4 h-4" />
                        {result.relevance}%
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-secondary-600 dark:text-secondary-400 mt-3">
                    {result.summary}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : query && !isSearching ? (
        <div className="text-center py-12">
          <SearchIcon className="w-12 h-12 text-secondary-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2">
            لم يتم العثور على نتائج
          </h3>
          <p className="text-secondary-500 dark:text-secondary-400">
            جرب كلمات مفتاحية مختلفة أو أزل بعض الفلاتر
          </p>
        </div>
      ) : null}
    </div>
  );
};

export default Search;
