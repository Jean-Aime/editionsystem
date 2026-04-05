"use client";

import DashboardLayout from './DashboardLayout';
import { Plus } from 'lucide-react';

const AdminExperiences = () => {
  return (
    <DashboardLayout title="Experience Curation">
      <div className="bg-white border border-stone-200 shadow-sm p-12">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center mx-auto mb-6">
            <Plus size={32} className="text-stone-400" />
          </div>
          <h3 className="font-cormorant text-2xl tracking-wide uppercase mb-4 text-gray-900">
            Experience Management
          </h3>
          <p className="text-sm font-montserrat text-stone-500 mb-8 leading-relaxed">
            Experience management functionality will be implemented here. Experiences are currently managed per resort through the resort detail pages.
          </p>
          <div className="bg-stone-50 border border-stone-200 p-6 rounded text-left">
            <p className="text-xs font-montserrat text-stone-600 mb-2">
              <strong>Note:</strong> Old mock data has been removed. Experiences are now managed through:
            </p>
            <ul className="text-xs font-montserrat text-stone-600 space-y-1 ml-4">
              <li>• Resort-specific experiences in the database</li>
              <li>• API endpoints for CRUD operations</li>
              <li>• Dynamic data fetching from backend</li>
            </ul>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminExperiences;