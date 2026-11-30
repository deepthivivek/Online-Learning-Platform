'use client';

import React, { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ProgressProvider } from '@/context/ProgressContext';
import { Layout } from '@/components/Layout';
import { CatalogPage } from '@/views/CatalogPage';
import { CourseDetailPage } from '@/views/CourseDetailPage';
import { LessonPlayerPage } from '@/views/LessonPlayerPage';
import { QuizPage } from '@/views/QuizPage';
import { DashboardPage } from '@/views/DashboardPage';
import { CertificatePage } from '@/views/CertificatePage';
import { LoginPage } from '@/views/LoginPage';
import { NotFoundCard } from '@/components/NotFoundCard';

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function AppRouter() {
  return (
    <ProgressProvider>
      <HashRouter>
        <ScrollToTopOnRoute />
        <Layout>
          <Routes>
            <Route path="/" element={<CatalogPage />} />
            <Route path="/course/:courseId" element={<CourseDetailPage />} />
            <Route path="/learn/:courseId/:lessonId" element={<LessonPlayerPage />} />
            <Route path="/quiz/:courseId/:quizId" element={<QuizPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/certificate/:courseId" element={<CertificatePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="*"
              element={
                <NotFoundCard
                  title="Page Not Found"
                  description="The route you visited does not exist. Use the button below to return to the course catalog."
                />
              }
            />
          </Routes>
        </Layout>
      </HashRouter>
    </ProgressProvider>
  );
}
