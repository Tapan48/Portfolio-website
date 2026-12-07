"use client";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";

export function WorkX() {
  const workExperience = [
    {
      role: "Software Engineer",
      company: "PointCross Life Sciences",
      period: "January 2026 - March 2026",
      description: [
        "• Built an internal **CRUD application using Django**, supporting backend data operations alongside the SDIS visualization layer.",

        "• Debugged and enhanced charts, grids, and filtering in the SDIS module using **Ext JS**, **D3.js**, **Plotly**, and Crossfilter.",

        "• Resolved functional and performance issues in visualization components and optimized client-side filtering and rendering workflows.",
      ],
      skills: ["Django", "Python", "Ext JS", "D3.js", "Plotly"],
    },
    {
      role: "Data Analyst Intern",
      company: "InLighnX Global Pvt. Ltd",
      period: "September 2025 - November 2025",
      description: [
        "• Developed WhatsApp Chat Analytics using **Python** and TextBlob to process **15,000+ messages from 8 users**, covering sentiment, emoji use, response times, and behavioral profiling.",

        "• Built a **Streamlit dashboard with 10+ analytical features**, including word clouds, heatmaps, and time-series charts using Plotly and Matplotlib.",
      ],
      skills: ["Python", "Streamlit", "Plotly", "Matplotlib"],
    },
    {
      role: "Backend Developer (Contract)",
      company: "DiligenceAI",
      period: "November 2024 - January 2025",
      description: [
        "• Built **3 Next.js API endpoints** to create, retrieve, and synchronize LinkedIn profile and connection data using **PostgreSQL and Drizzle ORM**.",

        "• Integrated LinkedIn account connection and **2 Unipile webhooks** to process synchronization events and update PostgreSQL records; implemented authentication and protected API routes.",

        "• Optimized PostgreSQL queries and configured **connection pooling** to reuse database connections and reduce repeated connection overhead.",
      ],
      skills: ["Next.js", "PostgreSQL", "Drizzle ORM", "Webhooks", "Unipile API"],
    },
    {
      role: "Backend Developer Intern",
      company: "Techjet.ai",
      period: "January 2024 - June 2024",
      description: [
        "• Built a **Node.js/Express.js service-request API**, validating JSON inputs, storing requests in **MongoDB**, and returning created records with IDs and HTTP statuses.",

        "• Corrected request/database-handling logic and strengthened validation; checked affected endpoints using varied inputs and expected responses.",
      ],
      skills: ["Node.js", "Express.js", "MongoDB"],
    },
    {
      role: "Frontend Developer Intern",
      company: "Alamnack Technologies",
      period: "May 2023 - August 2023",
      description: [
        "• Configured an **AWS EC2** instance and deployed a books API for integration with a mobile application.",
      ],
      skills: ["AWS EC2"],
    },
  ];

  const formatDescription = (desc: string) => {
    return desc.replace(
      /\*\*(.*?)\*\*/g,
      '<span class="text-purple-400 font-semibold">$1</span>'
    );
  };

  return (
    <section id="workx" className="min-h-screen flex items-start pt-32 px-4">
      <div className="max-w-6xl mx-auto w-full">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl lg:text-7xl text-center font-bold mb-16 text-white"
        >
          About Me and{" "}
          <span className="relative inline-block">
            <motion.span
              className="absolute inset-0 rounded-lg bg-gradient-to-r from-indigo-300 to-purple-300 dark:from-indigo-500 dark:to-purple-500"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              viewport={{ once: true }}
              style={{ originX: 0 }}
            />
            <span className="relative z-10 text-black dark:text-black whitespace-nowrap">
              My Work
            </span>
          </span>
        </motion.h2>

        <Tabs defaultValue="about" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="experience">Experience</TabsTrigger>
            <TabsTrigger value="about">About Me</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
          </TabsList>

          <TabsContent value="about">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>About Me</CardTitle>
                </CardHeader>
                <CardContent className="text-black leading-relaxed">
                  I am a{" "}
                  <span className="font-bold text-purple-500">
                    Python backend developer
                  </span>{" "}
                  with professional experience building{" "}
                  <span className="font-bold text-purple-500">REST APIs</span>,
                  integrating{" "}
                  <span className="font-bold text-purple-500">PostgreSQL</span>{" "}
                  and <span className="font-bold text-purple-500">MongoDB</span>
                  , and connecting external services through webhooks. In my own
                  projects I&apos;ve built{" "}
                  <span className="font-bold text-purple-500">Django</span> and{" "}
                  <span className="font-bold text-purple-500">FastAPI</span>{" "}
                  services covering JWT authentication, concurrency-safe ticket
                  reservations with row locking, background processing with{" "}
                  <span className="font-bold text-purple-500">Celery</span> and{" "}
                  <span className="font-bold text-purple-500">Redis</span>, and
                  streamed document question answering, each shipped with{" "}
                  <span className="font-bold text-purple-500">pytest</span>{" "}
                  suites and{" "}
                  <span className="font-bold text-purple-500">
                    Docker Compose
                  </span>{" "}
                  deployments. I hold a B.Tech in Data Science and Artificial
                  Intelligence from IIIT Dharwad.
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="experience">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="grid gap-4"
            >
              {workExperience.map((exp, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle>{exp.role}</CardTitle>
                    <CardDescription>
                      {exp.company} | {exp.period}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      {exp.description.map((desc, i) => (
                        <div
                          key={i}
                          dangerouslySetInnerHTML={{
                            __html: formatDescription(desc),
                          }}
                          className="mb-2"
                        />
                      ))}
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {exp.skills.map((skill) => (
                        <Badge key={skill} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="achievements">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Key Achievements</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    I&apos;ve done well in my studies, scoring{" "}
                    <span className="text-blue-400 font-semibold">94.33%</span>{" "}
                    in{" "}
                    <span className="text-purple-400 font-semibold">
                      10th ICSE
                    </span>{" "}
                    (with{" "}
                    <span className="text-blue-400 font-semibold">100</span> in
                    Math),{" "}
                    <span className="text-blue-400 font-semibold">94.8%</span>{" "}
                    in{" "}
                    <span className="text-purple-400 font-semibold">
                      12th CBSE
                    </span>
                    , and ranking{" "}
                    <span className="text-blue-400 font-semibold">22910</span>{" "}
                    in{" "}
                    <span className="text-purple-400 font-semibold">
                      JEE Mains
                    </span>{" "}
                    with a{" "}
                    <span className="text-blue-400 font-semibold">97.95</span>{" "}
                    percentile. In my work, I&apos;ve made important
                    contributions to different projects. At{" "}
                    <span className="text-purple-400 font-semibold">
                      DiligenceAI
                    </span>
                    , I designed{" "}
                    <span className="text-purple-400 font-semibold">
                      PostgreSQL
                    </span>{" "}
                    database models and implemented{" "}
                    <span className="text-purple-400 font-semibold">
                      LinkedIn
                    </span>{" "}
                    profile synchronization using{" "}
                    <span className="text-purple-400 font-semibold">
                      Unipile API
                    </span>
                    , improving data management efficiency. At{" "}
                    <span className="text-purple-400 font-semibold">
                      Alamnack Technologies
                    </span>
                    , I developed a reading platform with book summaries and
                    configured{" "}
                    <span className="text-purple-400 font-semibold">
                      AWS EC2
                    </span>{" "}
                    for backend hosting. At{" "}
                    <span className="text-purple-400 font-semibold">
                      Techjet.ai
                    </span>
                    , I built RESTful APIs for the{" "}
                    <span className="text-purple-400 font-semibold">
                      Digi Seva
                    </span>{" "}
                    project using{" "}
                    <span className="text-purple-400 font-semibold">
                      MongoDB
                    </span>{" "}
                    and{" "}
                    <span className="text-purple-400 font-semibold">
                      Express.js
                    </span>
                    . These experiences have strengthened my full-stack
                    development skills, particularly in database design, API
                    integration, and cloud services.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
