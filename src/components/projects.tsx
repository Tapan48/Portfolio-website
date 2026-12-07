"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";

interface Project {
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl: string;
}

const projects: Project[] = [
  {
    title: "Event Ticketing & Booking Platform",
    description:
      "REST APIs for event management, ticket reservations, and check-in with JWT auth and role-based permissions. PostgreSQL transactions and row locking prevent overselling: when 20 buyers race for the last ticket, exactly one succeeds. Celery/Redis jobs handle reservation expiry and ticket emails; 214 pytest tests with 90%+ coverage enforced in GitHub Actions CI.",
    technologies: [
      "Python",
      "Django REST Framework",
      "PostgreSQL",
      "Celery",
      "Redis",
      "Docker Compose",
      "pytest",
    ],
    githubUrl: "https://github.com/Tapan48/event_ticket_booking_api",
    liveUrl: "https://event-ticket-booking.duckdns.org/",
    imageUrl: "/event-ticketing.png",
  },
  {
    title: "RAG Document Q&A",
    description:
      "Document upload and question-answering APIs with FastAPI and PostgreSQL/pgvector, Celery/Redis background processing, and streamed answers with source citations (15/15 correct in a live evaluation). JWT auth, Argon2 hashing, and per-user ownership checks; streaming timeout and cancellation handling covered by a 183-test pytest suite.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL/pgvector",
      "SQLAlchemy",
      "Celery",
      "Redis",
      "Docker Compose",
      "pytest",
    ],
    githubUrl: "https://github.com/Tapan48/rag-document-qa",
    liveUrl: "https://tapan-rag.duckdns.org/",
    imageUrl: "/rag-document-qa.png",
  },
  {
    title: "AI Resume Parser & Job Matcher",
    description:
      "FastAPI app that turns PDF resumes into structured data using LLM structured outputs (OpenAI or Claude, switchable) and scores them against job descriptions. Every matching claim is backed by a quote the server verifies, and the 0–100 score is computed in code, not by the model. Invite-only accounts with JWT auth; 261 pytest tests at 98% coverage against real PostgreSQL in GitHub Actions CI.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "OpenAI / Claude",
      "Docker",
      "pytest",
    ],
    githubUrl: "https://github.com/Tapan48/ai-resume-parser",
    liveUrl: "https://ai-resume-parser-ivory.vercel.app/",
    imageUrl: "/ai-resume-parser.png",
  },
  {
    title: "Automated Stock Screening Platform",
    description:
      "Stock screening platform built with FastAPI and React/TypeScript that computes RSI, SMA, Bollinger Bands, and trend signals using linear regression. Integrates Zerodha's Kite Connect API and WebSockets for live market data and indicator recalculation, with portfolio management and backtesting. Automated extraction and cleaning of NSE instrument data into a dataset of 2,700+ equity stocks.",
    technologies: [
      "Python",
      "FastAPI",
      "WebSockets",
      "Kite Connect API",
      "React",
      "TypeScript",
    ],
    githubUrl: "https://github.com/Tapan48/Stock_Screener",
    liveUrl: "https://stock-screener-tapan.duckdns.org/",
    imageUrl: "/stock-screener-dashboard.png",
  },
];

const letters = "Projects".split("");

export function Projects() {
  return (
    <section id="projects" className="py-16 px-6 mt-20 md:mt-16">
      <div className="max-w-7xl mx-auto">
        <div className="relative inline-block w-full text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-4xl md:text-7xl text-center font-bold text-white"
          >
            My{" "}
            <span className="relative">
              <motion.span
                className="absolute inset-0 rounded-lg bg-gradient-to-r from-indigo-300 to-purple-300 dark:from-indigo-500 dark:to-purple-500"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
                viewport={{ once: true }}
                style={{ originX: 0 }}
              />
              <span className="relative z-10 text-black dark:text-black">
                Projects
              </span>
            </span>
          </motion.h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-32 w-full max-w-6xl mx-auto">
          {projects.map((project, index) => {
            // Calculate row index
            const rowIndex = Math.floor(index / 3);
            // Get all projects in the same row
            const rowProjects = projects.slice(
              rowIndex * 3,
              (rowIndex + 1) * 3
            );
            // Find the maximum description length in the row
            const maxDescriptionLength = Math.max(
              ...rowProjects.map((p) => p.description.length)
            );
            // Find the maximum number of technologies in the row
            const maxTechnologies = Math.max(
              ...rowProjects.map((p) => p.technologies.length)
            );

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-2"
              >
                <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden border-4 border-white h-full flex flex-col">
                  <CardHeader className="flex-shrink-0 p-6">
                    <div className="overflow-hidden rounded-lg mb-6 aspect-video relative">
                      <Image
                        src={project.imageUrl}
                        alt={project.title}
                        fill
                        unoptimized
                        className="object-cover transform group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardTitle className="text-xl mb-3">
                      {project.title}
                    </CardTitle>
                    <CardDescription
                      className="text-sm"
                      style={{
                        minHeight: `${
                          Math.ceil(maxDescriptionLength / 50) * 1.5
                        }rem`,
                      }}
                    >
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 p-6">
                    <div
                      className="flex flex-wrap gap-3"
                      style={{
                        minHeight: `${Math.ceil(maxTechnologies / 3) * 2}rem`,
                      }}
                    >
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="flex gap-4 mt-auto p-6">
                    {project.githubUrl && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(project.githubUrl, "_blank")}
                        className="border-2"
                      >
                        <Github className="mr-2 h-4 w-4" />
                        Code
                      </Button>
                    )}
                    {project.liveUrl && (
                      <Button
                        variant="default"
                        size="sm"
                        onClick={() => window.open(project.liveUrl, "_blank")}
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live Demo
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
