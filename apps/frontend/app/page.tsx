"use client";

import Link from "next/link";
import { Button } from "@repo/ui/button";
import { SlideUp, FadeIn } from "@repo/ui/animations";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <FadeIn>
        <div className="text-center max-w-2xl mx-auto">
          <SlideUp>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Project Marketplace
            </h1>
          </SlideUp>
          <SlideUp delay={0.1}>
            <p className="mt-6 text-lg text-muted-foreground">
              Connect with talented problem solvers to bring your projects to life.
              Create projects, manage tasks, and collaborate seamlessly.
            </p>
          </SlideUp>
          <SlideUp delay={0.2}>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg">Get Started</Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="lg">
                  Sign In
                </Button>
              </Link>
            </div>
          </SlideUp>
        </div>
      </FadeIn>
    </div>
  );
}
