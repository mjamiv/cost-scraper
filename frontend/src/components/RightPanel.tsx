import { ReactNode } from 'react';
import { WBSTagFilters } from '../api/types';

export type RightPanelTab = 'chart' | 'table' | 'export';

// Labels for WBS tag filter keys
const WBS_TAG_LABELS: Record<keyof WBSTagFilters, string> = {
  wbsElement: 'WBS Element',
  area: 'Area',
  phase: 'Phase',
  dGroup: 'Discipline',
  accountCode: 'Account',
  userDefined7: 'Firm',
  districtSpecificTag16: 'District',
  districtSpecificTag19: 'DT19',
  userDefined12: 'Multiplier',
  tag23: 'Reimb Type',
  tag25: 'Cost Cat',
};

interface RightPanelProps {
  isOpen: boolean;
  activeTab: RightPanelTab;
  onTabChange: (tab: RightPanelTab) => void;
  onClose: () => void;
  children: ReactNode;
  activeFilters?: WBSTagFilters;
}

const TABS: { id: RightPanelTab; label: string; icon: ReactNode }[] = [
  {
    id: 'chart',
    label: 'Chart',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    id: 'table',
    label: 'Table',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: 'export',
    label: 'Export',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
    ),
  },
];

export function RightPanel({ isOpen, activeTab, onTabChange, onClose, children, activeFilters }: RightPanelProps) {
  if (!isOpen) return null;

  // Get active filter entries (now handles arrays)
  const filterEntries = activeFilters
    ? (Object.entries(activeFilters) as [keyof WBSTagFilters, string[] | undefined][])
        .filter(([, value]) => value && value.length > 0)
    : [];

  return (
    <aside className="right-panel">
      <div className="right-panel-inner">
        {/* Header with tabs and close button */}
        <div className="right-panel-header">
          <div className="right-panel-tabs">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  onTabChange(tab.id);
                }}
                className={`right-panel-tab ${activeTab === tab.id ? 'active' : ''}`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
          <button onClick={onClose} className="right-panel-close" title="Close panel">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Active Filters Display */}
        {filterEntries.length > 0 && (
          <div className="right-panel-filters">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-neutral-500 uppercase tracking-wide">Filters:</span>
              {filterEntries.map(([key, values]) => (
                <span key={key} className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium bg-gold/20 text-gold rounded-full">
                  <span className="text-gold/70">{WBS_TAG_LABELS[key]}:</span>
                  <span>{values && values.length > 2 ? `${values.length} selected` : values?.join(', ')}</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Content */}
        <div className="right-panel-content">
          {children}
        </div>
      </div>
    </aside>
  );
}
