'use client';

import { useState, useCallback } from 'react';
import { FilterOption, SelectedFilters } from '@/types';

interface FiltersPanelProps {
    states: FilterOption[];
    artForms: FilterOption[];
    materials: FilterOption[];
    selectedFilters: SelectedFilters;
    onFilterChange: (filters: SelectedFilters) => void;
    isOpen?: boolean;
    onToggle?: () => void;
}

export default function FiltersPanel({
    states,
    artForms,
    materials,
    selectedFilters,
    onFilterChange,
    isOpen = true,
    onToggle,
}: FiltersPanelProps) {
    const [expandedSections, setExpandedSections] = useState({
        states: true,
        artForms: true,
        materials: false,
    });

    const toggleSection = (section: keyof typeof expandedSections) => {
        setExpandedSections((prev) => ({
            ...prev,
            [section]: !prev[section],
        }));
    };

    const handleFilterToggle = useCallback(
        (category: keyof SelectedFilters, value: string) => {
            const currentValues = selectedFilters[category];
            const newValues = currentValues.includes(value)
                ? currentValues.filter((v) => v !== value)
                : [...currentValues, value];

            onFilterChange({
                ...selectedFilters,
                [category]: newValues,
            });
        },
        [selectedFilters, onFilterChange]
    );

    const clearAllFilters = () => {
        onFilterChange({ states: [], artForms: [], materials: [] });
    };

    const hasActiveFilters =
        selectedFilters.states.length > 0 ||
        selectedFilters.artForms.length > 0 ||
        selectedFilters.materials.length > 0;

    const totalActiveFilters =
        selectedFilters.states.length +
        selectedFilters.artForms.length +
        selectedFilters.materials.length;

    return (
        <>
            {/* Mobile Filter Toggle */}
            <button className="filter-toggle-mobile" onClick={onToggle}>
                <span>Filters</span>
                {totalActiveFilters > 0 && (
                    <span className="filter-count">{totalActiveFilters}</span>
                )}
                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <line x1="4" y1="21" x2="4" y2="14" />
                    <line x1="4" y1="10" x2="4" y2="3" />
                    <line x1="12" y1="21" x2="12" y2="12" />
                    <line x1="12" y1="8" x2="12" y2="3" />
                    <line x1="20" y1="21" x2="20" y2="16" />
                    <line x1="20" y1="12" x2="20" y2="3" />
                    <line x1="1" y1="14" x2="7" y2="14" />
                    <line x1="9" y1="8" x2="15" y2="8" />
                    <line x1="17" y1="16" x2="23" y2="16" />
                </svg>
            </button>

            {/* Filter Panel */}
            <aside className={`filters-panel ${isOpen ? 'open' : ''}`}>
                <div className="filters-header">
                    <h3>Refine</h3>
                    {hasActiveFilters && (
                        <button className="clear-all" onClick={clearAllFilters}>
                            Clear All
                        </button>
                    )}
                </div>

                {/* States Filter */}
                <div className="filter-section">
                    <button
                        className="section-header"
                        onClick={() => toggleSection('states')}
                    >
                        <span>State</span>
                        <svg
                            className={expandedSections.states ? 'rotated' : ''}
                            width="12"
                            height="12"
                            viewBox="0 0 12 12"
                        >
                            <path d="M2 4L6 8L10 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                        </svg>
                    </button>
                    {expandedSections.states && (
                        <div className="filter-options">
                            {states.map((state) => (
                                <label key={state.value} className="filter-option">
                                    <input
                                        type="checkbox"
                                        checked={selectedFilters.states.includes(state.value)}
                                        onChange={() => handleFilterToggle('states', state.value)}
                                    />
                                    <span className="checkbox-custom"></span>
                                    <span className="option-label">{state.label}</span>
                                    {state.count !== undefined && (
                                        <span className="option-count">{state.count}</span>
                                    )}
                                </label>
                            ))}
                        </div>
                    )}
                </div>

                {/* Art Forms Filter */}
                <div className="filter-section">
                    <button
                        className="section-header"
                        onClick={() => toggleSection('artForms')}
                    >
                        <span>Art Form</span>
                        <svg
                            className={expandedSections.artForms ? 'rotated' : ''}
                            width="12"
                            height="12"
                            viewBox="0 0 12 12"
                        >
                            <path d="M2 4L6 8L10 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                        </svg>
                    </button>
                    {expandedSections.artForms && (
                        <div className="filter-options">
                            {artForms.map((artForm) => (
                                <label key={artForm.value} className="filter-option">
                                    <input
                                        type="checkbox"
                                        checked={selectedFilters.artForms.includes(artForm.value)}
                                        onChange={() => handleFilterToggle('artForms', artForm.value)}
                                    />
                                    <span className="checkbox-custom"></span>
                                    <span className="option-label">{artForm.label}</span>
                                    {artForm.count !== undefined && (
                                        <span className="option-count">{artForm.count}</span>
                                    )}
                                </label>
                            ))}
                        </div>
                    )}
                </div>

                {/* Materials Filter */}
                <div className="filter-section">
                    <button
                        className="section-header"
                        onClick={() => toggleSection('materials')}
                    >
                        <span>Material</span>
                        <svg
                            className={expandedSections.materials ? 'rotated' : ''}
                            width="12"
                            height="12"
                            viewBox="0 0 12 12"
                        >
                            <path d="M2 4L6 8L10 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                        </svg>
                    </button>
                    {expandedSections.materials && (
                        <div className="filter-options">
                            {materials.map((material) => (
                                <label key={material.value} className="filter-option">
                                    <input
                                        type="checkbox"
                                        checked={selectedFilters.materials.includes(material.value)}
                                        onChange={() => handleFilterToggle('materials', material.value)}
                                    />
                                    <span className="checkbox-custom"></span>
                                    <span className="option-label">{material.label}</span>
                                    {material.count !== undefined && (
                                        <span className="option-count">{material.count}</span>
                                    )}
                                </label>
                            ))}
                        </div>
                    )}
                </div>

                {/* Mobile Close Button */}
                <button className="close-mobile" onClick={onToggle}>
                    Apply Filters
                </button>
            </aside>

            {/* Mobile Overlay */}
            {isOpen && <div className="filters-overlay" onClick={onToggle} />}

            <style jsx>{`
        .filter-toggle-mobile {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.25rem;
          background: white;
          border: 1px solid var(--cream);
          font-size: 0.875rem;
          color: var(--natural-brown);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        @media (min-width: 1024px) {
          .filter-toggle-mobile {
            display: none;
          }
        }

        .filter-toggle-mobile:hover {
          border-color: var(--natural-brown);
        }

        .filter-count {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 20px;
          height: 20px;
          background: var(--terracotta);
          color: white;
          font-size: 0.75rem;
          border-radius: 50%;
        }

        .filters-panel {
          display: none;
          flex-direction: column;
          background: white;
          padding: 1.5rem;
          min-width: 260px;
        }

        .filters-panel.open {
          display: flex;
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          width: 320px;
          max-width: 100%;
          z-index: 1001;
          overflow-y: auto;
        }

        @media (min-width: 1024px) {
          .filters-panel {
            display: flex;
            position: static;
            border: 1px solid var(--cream);
          }

          .filters-panel.open {
            position: static;
            width: auto;
          }
        }

        .filters-overlay {
          display: block;
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 1000;
        }

        @media (min-width: 1024px) {
          .filters-overlay {
            display: none;
          }
        }

        .filters-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--cream);
          margin-bottom: 1rem;
        }

        .filters-header h3 {
          font-family: var(--font-heading);
          font-size: 1.125rem;
          color: var(--deep-brown);
          margin: 0;
        }

        .clear-all {
          font-size: 0.75rem;
          color: var(--terracotta);
          background: none;
          border: none;
          cursor: pointer;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .clear-all:hover {
          text-decoration: underline;
        }

        .filter-section {
          border-bottom: 1px solid var(--cream);
          padding-bottom: 1rem;
          margin-bottom: 1rem;
        }

        .filter-section:last-of-type {
          border-bottom: none;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          padding: 0;
          background: none;
          border: none;
          cursor: pointer;
          margin-bottom: 0.75rem;
        }

        .section-header span {
          font-size: 0.75rem;
          font-weight: 500;
          color: var(--deep-brown);
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .section-header svg {
          color: var(--text-muted);
          transition: transform 0.2s ease;
        }

        .section-header svg.rotated {
          transform: rotate(180deg);
        }

        .filter-options {
          display: flex;
          flex-direction: column;
          gap: 0.625rem;
        }

        .filter-option {
          display: flex;
          align-items: center;
          gap: 0.625rem;
          cursor: pointer;
        }

        .filter-option input {
          position: absolute;
          opacity: 0;
          width: 0;
          height: 0;
        }

        .checkbox-custom {
          width: 16px;
          height: 16px;
          border: 1px solid var(--natural-brown);
          transition: all 0.2s ease;
          position: relative;
        }

        .filter-option input:checked + .checkbox-custom {
          background: var(--terracotta);
          border-color: var(--terracotta);
        }

        .filter-option input:checked + .checkbox-custom::after {
          content: '';
          position: absolute;
          left: 5px;
          top: 2px;
          width: 4px;
          height: 8px;
          border: solid white;
          border-width: 0 2px 2px 0;
          transform: rotate(45deg);
        }

        .option-label {
          flex: 1;
          font-size: 0.875rem;
          color: var(--natural-brown);
        }

        .option-count {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .close-mobile {
          display: block;
          margin-top: auto;
          padding: 1rem;
          background: var(--terracotta);
          color: white;
          border: none;
          font-size: 0.875rem;
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          cursor: pointer;
        }

        @media (min-width: 1024px) {
          .close-mobile {
            display: none;
          }
        }
      `}</style>
        </>
    );
}
