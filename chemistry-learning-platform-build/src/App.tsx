import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Home } from '@/pages/Home';
import { Topics } from '@/pages/Topics';
import { TopicDetail } from '@/pages/TopicDetail';
import { PeriodicTable } from '@/pages/PeriodicTable';
import { Solubility } from '@/pages/Solubility';
import { Lab } from '@/pages/Lab';
import { Videos } from '@/pages/Videos';

export const App = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/topics" element={<Topics />} />
          <Route path="/topics/:topicId" element={<TopicDetail />} />
          <Route path="/periodic-table" element={<PeriodicTable />} />
          <Route path="/solubility" element={<Solubility />} />
          <Route path="/lab" element={<Lab />} />
          <Route path="/videos" element={<Videos />} />
        </Routes>
      </Layout>
    </Router>
  );
};
