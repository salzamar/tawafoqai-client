import React from 'react';

export const Table = ({ children, className = '' }) => (
  <div className="overflow-x-auto">
    <table className={`w-full text-sm text-right ${className}`}>
      {children}
    </table>
  </div>
);

export const TableHead = ({ children }) => (
  <thead className="bg-secondary-50 dark:bg-secondary-700/50 text-secondary-700 dark:text-secondary-300 uppercase text-xs font-semibold">
    {children}
  </thead>
);

export const TableBody = ({ children }) => (
  <tbody className="divide-y divide-secondary-200 dark:divide-secondary-700">
    {children}
  </tbody>
);

export const TableRow = ({ children, className = '' }) => (
  <tr className={`hover:bg-secondary-50 dark:hover:bg-secondary-700/30 transition-colors ${className}`}>
    {children}
  </tr>
);

export const TableHeader = ({ children, className = '' }) => (
  <th className={`px-6 py-3 text-right ${className}`}>
    {children}
  </th>
);

export const TableCell = ({ children, className = '' }) => (
  <td className={`px-6 py-4 text-secondary-900 dark:text-secondary-100 ${className}`}>
    {children}
  </td>
);

export const StatusBadge = ({ status, children }) => {
  const statusStyles = {
    active: 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-400',
    inactive: 'bg-secondary-100 text-secondary-700 dark:bg-secondary-700 dark:text-secondary-400',
    pending: 'bg-warning-100 text-warning-700 dark:bg-warning-900/30 dark:text-warning-400',
    rejected: 'bg-error-100 text-error-700 dark:bg-error-900/30 dark:text-error-400',
    draft: 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyles[status] || statusStyles.inactive}`}>
      {children}
    </span>
  );
};

export const DataTable = ({ columns, data, onRowClick, keyExtractor }) => {
  return (
    <div className="bg-white dark:bg-secondary-800 rounded-xl shadow-sm border border-secondary-200 dark:border-secondary-700 overflow-hidden">
      <Table>
        <TableHead>
          <tr>
            {columns.map((col, index) => (
              <TableHeader key={index} className={col.className}>
                {col.header}
              </TableHeader>
            ))}
          </tr>
        </TableHead>
        <TableBody>
          {data.map((row, rowIndex) => (
            <TableRow
              key={keyExtractor ? keyExtractor(row) : rowIndex}
              className={onRowClick ? 'cursor-pointer' : ''}
              onClick={() => onRowClick?.(row)}
            >
              {columns.map((col, colIndex) => (
                <TableCell key={colIndex} className={col.cellClassName}>
                  {col.render ? col.render(row) : row[col.accessor]}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default Table;