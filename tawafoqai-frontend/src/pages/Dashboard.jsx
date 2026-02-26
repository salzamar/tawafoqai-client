import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { dashboardService } from '../services/api';
import { 
  BookOpen, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  TrendingUp,
  Activity,
  ArrowRight
} from 'lucide-react';
import Loading from '../components/UI/Loading';

const StatCard = ({ title, value, icon: Icon, color, trend }) => (
  <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm border border-secondary-100 dark:border-secondary-700">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-secondary-500 dark:text-secondary-400 mb-1">{title}</p>
        <p className="text-2xl font-bold text-secondary-900 dark:text-white">{value}</p>
        {trend && (
          <p className={`text-xs mt-2 flex items-center gap-1 ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
            <TrendingUp className={`w-3 h-3 ${trend < 0 ? 'rotate-180' : ''}`} />
            {Math.abs(trend)}%
          </p>
        )}
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: () => dashboardService.getStats(),
  });

  const { data: activity, isLoading: activityLoading } = useQuery({
    queryKey: ['dashboard-activity'],
    queryFn: () => dashboardService.getRecentActivity(),
  });

  const { data: deadlines, isLoading: deadlinesLoading } = useQuery({
    queryKey: ['dashboard-deadlines'],
    queryFn: () => dashboardService.getUpcomingDeadlines(),
  });

  if (statsLoading || activityLoading || deadlinesLoading) {
    return <Loading />;
  }

  const defaultStats = {
    total_regulations: 156,
    compliant_projects: 12,
    pending_reviews: 8,
    upcoming_deadlines: 5,
    compliance_rate: 87,
  };

  const defaultActivity = [
    { id: 1, action: 'تم تحديث لائحة', item: 'لائحة التأمين', time: 'منذ 2 ساعة' },
    { id: 2, action: 'تمت إضافة لائحة جديدة', item: 'نظام حماية البيانات', time: 'منذ 5 ساعات' },
    { id: 3, action: 'تمت مراجعة طلب', item: 'تقرير الامتثال', time: 'منذ يوم واحد' },
  ];

  const defaultDeadlines = [
    { id: 1, title: 'تقديم تقرير الامتثال الربع سنوي', date: '2026-03-15', daysLeft: 18 },
    { id: 2, title: 'تحديث سياسات الخصوصية', date: '2026-03-30', daysLeft: 33 },
    { id: 3, title: 'مراجعة اللوائح الجديدة', date: '2026-04-10', daysLeft: 44 },
  ];

  const displayStats = stats?.data || defaultStats;
  const displayActivity = activity?.data || defaultActivity;
  const displayDeadlines = deadlines?.data || defaultDeadlines;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
            {t('dashboard')}
          </h1>
          <p className="text-secondary-500 dark:text-secondary-400 mt-1">
            مرحباً بك في لوحة التحكم
          </p>
        </div>
        <button
          onClick={() => navigate('/search')}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          {t('search')}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="إجمالي اللوائح"
          value={displayStats.total_regulations}
          icon={BookOpen}
          color="bg-blue-100 dark:bg-blue-900/30 text-blue-600"
          trend={5}
        />
        <StatCard
          title="المشاريع الممتثلة"
          value={displayStats.compliant_projects}
          icon={CheckCircle}
          color="bg-green-100 dark:bg-green-900/30 text-green-600"
          trend={12}
        />
        <StatCard
          title="قيد المراجعة"
          value={displayStats.pending_reviews}
          icon={Clock}
          color="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600"
        />
        <StatCard
          title="معدل الامتثال"
          value={`${displayStats.compliance_rate}%`}
          icon={Activity}
          color="bg-purple-100 dark:bg-purple-900/30 text-purple-600"
          trend={3}
        />
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm border border-secondary-100 dark:border-secondary-700">
          <h2 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
            النشاط الأخير
          </h2>
          <div className="space-y-4">
            {displayActivity.map((item) => (
              <div key={item.id} className="flex items-start gap-3 pb-3 border-b border-secondary-100 dark:border-secondary-700 last:border-0">
                <div className="w-2 h-2 mt-2 rounded-full bg-primary-500"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-secondary-900 dark:text-white">
                    {item.action}
                  </p>
                  <p className="text-xs text-secondary-500 dark:text-secondary-400 mt-0.5">
                    {item.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm border border-secondary-100 dark:border-secondary-700">
          <h2 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
            المواعيد النهائية القادمة
          </h2>
          <div className="space-y-3">
            {displayDeadlines.map((deadline) => (
              <div 
                key={deadline.id} 
                className="flex items-center justify-between p-3 rounded-lg bg-secondary-50 dark:bg-secondary-700/50"
              >
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-500" />
                  <div>
                    <p className="text-sm font-medium text-secondary-900 dark:text-white">
                      {deadline.title}
                    </p>
                    <p className="text-xs text-secondary-500 dark:text-secondary-400">
                      {deadline.date}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">
                  {deadline.daysLeft} يوم
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Compliance Overview */}
      <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-sm border border-secondary-100 dark:border-secondary-700">
        <h2 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
          نظرة عامة على الامتثال
        </h2>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-secondary-600 dark:text-secondary-400">الامتثال العام</span>
              <span className="font-medium text-secondary-900 dark:text-white">{displayStats.compliance_rate}%</span>
            </div>
            <div className="w-full h-2 bg-secondary-100 dark:bg-secondary-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full transition-all duration-500"
                style={{ width: `${displayStats.compliance_rate}%` }}
              ></div>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <p className="text-2xl font-bold text-green-600">{displayStats.compliant_projects}</p>
              <p className="text-xs text-green-700 dark:text-green-400">ممتثل</p>
            </div>
            <div className="text-center p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <p className="text-2xl font-bold text-yellow-600">3</p>
              <p className="text-xs text-yellow-700 dark:text-yellow-400">قيد التطوير</p>
            </div>
            <div className="text-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
              <p className="text-2xl font-bold text-red-600">2</p>
              <p className="text-xs text-red-700 dark:text-red-400">غير ممتثل</p>
            </div>
            <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <p className="text-2xl font-bold text-blue-600">5</p>
              <p className="text-xs text-blue-700 dark:text-blue-400">بانتظار المراجعة</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
