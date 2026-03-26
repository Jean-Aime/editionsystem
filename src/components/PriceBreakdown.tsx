import { DollarSign, Calendar, Users } from 'lucide-react';

interface Night {
  date: string;
  price: number;
  reason?: string;
}

interface PriceBreakdownProps {
  nights: Night[];
  subtotal: number;
  taxes: number;
  total: number;
  numberOfNights: number;
  adults: number;
  children: number;
}

const PriceBreakdown = ({
  nights,
  subtotal,
  taxes,
  total,
  numberOfNights,
  adults,
  children,
}: PriceBreakdownProps) => {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="bg-white border border-stone-200 shadow-lg">
      {/* Header */}
      <div className="bg-stone-50 p-6 border-b border-stone-200">
        <h3 className="font-cormorant text-2xl font-light text-gray-900 uppercase tracking-wide mb-2">
          Price Breakdown
        </h3>
        <div className="flex items-center gap-6 text-sm font-montserrat text-stone-600">
          <div className="flex items-center gap-2">
            <Calendar size={14} />
            {numberOfNights} {numberOfNights === 1 ? 'night' : 'nights'}
          </div>
          <div className="flex items-center gap-2">
            <Users size={14} />
            {adults} {adults === 1 ? 'adult' : 'adults'}
            {children > 0 && `, ${children} ${children === 1 ? 'child' : 'children'}`}
          </div>
        </div>
      </div>

      {/* Nightly Breakdown */}
      <div className="p-6 space-y-3 max-h-64 overflow-y-auto">
        <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-4">
          Nightly Rates
        </p>
        {nights.map((night, index) => (
          <div key={index} className="flex items-center justify-between py-2 border-b border-stone-100">
            <div>
              <p className="text-xs font-montserrat text-gray-900">
                {formatDate(night.date)}
              </p>
              {night.reason && (
                <p className="text-[10px] font-montserrat text-stone-500 mt-1">
                  {night.reason}
                </p>
              )}
            </div>
            <div className="flex items-center gap-1">
              <DollarSign size={12} className="text-stone-400" />
              <span className="text-sm font-montserrat font-medium text-gray-900">
                {night.price.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="p-6 bg-stone-50 border-t border-stone-200 space-y-3">
        <div className="flex items-center justify-between text-sm font-montserrat">
          <span className="text-stone-600">Subtotal ({numberOfNights} nights)</span>
          <span className="font-medium text-gray-900">${subtotal.toLocaleString()}</span>
        </div>
        <div className="flex items-center justify-between text-sm font-montserrat">
          <span className="text-stone-600">Taxes & Fees (15%)</span>
          <span className="font-medium text-gray-900">${taxes.toLocaleString()}</span>
        </div>
        <div className="pt-3 border-t border-stone-300 flex items-center justify-between">
          <span className="text-xs font-montserrat tracking-widest text-gray-900 uppercase font-bold">
            Total
          </span>
          <span className="font-cormorant text-2xl font-light text-gray-900">
            ${total.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-6 bg-blue-50 border-t border-blue-200">
        <p className="text-xs font-montserrat text-blue-800">
          <strong>Note:</strong> Final price may vary based on additional services, resort fees, or special requests. All prices are in USD.
        </p>
      </div>
    </div>
  );
};

export default PriceBreakdown;
