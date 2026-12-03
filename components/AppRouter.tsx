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

import { COURSES } from '@/data/courses';

function resolveRouteTitle(pathname: string): string {
  if (pathname === '/') {
    return 'Browse Courses · Kestrel Academy';
  }
  if (pathname === '/dashboard') {
    return 'My Progress · Kestrel Academy';
  }
  if (pathname === '/login') {
    return 'Learner Profile & Sign In · Kestrel Academy';
  }
  if (pathname.startsWith('/course/')) {
    const courseId = pathname.split('/')[2];
    const course = COURSES.find((c) => c.id === courseId);
    return course
      ? `${course.title} · Course Overview · Kestrel Academy`
      : 'Course Overview · Kestrel Academy';
  }
  if (pathname.startsWith('/learn/')) {
    const parts = pathname.split('/');
    const courseId = parts[2];
    const lessonId = parts[3];
    const course = COURSES.find((c) => c.id === courseId);
    const lesson = course?.modules.flatMap((m) => m.lessons).find((l) => l.id === lessonId);
    if (course && lesson) {
      return `${lesson.title} · ${course.title} · Kestrel Academy`;
    }
    return 'Lesson Player · Kestrel Academy';
  }
  if (pathname.startsWith('/quiz/')) {
    const parts = pathname.split('/');
    const courseId = parts[2];
    const quizId = parts[3];
    const course = COURSES.find((c) => c.id === courseId);
    const quiz = course?.quizzes.find((q) => q.id === quizId);
    if (course && quiz) {
      return `${quiz.title} · ${course.title} · Kestrel Academy`;
    }
    return 'Course Quiz · Kestrel Academy';
  }
  if (pathname.startsWith('/certificate/')) {
    const courseId = pathname.split('/')[2];
    const course = COURSES.find((c) => c.id === courseId);
    return course
      ? `Certificate: ${course.title} · Kestrel Academy`
      : 'Certificate · Kestrel Academy';
  }
  return 'Page Not Found · Kestrel Academy';
}

function RouteManager() {
  const { pathname } = useLocation();
  const pageTitle = resolveRouteTitle(pathname);

  useEffect(() => {
    document.title = pageTitle;
    window.scrollTo(0, 0);
  }, [pathname, pageTitle]);

  return (
    <div role="status" aria-live="polite" className="sr-only">
      Navigated to {pageTitle}
    </div>
  );
}

export function AppRouter() {
  return (
    <ProgressProvider>
      <HashRouter>
        <RouteManager />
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
