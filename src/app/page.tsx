"use client";

import { useApp } from "@/context/AppContext";
import HomePage from "@/components/modules/HomePage";
import CareerPage from "@/components/modules/CareerPage";
import LmsPage from "@/components/modules/LmsPage";
import AcademyPage from "@/components/modules/AcademyPage";
import EmployeePage from "@/components/modules/EmployeePage";
import BlogPage from "@/components/modules/BlogPage";

export default function RootPage() {
  const { activeModule } = useApp();

  // Mount components dynamically based on global navigation module state
  switch (activeModule) {
    case "career":
      return <CareerPage />;
    case "lms":
      return <LmsPage />;
    case "academy":
      return <AcademyPage />;
    case "employee":
      return <EmployeePage />;
    case "blog":
      return <BlogPage />;
    case "home":
    default:
      return <HomePage />;
  }
}
