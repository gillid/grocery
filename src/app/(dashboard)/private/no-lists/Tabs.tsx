'use client';

import React from 'react';
import { TabCreate } from './create/TabCreate';
import { TabAttach } from './attach/TabAttach';

type Tab = 'create' | 'attach';

const TabTitle: React.FC<
  React.PropsWithChildren<{
    tab: Tab;
    activeTab: Tab;
    onSelect: (tab: Tab) => void;
  }>
> = ({ children, tab, activeTab, onSelect }) => {
  const isActive = tab === activeTab;

  return (
    <a
      role='tab'
      onClick={isActive ? undefined : () => onSelect(tab)}
      className={`tab ${isActive ? 'tab-active font-semibold' : ''}`}
    >
      {children}
    </a>
  );
};

export const Tabs = () => {
  const [activeTab, setActiveTab] = React.useState<Tab>('create');

  return (
    <>
      <div role='tablist' className='tabs tabs-border'>
        <TabTitle tab='create' activeTab={activeTab} onSelect={setActiveTab}>
          Create a new list
        </TabTitle>
        <TabTitle tab='attach' activeTab={activeTab} onSelect={setActiveTab}>
          Attach existing
        </TabTitle>
      </div>

      {activeTab === 'create' && <TabCreate />}
      {activeTab === 'attach' && <TabAttach />}
    </>
  );
};
