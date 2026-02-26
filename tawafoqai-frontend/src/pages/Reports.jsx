import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { FileText, Download, Eye, Calendar, Filter } from 'lucide-react';

const Reports = () => {
  const { t } = useLanguage();

  const reports = [
    {
      id: 1,
      title: 'تقرير الامتثال الربع سنوي - Q4 2025',
      type: 'compliance',
      date: '2026-01-15',
      status: 'جاهز',
      project: 'شركة زين للاتصالات',
    },
    {
      id: 2,
      title: 'تحليل الفجوات - مشروع التحول الرقمي',
      type: 'gap-analysis',
      date: '2026-01-20',
      status: 'جاهز',
      project: 'شركة أرامكو',
    },
    {
      id: 3,
      title: 'تقرير الامتثال السنوي 2025',
      type: 'annual',
      date: '2026-02-01',
      status: 'قيد الإنشاء',
      project: 'جميع المشاريع',
    },
    {
      id: 4,
      title: 'تقييم المخاطر - القطاع المصرفي',
      type: 'risk',
      date: '2025-12-10',
      status: 'جاهز',
      project: 'البنك الأهلي',
    },
    {
      id: 5,
      title: 'تقرير التقدم - برنامج التحول',
      type: 'progress',
      date: '2025-11-30',
      status: 'جاهز',
      project: 'مؤسسة النقد',
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'جاهز':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'قيد الإنشاء':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      default:
        return 'bg-secondary-100 text-secondary-700';
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'compliance': return 'امتثال';
      case 'gap-analysis': return 'تحليل فجوات';
      case 'annual': return 'سنوي';
      case 'risk': return 'مخاطر';
      case 'progress': return 'تقدم';
      default: return type;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
            التقارير
          </h1>
          <p className="text-secondary-500 dark:text-secondary-400 mt-1">
            استعراض وتحميل التقارير والوثائق
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
          <FileText className="w-4 h-4" />
          إنشاء تقرير جديد
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-secondary-800 rounded-xl p-4 shadow-sm border border-secondary-100 dark:border-secondary-700">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-secondary-400" />
            <span className="text-sm text-secondary-600 dark:text-secondary-400">فلترة:</span>
          </div>
          <select className="px-3 py-1.5 bg-secondary-50 dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-lg text-sm dark:text-white">
            <option>جميع الأنواع</option>
            <option>امتثال</option>
            <option>تحليل فجوات</option>
            <option>سنوي</option>
            <option>مخاطر</option>
          </select>
          <select className="px-3 py-1.5 bg-secondary-50 dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-lg text-sm dark:text-white">
            <option>جميع المشاريع</option>
            <option>شركة زين</option>
            <option>أرامكو</option>
            <option>البنك الأهلي</option>
          </select>
          <input
            type="date"
            className="px-3 py-1.5 bg-secondary-50 dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-lg text-sm dark:text-white"
          />
        </div>
      </div>

      {/* Reports List */}
      <div className="grid gap-4">
        {reports.map((report) => (
          <div
            key={report.id}
            className="bg-white dark:bg-secondary-800 rounded-xl p-5 shadow-sm border border-secondary-100 dark:border-secondary-700 hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                  <FileText className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                    {report.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 mt-2">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(report.status)}`}>
                      {report.status}
                    </span>
                    <span className="text-xs text-secondary-500 dark:text-secondary-400">
                      {report.project}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-secondary-500 dark:text-secondary-400">
                      <Calendar className="w-3 h-3" />
                      {report.date}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg hover:bg-secondary-100 dark:hover:bg-secondary-700 text-secondary-600 dark:text-secondary-400">
                  <Eye className="w-4 h-4" />
                </button>
                <button className="flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-secondary-100 dark:hover:bg-secondary-700 text-primary-600">
                  <Download className="w-4 h-4" />
                  <span className="text-sm">تحميل</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reports;
