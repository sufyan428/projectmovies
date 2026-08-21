'use client';

import { ReactNode } from 'react';

interface Column<T> {
    header: string;
    accessorKey?: keyof T;
    cell?: (item: T) => ReactNode;
    className?: string; // Add className prop for column-specific styling
}

interface DataTableProps<T> {
    columns: Column<T>[];
    data: T[];
    isLoading?: boolean;
}

export default function DataTable<T extends { id: string }>({
    columns,
    data,
    isLoading
}: DataTableProps<T>) {
    if (isLoading) {
        return (
            <div className="w-full h-64 flex items-center justify-center text-gray-400">
                Loading...
            </div>
        );
    }

    return (
        <div className="w-full overflow-x-auto rounded-lg border border-gray-800">
            <table className="w-full text-left text-sm text-gray-400">
                <thead className="bg-gray-900 text-gray-200 uppercase">
                    <tr>
                        {columns.map((col, idx) => (
                            <th key={idx} className={`px-6 py-4 font-medium ${col.className || ''}`}>
                                {col.header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                    {data.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="px-6 py-8 text-center">
                                No data found.
                            </td>
                        </tr>
                    ) : (
                        data.map((item) => (
                            <tr key={item.id} className="hover:bg-gray-900/50 transition-colors">
                                {columns.map((col, idx) => (
                                    <td key={idx} className={`px-6 py-4 ${col.className || ''}`}>
                                        {col.cell
                                            ? col.cell(item)
                                            : (col.accessorKey ? String(item[col.accessorKey]) : '')}
                                    </td>
                                ))}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
