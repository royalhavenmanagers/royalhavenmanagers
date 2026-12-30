import React, { useState, useMemo } from 'react';
import {
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  XCircle,
  UserCheck,
  Clock,
  Wrench,
  Smartphone,
  ChevronDown,
} from 'lucide-react';

// Currency presets with realistic default rent per unit
const CURRENCIES = [
  { code: 'NGN', symbol: '₦', label: 'NGN (₦)', defaultRent: 4000000, step: 250000, min: 500000, max: 35000000 },
  { code: 'USD', symbol: '$', label: 'USD ($)', defaultRent: 8000, step: 500, min: 1000, max: 80000 },
  { code: 'GBP', symbol: '£', label: 'GBP (£)', defaultRent: 6500, step: 500, min: 1000, max: 60000 },
  { code: 'CAD', symbol: 'C$', label: 'CAD (C$)', defaultRent: 10000, step: 500, min: 1500, max: 90000 },
];

export default function LandlordCalculator({ onOpenContact }) {
  const [currency, setCurrency] = useState(CURRENCIES[0]);
  const [units, setUnits] = useState(4);
  const [rentPerUnit, setRentPerUnit] = useState(CURRENCIES[0].defaultRent);
  const [activeTab, setActiveTab] = useState('comparison'); // 'comparison' | 'breakdown'
  const [showMobileComparison, setShowMobileComparison] = useState(false);

  const handleCurrencyChange = (newCurr) => {
    setCurrency(newCurr);
    setRentPerUnit(newCurr.defaultRent);
  };

  const calculations = useMemo(() => {
    const totalGrossAnnual = units * rentPerUnit;
    const managementFee = totalGrossAnnual * 0.1;
    const ownerNetAnnual = totalGrossAnnual * 0.9;
    const ownerNetMonthly = Math.round(ownerNetAnnual / 12);
    const totalGrossMonthly = Math.round(totalGrossAnnual / 12);

    return {
      totalGrossAnnual,
      managementFee,
      ownerNetAnnual,
      ownerNetMonthly,
      totalGrossMonthly,
    };
  }, [units, rentPerUnit]);

  const formatAmount = (amount) => {
    return `${currency.symbol}${Number(amount).toLocaleString('en-US')}`;
  };

  const quickPresets = [
    { label: '1 Luxury Flat', units: 1, rent: currency.code === 'NGN' ? 5000000 : 9000 },
    { label: 'Duplex (2 Units)', units: 2, rent: currency.code === 'NGN' ? 4500000 : 8000 },
    { label: 'Block of 4 Flats', units: 4, rent: currency.code === 'NGN' ? 3500000 : 6500 },
    { label: '8-Unit Building', units: 8, rent: currency.code === 'NGN' ? 3000000 : 5500 },
    { label: '12-Unit Estate', units: 12, rent: currency.code === 'NGN' ? 2500000 : 4800 },
  ];

  const handleApplyPreset = (preset) => {
    setUnits(preset.units);
    setRentPerUnit(preset.rent);
  };

  const handleConsultationClick = () => {
    if (onOpenContact) {
      onOpenContact({
        service: 'Full Property Management',
        location: 'Lagos State / Ogun State',
        notes: `Landlord Calculator Estimate:
- Number of Units: ${units} unit(s)
- Annual Rent per Unit: ${formatAmount(rentPerUnit)}/year
- Estimated Total Rent: ${formatAmount(calculations.totalGrossAnnual)}/year
- Estimated 90% Landlord Payout: ${formatAmount(calculations.ownerNetAnnual)}/year (${formatAmount(calculations.ownerNetMonthly)}/month)
- Inquiring about hands-free property management and guaranteed remittance.`,
      });
    }
  };

  const feeBreakdownItems = [
    {
      title: 'Tenant Vetting & Leasing',
      detail: 'Identity checks, employment verification, guarantor confirmation, and executed tenancy agreements.',
    },
    {
      title: 'Rent Collection & Remittance',
      detail: 'Structured rent collection with 90% net remittance transferred directly to your designated bank account.',
    },
    {
      title: 'Scheduled Photo Inspections',
      detail: 'Routine physical inspections with dated photographic reports published to your 24/7 Landlord Portal.',
    },
    {
      title: 'Artisan & Maintenance Oversight',
      detail: 'Vetted contractor supervision and transparent repair quotes with zero hidden service markups.',
    },
  ];

  return (
    <section id="calculator" className="py-12 sm:py-20 bg-slate-50 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header + Currency Selector */}
        <div className="grid lg:grid-cols-12 gap-4 lg:gap-10 items-end mb-6 sm:mb-8">
          <div className="lg:col-span-7 space-y-2">
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-slate-900 tracking-tight leading-tight [text-wrap:balance]">
              Calculate Your Rental Payout
            </h2>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed max-w-2xl [text-wrap:pretty]">
              Estimate your 90% net annual and monthly rental income under our flat 10% management fee.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:items-end gap-2">
            <span className="text-xs font-medium text-slate-600">
              Display currency
            </span>
            <div
              role="group"
              aria-label="Select currency"
              className="inline-flex p-1 rounded-lg bg-white border border-slate-200 w-fit"
            >
              {CURRENCIES.map((curr) => {
                const isActive = currency.code === curr.code;
                return (
                  <button
                    key={curr.code}
                    type="button"
                    onClick={() => handleCurrencyChange(curr)}
                    className={`min-h-[40px] px-3 sm:px-3.5 rounded-md text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-1 ${
                      isActive
                        ? 'bg-[#8A6218] text-white'
                        : 'text-slate-700 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    {curr.code} ({curr.symbol})
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quick Property Presets (single horizontal scroll row on mobile) */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
          <span className="text-xs sm:text-sm font-medium text-slate-600 mr-1 shrink-0">
            Presets:
          </span>
          {quickPresets.map((preset, idx) => {
            const isSelected = units === preset.units && rentPerUnit === preset.rent;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleApplyPreset(preset)}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 ${
                  isSelected
                    ? 'bg-[#8A6218] border-[#8A6218] text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400 hover:text-slate-900'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        {/* Main Private-Bank Rent Ledger Grid */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Panel: Property Inputs (5 cols) */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 border border-slate-200 rounded-xl flex flex-col justify-between space-y-7">
            <div className="space-y-7">
              <div className="pb-4 border-b border-slate-200">
                <h3 className="font-serif text-2xl font-semibold text-slate-900">
                  Property Parameters
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Adjust the unit count and annual rent per unit to model your portfolio.
                </p>
              </div>

              {/* Control 1: Number of Units */}
              <div className="space-y-3">
                <div className="flex justify-between items-center gap-3">
                  <label htmlFor="calc-units" className="text-sm font-medium text-slate-900">
                    Number of Flats / Units
                  </label>
                  <span className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-semibold text-sm tabular-nums">
                    {units} {units === 1 ? 'Unit' : 'Units'}
                  </span>
                </div>

                <input
                  id="calc-units"
                  type="range"
                  min="1"
                  max="24"
                  step="1"
                  value={units}
                  onChange={(e) => setUnits(parseInt(e.target.value, 10) || 1)}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#8A6218] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2"
                />

                <div className="flex justify-between text-xs text-slate-600 tabular-nums">
                  <span>1 Unit</span>
                  <span>12 Units</span>
                  <span>24 Units</span>
                </div>
              </div>

              {/* Control 2: Annual Rent Per Unit */}
              <div className="space-y-3">
                <div className="flex justify-between items-center gap-3">
                  <label htmlFor="calc-rent" className="text-sm font-medium text-slate-900">
                    Annual Rent Per Unit
                  </label>
                  <span className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-semibold text-sm tabular-nums">
                    {formatAmount(rentPerUnit)} / yr
                  </span>
                </div>

                <input
                  id="calc-rent"
                  type="range"
                  min={currency.min}
                  max={currency.max}
                  step={currency.step}
                  value={rentPerUnit}
                  onChange={(e) => setRentPerUnit(parseInt(e.target.value, 10) || currency.min)}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#8A6218] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2"
                />

                <div className="flex justify-between text-xs text-slate-600 tabular-nums">
                  <span>Min: {formatAmount(currency.min)}</span>
                  <span>Max: {formatAmount(currency.max)}</span>
                </div>
              </div>
            </div>

            {/* Gross Summary & Fee Assurance */}
            <div className="space-y-4 pt-2">
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">
                    Gross annual rent ({units} {units === 1 ? 'unit' : 'units'})
                  </span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {formatAmount(calculations.totalGrossAnnual)}
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  100% of scheduled rent collected across all units over 12 months.
                </p>
              </div>

              <div className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                <ShieldCheck className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" strokeWidth={1.75} />
                <p>
                  <strong className="font-semibold text-slate-900">Flat 10% management fee.</strong>{' '}
                  Charged only on collected rent, with no hidden onboarding fees or repair markups.
                </p>
              </div>
            </div>
          </div>

          {/* Right Panel: Deep Slate Net Payout Ledger (7 cols) */}
          <div className="lg:col-span-7 bg-slate-900 text-slate-50 p-6 sm:p-8 lg:p-10 rounded-xl flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-800">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                    Landlord Net Remittance (90%)
                  </h3>
                  <p className="text-sm text-slate-300 mt-1">
                    Projected payout transferred directly to your designated bank account.
                  </p>
                </div>
                <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium w-fit shrink-0">
                  Direct Bank Deposit
                </span>
              </div>

              {/* Primary Financial Readouts */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <span className="text-sm text-slate-300 block">
                    Annual Net Remittance (90%)
                  </span>
                  <span className="font-serif text-4xl sm:text-5xl font-semibold text-[#E5C17B] tracking-tight tabular-nums block">
                    {formatAmount(calculations.ownerNetAnnual)}
                  </span>
                  <span className="text-xs text-slate-400 block">
                    Paid annually or on your agreed rent schedule.
                  </span>
                </div>

                <div className="space-y-1.5 sm:border-l sm:border-slate-800 sm:pl-6">
                  <span className="text-sm text-slate-300 block">
                    Monthly Equivalent
                  </span>
                  <span className="font-serif text-3xl sm:text-4xl font-semibold text-white tracking-tight tabular-nums block">
                    {formatAmount(calculations.ownerNetMonthly)}
                  </span>
                  <span className="text-xs text-slate-400 block">
                    Average monthly net income across the year.
                  </span>
                </div>
              </div>

              {/* Structured Ledger Table */}
              <div className="border-t border-slate-800 pt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Gross annual rent (100%)</span>
                  <span className="text-slate-100 font-medium tabular-nums">
                    {formatAmount(calculations.totalGrossAnnual)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Royal Haven management fee (10%)</span>
                  <span className="text-slate-300 font-medium tabular-nums">
                    &minus;{formatAmount(calculations.managementFee)}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-base">
                  <span className="text-white font-semibold">Net payout to landlord (90%)</span>
                  <span className="text-[#E5C17B] font-semibold tabular-nums">
                    {formatAmount(calculations.ownerNetAnnual)}
                  </span>
                </div>
              </div>
            </div>

            {/* Primary CTA */}
            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={handleConsultationClick}
                className="w-full min-h-[48px] px-6 py-3.5 rounded-lg bg-[#8A6218] hover:bg-[#724F12] text-white text-sm sm:text-base font-medium transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C17B] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 group"
              >
                <span>Request a Property Management Proposal</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
              </button>
              <p className="text-center text-xs text-slate-400">
                Complimentary consultation, no upfront setup fees, and immediate Landlord Portal access.
              </p>
            </div>
          </div>
        </div>

        {/* Mobile Toggle for Comparison & Fee Breakdown */}
        <div className="mt-5 sm:hidden">
          <button
            type="button"
            aria-expanded={showMobileComparison}
            onClick={() => setShowMobileComparison((prev) => !prev)}
            className="w-full min-h-[46px] px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm font-medium flex items-center justify-between cursor-pointer"
          >
            <span>Compare managing yourself vs. Royal Haven</span>
            <ChevronDown
              className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                showMobileComparison ? 'rotate-180 text-[#8A6218]' : ''
              }`}
            />
          </button>
        </div>

        {/* Comparison & Fee Breakdown Panel */}
        <div className={`${showMobileComparison ? 'block mt-3' : 'hidden'} sm:block sm:mt-8 bg-white border border-slate-200 rounded-xl p-5 sm:p-8`}>
          <div
            role="tablist"
            aria-label="Management comparison and fee details"
            className="flex flex-wrap gap-6 sm:gap-8 border-b border-slate-200 mb-6"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'comparison'}
              onClick={() => setActiveTab('comparison')}
              className={`min-h-[44px] pb-3 text-sm sm:text-base font-medium border-b-2 -mb-px transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2 ${
                activeTab === 'comparison'
                  ? 'border-[#8A6218] text-[#8A6218]'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Self-Managing vs. Royal Haven
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'breakdown'}
              onClick={() => setActiveTab('breakdown')}
              className={`min-h-[44px] pb-3 text-sm sm:text-base font-medium border-b-2 -mb-px transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2 ${
                activeTab === 'breakdown'
                  ? 'border-[#8A6218] text-[#8A6218]'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              What the 10% Fee Covers
            </button>
          </div>

          {activeTab === 'comparison' && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Managing On Your Own */}
                <div className="p-5 sm:p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="flex items-center gap-2 text-slate-900 font-semibold text-base">
                    <XCircle className="w-5 h-5 text-slate-500 shrink-0" strokeWidth={1.75} />
                    <span>Managing On Your Own</span>
                  </div>
                  <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                    <li>Chasing tenants repeatedly for overdue rent payments</li>
                    <li>Unverified artisans inflating repair quotes or delivering poor workmanship</li>
                    <li>Handling tenant disputes and emergency calls at odd hours</li>
                    <li>Limited visibility into property condition when living abroad</li>
                  </ul>
                </div>

                {/* With Royal Haven */}
                <div className="p-5 sm:p-6 rounded-xl bg-white border border-slate-300 space-y-4">
                  <div className="flex items-center gap-2 text-slate-900 font-semibold text-base">
                    <CheckCircle2 className="w-5 h-5 text-[#8A6218] shrink-0" strokeWidth={1.75} />
                    <span>Managed by Royal Haven (10% Fee)</span>
                  </div>
                  <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                    <li>
                      <strong className="font-semibold text-slate-900">90% net payout</strong> remitted directly on schedule
                    </li>
                    <li>Vetted tenants with verified income and solvent guarantors</li>
                    <li>Routine photo inspections uploaded to your 24/7 Landlord Portal</li>
                    <li>End-to-end handling of repairs, tenant relations, and tenancy compliance</li>
                  </ul>
                </div>
              </div>

              {/* 4 Service Commitments */}
              <div className="pt-4 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm text-slate-700">
                <div className="flex items-center gap-2.5">
                  <UserCheck className="w-4 h-4 text-slate-600 shrink-0" strokeWidth={1.75} />
                  <span className="font-medium">Vetted Tenants</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-slate-600 shrink-0" strokeWidth={1.75} />
                  <span className="font-medium">Prompt Remittance</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Wrench className="w-4 h-4 text-slate-600 shrink-0" strokeWidth={1.75} />
                  <span className="font-medium">Artisan Oversight</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Smartphone className="w-4 h-4 text-slate-600 shrink-0" strokeWidth={1.75} />
                  <span className="font-medium">24/7 Online Portal</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'breakdown' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
                <p className="text-sm text-slate-700">
                  Every service below is included inside your single 10% management fee.
                </p>
                <span className="text-sm font-semibold text-slate-900 tabular-nums shrink-0">
                  Estimated fee: {formatAmount(calculations.managementFee)} / year
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                {feeBreakdownItems.map((item) => (
                  <div
                    key={item.title}
                    className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
                  >
                    <h4 className="font-serif text-lg font-semibold text-slate-900">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
