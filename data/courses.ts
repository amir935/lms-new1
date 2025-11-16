export const courses = [
  {
    id: "200eeffab6ff9568",
    title: "MuleSoft Development",
    batch: "MuleSoft Batch",
    class: "Class of MuleSoft October 2025 Batch",
    status: "Active",
    duration: "3 months",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnHVo1GZMJu2T3ethPn1eYZ2htv1x69Its6klYhMBYZEzm9ycN8ed6SeF5R84RwZrn9Zg&usqp=CAU",

    phases: [
      {
        id: 1,
        title: "Phase 1: Introduction and Fundamentals of MuleSoft",
        icon: "https://assets.stickpng.com/images/58480a44cef1014c0b5e4917.png",
        description:
          "In this phase, learners will establish a strong understanding of MuleSoft and its ecosystem and explore key concepts such as API-led connectivity, Mule ESB integration, and the Anypoint Platform. Setting up development environment, designing APIs with RAML, and implementing SOAP and REST services. You will also gain hands-on experience with API design, publishing APIs to Anypoint Exchange, and understanding Mule events and messages.",

        weeks: [
          {
            weekId: 1,
            title: "Introduction to MuleSoft",
            sessions: [
              {
                sessionId: "p1w1s1",
                title: "Introduction to MuleSoft",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "What is MuleSoft", duration: "18m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "MuleSoft Features and Benefits", duration: "16m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "What is an API?", duration: "5m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.4", title: "What is Integration?", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.5", title: "Components of Integration in MuleSoft", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.6", title: "MuleSoft ESB Integration Architecture", duration: "5m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.7", title: "Anypoint Platform Overview", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/p1w1s1.pdf",
                checklistLink: "/checklists?p1w1s1"
              },
              {
                sessionId: "p1w1s2",
                title: "Mule API Development Life Cycle and Components",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "API-Led Lifecycle Overview", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Components of an API", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Understanding Endpoints and Resources", duration: "8m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/p1w1s2.pdf",
                checklistLink: "/checklists?p1w1s2"
              }
            ]
          },

          {
            weekId: 2,
            title: "API-Led Connectivity Concepts",
            sessions: [
              {
                sessionId: "p1w2s1",
                title: "Understanding API-Led Layers",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "What is API-Led Connectivity?", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "System, Process & Experience Layers", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/p1w2s1.pdf",
                checklistLink: "/checklists?p1w2s1"
              },
              {
                sessionId: "p1w2s2",
                title: "Designing API-Led Solutions",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Layer Reuse & Scalability", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Avoiding Point-to-Point Integration", duration: "7m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/p1w2s2.pdf",
                checklistLink: "/checklists?p1w2s2"
              }
            ]
          },

          {
            weekId: 3,
            title: "Anypoint Platform Fundamentals",
            sessions: [
              {
                sessionId: "p1w3s1",
                title: "Anypoint Platform Tools",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Exchange & API Designer Overview", duration: "8m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "API Mocking & Documentation", duration: "7m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/p1w3s1.pdf",
                checklistLink: "/checklists?p1w3s1"
              },
              {
                sessionId: "p1w3s2",
                title: "Working With Anypoint Exchange",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Discovering Connectors & APIs", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/p1w3s2.pdf",
                checklistLink: "/checklists?p1w3s2"
              }
            ]
          },

          {
            weekId: 4,
            title: "RAML & API Specification Design",
            sessions: [
              {
                sessionId: "p1w4s1",
                title: "RAML Fundamentals",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "RAML Basics & Structure", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/p1w4s1.pdf",
                checklistLink: "/checklists?p1w4s1"
              },
              {
                sessionId: "p1w4s2",
                title: "Hands-on RAML Modeling",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Types, Examples & Traits", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/p1w4s2.pdf",
                checklistLink: "/checklists?p1w4s2"
              }
            ]
          }
        ]
      },
      {
  id: 2,
  title: "Phase 2: MuleSoft 4 Development, Flows, Routers & DataWeave",
  icon: "https://assets.stickpng.com/images/58480a44cef1014c0b5e4917.png",
  description:
    "In this phase, learners will focus on Mule 4 application development, message structure, event processors, routing, and introduction to DataWeave. You will implement flows, subflows, choice routers, error handling, and begin transforming data between formats using DataWeave.",
  weeks: [
    {
      weekId: 1,
      title: "Mule Events, Message Structure & Flow Basics",
      sessions: [
        {
          sessionId: "p2w1s1",
          title: "Mule Events & Message Anatomy",
          liveRecording: null,
          videos: [
            {
              id: "2.1",
              title: "Mule Event, Message & Message Components",
              duration: "14m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "2.2",
              title: "Message Attributes & Payload",
              duration: "12m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "2.3",
              title: "Event Life Cycle in Mule 4",
              duration: "11m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            }
          ],
          notesLink: "/notes/p2w1s1.pdf",
          checklistLink: "/checklists?p2w1s1"
        },
        {
          sessionId: "p2w1s2",
          title: "Building Flows & Subflows",
          liveRecording: null,
          videos: [
            {
              id: "2.4",
              title: "Creating Flows with HTTP Listener",
              duration: "13m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "2.5",
              title: "Subflows, Private Flows & Flow References",
              duration: "12m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "2.6",
              title: "Flow Design Best Practices",
              duration: "10m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            }
          ],
          notesLink: "/notes/p2w1s2.pdf",
          checklistLink: "/checklists?p2w1s2"
        }
      ]
    },
    {
      weekId: 2,
      title: "Connectors, Scopes & Configuration",
      sessions: [
        {
          sessionId: "p2w2s1",
          title: "Configuring Connectors & Global Elements",
          liveRecording: null,
          videos: [
            {
              id: "2.7",
              title: "What Are Connectors & Global Configurations?",
              duration: "12m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "2.8",
              title: "HTTP, DB & File Connector Basics",
              duration: "13m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "2.9",
              title: "Securing Credentials with Properties",
              duration: "11m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            }
          ],
          notesLink: "/notes/p2w2s1.pdf",
          checklistLink: "/checklists?p2w2s1"
        },
        {
          sessionId: "p2w2s2",
          title: "Scopes, Flow Control & Async Processing",
          liveRecording: null,
          videos: [
            {
              id: "2.10",
              title: "Scatter-Gather & Parallel Processing",
              duration: "13m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "2.11",
              title: "For Each Scope & Collection Processing",
              duration: "12m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "2.12",
              title: "Async Scope & Performance Considerations",
              duration: "10m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            }
          ],
          notesLink: "/notes/p2w2s2.pdf",
          checklistLink: "/checklists?p2w2s2"
        }
      ]
    },
    {
      weekId: 3,
      title: "Routers, Choice Flows & Error Handling",
      sessions: [
        {
          sessionId: "p2w3s1",
          title: "Choice, Validation & Routing Patterns",
          liveRecording: null,
          videos: [
            {
              id: "2.13",
              title: "Choice Router & Conditional Logic",
              duration: "12m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "2.14",
              title: "Validation Module Introduction",
              duration: "11m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "2.15",
              title: "Routing Based on Payload & Attributes",
              duration: "10m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            }
          ],
          notesLink: "/notes/p2w3s1.pdf",
          checklistLink: "/checklists?p2w3s1"
        },
        {
          sessionId: "p2w3s2",
          title: "Error Handling Strategies",
          liveRecording: null,
          videos: [
            {
              id: "2.16",
              title: "On Error Continue vs On Error Propagate",
              duration: "13m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "2.17",
              title: "Global Error Handlers & Error Types",
              duration: "12m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "2.18",
              title: "Designing Robust Error Handling Patterns",
              duration: "11m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            }
          ],
          notesLink: "/notes/p2w3s2.pdf",
          checklistLink: "/checklists?p2w3s2"
        }
      ]
    },
    {
      weekId: 4,
      title: "DataWeave 2.0 Fundamentals",
      sessions: [
        {
          sessionId: "p2w4s1",
          title: "DataWeave Language Basics",
          liveRecording: null,
          videos: [
            {
              id: "2.19",
              title: "DataWeave Syntax & Structure",
              duration: "13m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "2.20",
              title: "Types, Functions & Modules",
              duration: "12m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "2.21",
              title: "Reading from Payload & Variables",
              duration: "11m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            }
          ],
          notesLink: "/notes/p2w4s1.pdf",
          checklistLink: "/checklists?p2w4s1"
        },
        {
          sessionId: "p2w4s2",
          title: "Transforming Between JSON, XML & CSV",
          liveRecording: null,
          videos: [
            {
              id: "2.22",
              title: "JSON to XML & XML to JSON",
              duration: "13m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "2.23",
              title: "CSV Parsing & Generation",
              duration: "12m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "2.24",
              title: "Reusable Mappings & Best Practices",
              duration: "10m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            }
          ],
          notesLink: "/notes/p2w4s2.pdf",
          checklistLink: "/checklists?p2w4s2"
        }
      ]
    }
  ]
},
{
  id: 3,
  title: "Phase 3: Advanced DataWeave, APIs, Deployments & Monitoring",
  icon: "https://assets.stickpng.com/images/58480a44cef1014c0b5e4917.png",
  description:
    "This phase focuses on advanced DataWeave, reusable API-led designs, security, deployments to CloudHub, and monitoring & observability using Anypoint Monitoring and logs. By the end of this phase, learners will be able to design production-ready integrations and understand deployment lifecycle.",
  weeks: [
    {
      weekId: 1,
      title: "Advanced DataWeave Patterns",
      sessions: [
        {
          sessionId: "p3w1s1",
          title: "DataWeave Functions & Modules",
          liveRecording: null,
          videos: [
            {
              id: "3.1",
              title: "Creating Custom Functions",
              duration: "13m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "3.2",
              title: "Using map, pluck, reduce",
              duration: "12m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "3.3",
              title: "Working with Nested Structures",
              duration: "11m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            }
          ],
          notesLink: "/notes/p3w1s1.pdf",
          checklistLink: "/checklists?p3w1s1"
        },
        {
          sessionId: "p3w1s2",
          title: "Error Handling & Performance in DataWeave",
          liveRecording: null,
          videos: [
            {
              id: "3.4",
              title: "Null Handling & Default Values",
              duration: "12m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "3.5",
              title: "Try/Catch & Validation in DataWeave",
              duration: "11m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "3.6",
              title: "Performance Tips for Large Payloads",
              duration: "10m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            }
          ],
          notesLink: "/notes/p3w1s2.pdf",
          checklistLink: "/checklists?p3w1s2"
        }
      ]
    },
    {
      weekId: 2,
      title: "Secure APIs, Policies & Client Management",
      sessions: [
        {
          sessionId: "p3w2s1",
          title: "Publishing & Managing APIs in API Manager",
          liveRecording: null,
          videos: [
            {
              id: "3.7",
              title: "Managing APIs from Anypoint Exchange",
              duration: "13m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "3.8",
              title: "API Versioning & Deprecation",
              duration: "11m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "3.9",
              title: "Client ID Enforcement Policy",
              duration: "10m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            }
          ],
          notesLink: "/notes/p3w2s1.pdf",
          checklistLink: "/checklists?p3w2s1"
        },
        {
          sessionId: "p3w2s2",
          title: "Security, Rate Limiting & SLA Tiers",
          liveRecording: null,
          videos: [
            {
              id: "3.10",
              title: "Rate Limiting & Throttling Policies",
              duration: "12m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "3.11",
              title: "OAuth 2.0 & External Identity Providers (Overview)",
              duration: "13m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "3.12",
              title: "SLA Tiers & Contracts in API Manager",
              duration: "11m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            }
          ],
          notesLink: "/notes/p3w2s2.pdf",
          checklistLink: "/checklists?p3w2s2"
        }
      ]
    },
    {
      weekId: 3,
      title: "Deployments to CloudHub & Runtimes",
      sessions: [
        {
          sessionId: "p3w3s1",
          title: "Packaging & Deploying Mule Applications",
          liveRecording: null,
          videos: [
            {
              id: "3.13",
              title: "Mule Application Structure & JAR Packaging",
              duration: "12m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "3.14",
              title: "Deploying to CloudHub via Anypoint Platform",
              duration: "13m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "3.15",
              title: "Runtime Manager Basics",
              duration: "11m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            }
          ],
          notesLink: "/notes/p3w3s1.pdf",
          checklistLink: "/checklists?p3w3s1"
        },
        {
          sessionId: "p3w3s2",
          title: "Properties, Environments & Logging",
          liveRecording: null,
          videos: [
            {
              id: "3.16",
              title: "Externalizing Properties per Environment",
              duration: "12m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "3.17",
              title: "Secure Properties & Secrets Management (Overview)",
              duration: "11m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "3.18",
              title: "Logging Strategies & Correlation IDs",
              duration: "11m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            }
          ],
          notesLink: "/notes/p3w3s2.pdf",
          checklistLink: "/checklists?p3w3s2"
        }
      ]
    },
    {
      weekId: 4,
      title: "Monitoring, Observability & Final Capstone",
      sessions: [
        {
          sessionId: "p3w4s1",
          title: "Monitoring & Troubleshooting in Anypoint",
          liveRecording: null,
          videos: [
            {
              id: "3.19",
              title: "Anypoint Monitoring Overview",
              duration: "12m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "3.20",
              title: "Dashboards, Alerts & Metrics",
              duration: "12m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "3.21",
              title: "Analyzing Logs & Failures",
              duration: "11m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            }
          ],
          notesLink: "/notes/p3w4s1.pdf",
          checklistLink: "/checklists?p3w4s1"
        },
        {
          sessionId: "p3w4s2",
          title: "End-to-End API-Led Capstone",
          liveRecording: null,
          videos: [
            {
              id: "3.22",
              title: "Designing System, Process & Experience APIs",
              duration: "14m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "3.23",
              title: "Implementing & Deploying the Capstone Integration",
              duration: "15m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            },
            {
              id: "3.24",
              title: "Review, Q&A & Next Certification Steps",
              duration: "13m",
              url: "https://youtube.com/watch?v=PLACEHOLDER",
              type: "PRE_RECORDED"
            }
          ],
          notesLink: "/notes/p3w4s2.pdf",
          checklistLink: "/checklists?p3w4s2"
        }
      ]
    }
  ]
}

    ]
  },

  {
    id: "course_sp_001",
    title: "SharePoint Developer & Power Platform",
    batch: "SharePoint Batch",
    class: "Class of SharePoint 2025",
    status: "Active",
    duration: "3 months",
    logo: "https://play-lh.googleusercontent.com/f5m1W5yi3SvVsScU43CHGqjp_YbEDnPELYDqGk-Uwv5heB-BXvScQGeYa74lAq26Xgw",

    phases: [
      {
        id: 1,
        title: "Phase 1: SharePoint & Site Administration",
        icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYqCBCpfVFBL7nxCwddH80XV_1OkXdUykCBiAGGnmigbj6hD4j2_k_BZEnvYYkvwU0EMQ&usqp=CAU",
        description: "Learn core SharePoint Online, modern sites, lists, libraries, permissions & governance.",
        weeks: [
          {
            weekId: 1,
            title: "SP Introduction & Site Structures",
            sessions: [
              {
                sessionId: "sp_p1w1s1",
                title: "SharePoint Online Overview",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "What is SharePoint Online?", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Modern vs Classic Experience", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "SharePoint Site Types (Team, Communication, Hub)", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p1w1s1.pdf",
                checklistLink: "/checklists?sp_p1w1s1"
              },
              {
                sessionId: "sp_p1w1s2",
                title: "Sites, Subsites & Navigation",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Creating Sites & Site Collections", duration: "15m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Top/Left Navigation Basics", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Hub Site Association", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p1w1s2.pdf",
                checklistLink: "/checklists?sp_p1w1s2"
              }
            ]
          },
          {
            weekId: 2,
            title: "Lists, Libraries, Views & Metadata",
            sessions: [
              {
                sessionId: "sp_p1w2s1",
                title: "Working with Lists",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Creating Custom Lists & Columns", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Choice, Lookup & Person Columns", duration: "16m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Validation & Calculated Columns", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p1w2s1.pdf",
                checklistLink: "/checklists?sp_p1w2s1"
              },
              {
                sessionId: "sp_p1w2s2",
                title: "Libraries, Views & Filtering",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Document Libraries and Folders", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Views: Standard, Datasheet, Calendar", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Sorting, Grouping & Filters", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p1w2s2.pdf",
                checklistLink: "/checklists?sp_p1w2s2"
              }
            ]
          },
          {
            weekId: 3,
            title: "Permissions & SharePoint Governance",
            sessions: [
              {
                sessionId: "sp_p1w3s1",
                title: "Permission Basics",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "SharePoint Security Model Overview", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Groups, Roles & Permission Levels", duration: "15m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Inheritance & Unique Permissions", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p1w3s1.pdf",
                checklistLink: "/checklists?sp_p1w3s1"
              },
              {
                sessionId: "sp_p1w3s2",
                title: "Governance & Best Practices",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Site Provisioning Governance", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Naming Conventions & Taxonomy", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Audit & Compliance Overview", duration: "8m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p1w3s2.pdf",
                checklistLink: "/checklists?sp_p1w3s2"
              }
            ]
          },
          {
            weekId: 4,
            title: "Power Apps & SharePoint Integration Basics",
            sessions: [
              {
                sessionId: "sp_p1w4s1",
                title: "Introduction to Power Apps with SharePoint",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Power Apps Types & Scenarios", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Connecting to SharePoint Lists", duration: "15m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Basic Forms & Galleries", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p1w4s1.pdf",
                checklistLink: "/checklists?sp_p1w4s1"
              },
              {
                sessionId: "sp_p1w4s2",
                title: "Publishing & Permissions for Apps",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "App Sharing & Security", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Environment & Dataverse Basics", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "End-to-End Demo: SP + Canvas App", duration: "17m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p1w4s2.pdf",
                checklistLink: "/checklists?sp_p1w4s2"
              }
            ]
          }
        ]
      },
      {
        id: 2,
        title: "Phase 2: Power Automate, Power Apps & Dataverse",
        icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjL07XbhweIcJtQXw8kU1ysZVMn8AqMus0xA&s",
        description: "Hands-on apps, flows, Dataverse, business rules, automation & connectors.",
        weeks: [
          {
            weekId: 1,
            title: "Canvas Apps Deep Dive",
            sessions: [
              {
                sessionId: "sp_p2w1s1",
                title: "Building Advanced Canvas Screens",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Screen Navigation & Variables", duration: "16m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Collections & Data Shaping", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Reusable Components", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p2w1s1.pdf",
                checklistLink: "/checklists?sp_p2w1s1"
              },
              {
                sessionId: "sp_p2w1s2",
                title: "Forms, Validation & UX",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Edit & Display Forms with SP Lists", duration: "15m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Validation Rules & Error Handling", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "User Experience Tips & Tricks", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p2w1s2.pdf",
                checklistLink: "/checklists?sp_p2w1s2"
              }
            ]
          },
          {
            weekId: 2,
            title: "Power Automate Triggers & Actions",
            sessions: [
              {
                sessionId: "sp_p2w2s1",
                title: "Flow Types & Triggers",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Automated, Instant & Scheduled Flows", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "SharePoint Triggers (Item Created/Modified)", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Trigger Conditions", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p2w2s1.pdf",
                checklistLink: "/checklists?sp_p2w2s1"
              },
              {
                sessionId: "sp_p2w2s2",
                title: "Working with Actions & Expressions",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Compose, Apply to Each, Condition", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Using Expressions for Data Manipulation", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Error Handling & Retry Policies", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p2w2s2.pdf",
                checklistLink: "/checklists?sp_p2w2s2"
              }
            ]
          },
          {
            weekId: 3,
            title: "Dataverse Tables, Columns & Relationships",
            sessions: [
              {
                sessionId: "sp_p2w3s1",
                title: "Dataverse Fundamentals",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Environments & Dataverse Architecture", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Standard vs Custom Tables", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Columns, Datatypes & Choices", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p2w3s1.pdf",
                checklistLink: "/checklists?sp_p2w3s1"
              },
              {
                sessionId: "sp_p2w3s2",
                title: "Relationships & Business Rules",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "1:N, N:1 and N:N Relationships", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Business Rules for Data Validation", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Security Roles & Table Permissions", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p2w3s2.pdf",
                checklistLink: "/checklists?sp_p2w3s2"
              }
            ]
          },
          {
            weekId: 4,
            title: "Model-Driven Apps + Business Processes",
            sessions: [
              {
                sessionId: "sp_p2w4s1",
                title: "Model-Driven Apps Basics",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Creating Model-Driven Apps", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Forms, Views & Charts in MDA", duration: "15m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Navigation & Sitemap", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p2w4s1.pdf",
                checklistLink: "/checklists?sp_p2w4s1"
              },
              {
                sessionId: "sp_p2w4s2",
                title: "Business Process Flows",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Creating Business Process Flows", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Stages, Steps & Conditions", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "End-to-End Demo: Dataverse App", duration: "16m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p2w4s2.pdf",
                checklistLink: "/checklists?sp_p2w4s2"
              }
            ]
          }
        ]
      },
      {
        id: 3,
        title: "Phase 3: SPFx, Extensions & Deployment",
        icon: "https://gem365.ca/wp-content/uploads/2025/07/SPFx-IPI-Version.png",
        description: "React-based SPFx development, PnPjs integration & deployment pipelines.",
        weeks: [
          {
            weekId: 1,
            title: "SPFx Setup & Yeoman Generator",
            sessions: [
              {
                sessionId: "sp_p3w1s1",
                title: "SPFx Project Creation",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Setting up Node, Gulp & Yeoman", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Creating First Web Part", duration: "15m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Local Workbench vs Online Workbench", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p3w1s1.pdf",
                checklistLink: "/checklists?sp_p3w1s1"
              },
              {
                sessionId: "sp_p3w1s2",
                title: "SPFx Configuration & Build Pipeline",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Understanding config.json & package-solution.json", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Gulp Tasks & Bundling", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Debugging SPFx Solutions", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p3w1s2.pdf",
                checklistLink: "/checklists?sp_p3w1s2"
              }
            ]
          },
          {
            weekId: 2,
            title: "WebParts + React UI",
            sessions: [
              {
                sessionId: "sp_p3w2s1",
                title: "Building React Components in SPFx",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Using React Hooks in SPFx", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Fluent UI & Custom CSS", duration: "15m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Passing Props & State Management", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p3w2s1.pdf",
                checklistLink: "/checklists?sp_p3w2s1"
              },
              {
                sessionId: "sp_p3w2s2",
                title: "Property Pane & Dynamic Behavior",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Building Configurable WebParts", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Dynamic Rendering Based on Props", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Localization & Multi-language Support", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p3w2s2.pdf",
                checklistLink: "/checklists?sp_p3w2s2"
              }
            ]
          },
          {
            weekId: 3,
            title: "PnPjs + CRUD + Permissions",
            sessions: [
              {
                sessionId: "sp_p3w3s1",
                title: "PnPjs Basics for SharePoint",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Setting up PnPjs in SPFx", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Reading Data from Lists", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Filtering & Expanding Data", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p3w3s1.pdf",
                checklistLink: "/checklists?sp_p3w3s1"
              },
              {
                sessionId: "sp_p3w3s2",
                title: "CRUD Operations & Permissions",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Create, Update & Delete Items", duration: "15m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Handling User Permissions in Code", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Error Handling & Logging", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p3w3s2.pdf",
                checklistLink: "/checklists?sp_p3w3s2"
              }
            ]
          },
          {
            weekId: 4,
            title: "Packaging + Deployment CI/CD",
            sessions: [
              {
                sessionId: "sp_p3w4s1",
                title: "SPFx Packaging & App Catalog",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Bundle & Package Your Solution", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Deploy to Tenant App Catalog", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Versioning & Upgrades", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p3w4s1.pdf",
                checklistLink: "/checklists?sp_p3w4s1"
              },
              {
                sessionId: "sp_p3w4s2",
                title: "CI/CD Pipelines for SPFx",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Using GitHub Actions/Azure DevOps for SPFx", duration: "16m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Automating Build & Deployment", duration: "15m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Best Practices & Governance Wrap-Up", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sp_p3w4s2.pdf",
                checklistLink: "/checklists?sp_p3w4s2"
              }
            ]
          }
        ]
      }
    ]
  },

  {
    id: "course_pbi_001",
    title: "Power BI & Business Analytics",
    batch: "Power BI Batch",
    class: "Class of Power BI Data Engineering 2025",
    status: "Active",
    duration: "3 months",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcXNKqbsTVCecbfpU3dve_7mSWXPLRPoaJxOn93hmMy9922evuVNd4-vQMs7_XXFWPxY8&usqp=CAU",

    phases: [
      {
        id: 1,
        title: "Phase 1: Power BI Foundation & ETL",
        icon: "https://cdn-icons-png.flaticon.com/512/1828/1828817.png",
        description: "Data modeling, queries, transformations & Power Query.",
        weeks: [
          {
            weekId: 1,
            title: "Intro & Data Connections",
            sessions: [
              {
                sessionId: "pbi_p1w1s1",
                title: "Power BI Desktop Overview",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "What is Power BI?", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Power BI Ecosystem (Desktop, Service, Mobile)", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Import vs DirectQuery vs Live Connection", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p1w1s1.pdf",
                checklistLink: "/checklists?pbi_p1w1s1"
              },
              {
                sessionId: "pbi_p1w1s2",
                title: "Connecting to Data Sources",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Excel, CSV & Folder Data Sources", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "SQL Server, Web & OData Connections", duration: "15m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Data Source Settings & Privacy Levels", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p1w1s2.pdf",
                checklistLink: "/checklists?pbi_p1w1s2"
              }
            ]
          },
          {
            weekId: 2,
            title: "Power Query ETL Transformations",
            sessions: [
              {
                sessionId: "pbi_p1w2s1",
                title: "Power Query Basics",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Applied Steps & M Language Intro", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Filtering & Sorting Data", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Splitting & Merging Columns", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p1w2s1.pdf",
                checklistLink: "/checklists?pbi_p1w2s1"
              },
              {
                sessionId: "pbi_p1w2s2",
                title: "Advanced Transformations",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Pivot & Unpivot, Group By", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Append & Merge Queries", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Handling Errors & Missing Data", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p1w2s2.pdf",
                checklistLink: "/checklists?pbi_p1w2s2"
              }
            ]
          },
          {
            weekId: 3,
            title: "Star Schema & Data Modeling",
            sessions: [
              {
                sessionId: "pbi_p1w3s1",
                title: "Dimensional Modeling",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Facts & Dimensions Explained", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Designing a Star Schema", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Snowflake vs Star", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p1w3s1.pdf",
                checklistLink: "/checklists?pbi_p1w3s1"
              },
              {
                sessionId: "pbi_p1w3s2",
                title: "Modeling in Power BI",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Configuring Relationships & Cardinality", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Active vs Inactive Relationships", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Model View Best Practices", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p1w3s2.pdf",
                checklistLink: "/checklists?pbi_p1w3s2"
              }
            ]
          },
          {
            weekId: 4,
            title: "Relationships & Hierarchies",
            sessions: [
              {
                sessionId: "pbi_p1w4s1",
                title: "Hierarchies & Drill-Down",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Building Date & Geography Hierarchies", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Drill-Down & Drill-Through", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Synced Slicers & Cross-Filtering", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p1w4s1.pdf",
                checklistLink: "/checklists?pbi_p1w4s1"
              },
              {
                sessionId: "pbi_p1w4s2",
                title: "Row Context & Filter Flow in Models",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Understanding Filter Direction", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Using CROSSFILTER & TREATAS", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Model Troubleshooting Tips", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p1w4s2.pdf",
                checklistLink: "/checklists?pbi_p1w4s2"
              }
            ]
          }
        ]
      },
      {
        id: 2,
        title: "Phase 2: DAX, Measures, Time Intelligence",
        icon: "https://cdn-icons-png.flaticon.com/512/1828/1828817.png",
        description: "Advanced DAX, filtering, metrics, KPIs & analytical patterns.",
        weeks: [
          {
            weekId: 1,
            title: "Calculated Columns & Measures",
            sessions: [
              {
                sessionId: "pbi_p2w1s1",
                title: "DAX Fundamentals",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Calculated Columns vs Measures", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Row Context vs Filter Context", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Basic Aggregation Functions", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p2w1s1.pdf",
                checklistLink: "/checklists?pbi_p2w1s1"
              },
              {
                sessionId: "pbi_p2w1s2",
                title: "Building Reusable Measures",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Measure Templates & Patterns", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Formatting & Naming Conventions", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Organizing Measures into Folders", duration: "8m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p2w1s2.pdf",
                checklistLink: "/checklists?pbi_p2w1s2"
              }
            ]
          },
          {
            weekId: 2,
            title: "CALCULATE(), FILTER(), ALL()",
            sessions: [
              {
                sessionId: "pbi_p2w2s1",
                title: "Deep Dive into CALCULATE",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "CALCULATE Syntax & Behavior", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Modifying Filter Context", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Common CALCULATE Pitfalls", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p2w2s1.pdf",
                checklistLink: "/checklists?pbi_p2w2s1"
              },
              {
                sessionId: "pbi_p2w2s2",
                title: "FILTER, ALL & KEEPFILTERS",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Using FILTER Inside CALCULATE", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Clearing Context with ALL()", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "KEEPFILTERS & Advanced Patterns", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p2w2s2.pdf",
                checklistLink: "/checklists?pbi_p2w2s2"
              }
            ]
          },
          {
            weekId: 3,
            title: "Time Intelligence Functions",
            sessions: [
              {
                sessionId: "pbi_p2w3s1",
                title: "Date Tables & Mark as Date Table",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Building a Robust Date Table", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Marking as Date Table & Relationships", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Using USERELATIONSHIP", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p2w3s1.pdf",
                checklistLink: "/checklists?pbi_p2w3s1"
              },
              {
                sessionId: "pbi_p2w3s2",
                title: "YTD, MTD, QTD & Comparison",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "TOTALYTD, TOTALMTD, TOTALQTD", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "SAMEPERIODLASTYEAR & Parallel Periods", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Rolling 12 Months & Moving Averages", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p2w3s2.pdf",
                checklistLink: "/checklists?pbi_p2w3s2"
              }
            ]
          },
          {
            weekId: 4,
            title: "Performance Optimization",
            sessions: [
              {
                sessionId: "pbi_p2w4s1",
                title: "Optimizing Data Models",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Reducing Model Size", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Cardinality & Column Encoding", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Aggregations & Summary Tables", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p2w4s1.pdf",
                checklistLink: "/checklists?pbi_p2w4s1"
              },
              {
                sessionId: "pbi_p2w4s2",
                title: "DAX & Report Performance",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Measuring Performance with Performance Analyzer", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Optimizing Slow Measures", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Best Practices Recap", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p2w4s2.pdf",
                checklistLink: "/checklists?pbi_p2w4s2"
              }
            ]
          }
        ]
      },
      {
        id: 3,
        title: "Phase 3: Visualization, Deployment & Governance",
        icon: "https://cdn-icons-png.flaticon.com/512/1828/1828817.png",
        description: "Enterprise dashboards, RLS, deployment pipelines & governance.",
        weeks: [
          {
            weekId: 1,
            title: "Advanced Visuals & Formatting",
            sessions: [
              {
                sessionId: "pbi_p3w1s1",
                title: "Designing Effective Dashboards",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Choosing the Right Chart Type", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Bookmarks, Buttons & Drillthrough Pages", duration: "15m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Tooltips & Conditional Formatting", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p3w1s1.pdf",
                checklistLink: "/checklists?pbi_p3w1s1"
              },
              {
                sessionId: "pbi_p3w1s2",
                title: "Custom Visuals & Themes",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Importing & Using Custom Visuals", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Building Consistent Themes", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Design for Mobile Layouts", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p3w1s2.pdf",
                checklistLink: "/checklists?pbi_p3w1s2"
              }
            ]
          },
          {
            weekId: 2,
            title: "Row Level Security",
            sessions: [
              {
                sessionId: "pbi_p3w2s1",
                title: "RLS Concepts & Static Roles",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Creating Static RLS Roles", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Testing Roles in Desktop & Service", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Common RLS Mistakes", duration: "8m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p3w2s1.pdf",
                checklistLink: "/checklists?pbi_p3w2s1"
              },
              {
                sessionId: "pbi_p3w2s2",
                title: "Dynamic RLS & Advanced Scenarios",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Dynamic RLS based on UserPrincipalName()", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Organizational Hierarchies with RLS", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Combining RLS with Object Level Security", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p3w2s2.pdf",
                checklistLink: "/checklists?pbi_p3w2s2"
              }
            ]
          },
          {
            weekId: 3,
            title: "Power BI Service, Gateway & Refresh",
            sessions: [
              {
                sessionId: "pbi_p3w3s1",
                title: "Publishing & Managing Reports",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Publishing to Workspaces", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Apps vs Workspaces", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Sharing vs App Distribution", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p3w3s1.pdf",
                checklistLink: "/checklists?pbi_p3w3s1"
              },
              {
                sessionId: "pbi_p3w3s2",
                title: "Gateways & Refresh Schedules",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "On-premises Data Gateway Setup", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Configuring Scheduled Refresh", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Troubleshooting Refresh Failures", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p3w3s2.pdf",
                checklistLink: "/checklists?pbi_p3w3s2"
              }
            ]
          },
          {
            weekId: 4,
            title: "Publishing & Workspace Governance",
            sessions: [
              {
                sessionId: "pbi_p3w4s1",
                title: "Workspace Roles & Governance",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Admin, Member, Contributor & Viewer Roles", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Naming Conventions & Lifecycle", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Deployment Pipelines Overview", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p3w4s1.pdf",
                checklistLink: "/checklists?pbi_p3w4s1"
              },
              {
                sessionId: "pbi_p3w4s2",
                title: "Enterprise Governance & Best Practices",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Tenant Settings & Governance Policies", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Auditing Usage & Adoption", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Final Project & Exam Prep", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/pbi_p3w4s2.pdf",
                checklistLink: "/checklists?pbi_p3w4s2"
              }
            ]
          }
        ]
      }
    ]
  },

  {
    id: "course_aws_001",
    title: "AWS Cloud & DevOps Certification Track",
    batch: "AWS Batch",
    class: "Class of AWS Cloud Engineering 2025",
    status: "Active",
    duration: "3 months",
    logo: "https://www.svgrepo.com/show/376356/aws.svg",

    phases: [
      {
        id: 1,
        title: "Phase 1: AWS Cloud Practitioner",
        icon: "https://cdn-icons-png.flaticon.com/512/5968/5968350.png",
        description: "Core cloud fundamentals, IAM, compute, storage & global infrastructure.",
        weeks: [
          {
            weekId: 1,
            title: "AWS Global Infrastructure & Accounts",
            sessions: [
              {
                sessionId: "aws_p1w1s1",
                title: "AWS Overview & Core Services",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Regions, AZs & Edge Locations", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "IAM Identity Center & Root Account Safety", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "AWS Console & CLI Basics", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p1w1s1.pdf",
                checklistLink: "/checklists?aws_p1w1s1"
              },
              {
                sessionId: "aws_p1w1s2",
                title: "Shared Responsibility & Pricing Basics",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Shared Responsibility Model", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "AWS Pricing Models & TCO", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Cost Explorer & Budgets Overview", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p1w1s2.pdf",
                checklistLink: "/checklists?aws_p1w1s2"
              }
            ]
          },
          {
            weekId: 2,
            title: "IAM, Roles & Policies",
            sessions: [
              {
                sessionId: "aws_p1w2s1",
                title: "User, Group & Role Management",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Creating IAM Users & Groups", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "IAM Roles & Cross-Account Access", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Least Privilege Best Practices", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p1w2s1.pdf",
                checklistLink: "/checklists?aws_p1w2s1"
              },
              {
                sessionId: "aws_p1w2s2",
                title: "Policies & Security Tools",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Inline vs Managed Policies", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "IAM Access Analyzer", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "AWS Organizations & SCPs Overview", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p1w2s2.pdf",
                checklistLink: "/checklists?aws_p1w2s2"
              }
            ]
          },
          {
            weekId: 3,
            title: "EC2, AMI, EBS, Snapshots",
            sessions: [
              {
                sessionId: "aws_p1w3s1",
                title: "EC2 Basics",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Launching & Connecting to EC2", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Instance Types & Families", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Security Groups & Key Pairs", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p1w3s1.pdf",
                checklistLink: "/checklists?aws_p1w3s1"
              },
              {
                sessionId: "aws_p1w3s2",
                title: "Storage for EC2",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "EBS Volumes & Types", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Snapshots & AMI Creation", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "EC2 Backup Strategies", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p1w3s2.pdf",
                checklistLink: "/checklists?aws_p1w3s2"
              }
            ]
          },
          {
            weekId: 4,
            title: "S3, Glacier, Bucket Policies",
            sessions: [
              {
                sessionId: "aws_p1w4s1",
                title: "S3 Fundamentals",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Buckets, Objects & Storage Classes", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Versioning & Lifecycle Policies", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "S3 Glacier for Archival", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p1w4s1.pdf",
                checklistLink: "/checklists?aws_p1w4s1"
              },
              {
                sessionId: "aws_p1w4s2",
                title: "S3 Security & Access",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Bucket Policies & ACLs", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "S3 Public Access Block & Encryption", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Access Logs & Monitoring", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p1w4s2.pdf",
                checklistLink: "/checklists?aws_p1w4s2"
              }
            ]
          }
        ]
      },
      {
        id: 2,
        title: "Phase 2: Networking, Automation & Serverless",
        icon: "https://cdn-icons-png.flaticon.com/512/5968/5968350.png",
        description: "VPC, subnets, load balancers, Lambda, DynamoDB & API Gateway.",
        weeks: [
          {
            weekId: 1,
            title: "VPC, Subnets, NAT, Route Tables",
            sessions: [
              {
                sessionId: "aws_p2w1s1",
                title: "VPC & Subnet Design",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Creating a Custom VPC", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Public vs Private Subnets", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Internet Gateway & NAT Gateway", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p2w1s1.pdf",
                checklistLink: "/checklists?aws_p2w1s1"
              },
              {
                sessionId: "aws_p2w1s2",
                title: "Routing & Network Security",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Route Tables & NACLs", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Security Groups vs NACLs", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "VPC Peering & Transit Gateway Overview", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p2w1s2.pdf",
                checklistLink: "/checklists?aws_p2w1s2"
              }
            ]
          },
          {
            weekId: 2,
            title: "Load Balancers & Auto Scaling",
            sessions: [
              {
                sessionId: "aws_p2w2s1",
                title: "ELB Fundamentals",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Application vs Network vs Gateway LB", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Target Groups & Health Checks", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Path Based Routing", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p2w2s1.pdf",
                checklistLink: "/checklists?aws_p2w2s1"
              },
              {
                sessionId: "aws_p2w2s2",
                title: "Auto Scaling Groups",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Launch Templates & ASG Configuration", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Scaling Policies & Metrics", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "High Availability Design", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p2w2s2.pdf",
                checklistLink: "/checklists?aws_p2w2s2"
              }
            ]
          },
          {
            weekId: 3,
            title: "Lambda & Serverless Architecture",
            sessions: [
              {
                sessionId: "aws_p2w3s1",
                title: "Getting Started with Lambda",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Creating & Invoking Lambda Functions", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Execution Role & Environment Variables", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Cold Starts & Performance Tips", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p2w3s1.pdf",
                checklistLink: "/checklists?aws_p2w3s1"
              },
              {
                sessionId: "aws_p2w3s2",
                title: "Event Sources & Integrations",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Triggering Lambda from S3, SNS & SQS", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Building Event-Driven Architectures", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Monitoring with CloudWatch Logs & Metrics", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p2w3s2.pdf",
                checklistLink: "/checklists?aws_p2w3s2"
              }
            ]
          },
          {
            weekId: 4,
            title: "DynamoDB & API Gateway",
            sessions: [
              {
                sessionId: "aws_p2w4s1",
                title: "NoSQL with DynamoDB",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Tables, Partitions & Sort Keys", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Indexes & Query Patterns", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Capacity Modes & On-Demand", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p2w4s1.pdf",
                checklistLink: "/checklists?aws_p2w4s1"
              },
              {
                sessionId: "aws_p2w4s2",
                title: "Building APIs with API Gateway",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "REST APIs & HTTP APIs", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Integrating Lambda with API Gateway", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Custom Domains & Throttling", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p2w4s2.pdf",
                checklistLink: "/checklists?aws_p2w4s2"
              }
            ]
          }
        ]
      },
      {
        id: 3,
        title: "Phase 3: DevOps on AWS",
        icon: "https://cdn-icons-png.flaticon.com/512/5968/5968350.png",
        description: "CI/CD pipelines, containers, monitoring, logging & exam preparation.",
        weeks: [
          {
            weekId: 1,
            title: "CodePipeline, CodeDeploy, CodeBuild",
            sessions: [
              {
                sessionId: "aws_p3w1s1",
                title: "AWS Developer Tools Overview",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "CodeCommit, CodeBuild & CodeDeploy Basics", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Creating a Simple Pipeline", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Artifacts & Integration with GitHub", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p3w1s1.pdf",
                checklistLink: "/checklists?aws_p3w1s1"
              },
              {
                sessionId: "aws_p3w1s2",
                title: "Canary & Blue/Green Deployments",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Deployment Strategies in CodeDeploy", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Rollback & Health Checks", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "End-to-End CI/CD Demo", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p3w1s2.pdf",
                checklistLink: "/checklists?aws_p3w1s2"
              }
            ]
          },
          {
            weekId: 2,
            title: "Docker, ECR, ECS & Fargate",
            sessions: [
              {
                sessionId: "aws_p3w2s1",
                title: "Container Fundamentals",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Docker Images & Containers", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Pushing Images to ECR", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Security & Scan Findings", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p3w2s1.pdf",
                checklistLink: "/checklists?aws_p3w2s1"
              },
              {
                sessionId: "aws_p3w2s2",
                title: "Running Containers on ECS & Fargate",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "ECS Cluster & Task Definitions", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Fargate vs EC2 Launch Types", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Service Auto Scaling & Load Balancing", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p3w2s2.pdf",
                checklistLink: "/checklists?aws_p3w2s2"
              }
            ]
          },
          {
            weekId: 3,
            title: "CloudWatch, X-Ray & Logs",
            sessions: [
              {
                sessionId: "aws_p3w3s1",
                title: "Monitoring & Metrics",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "CloudWatch Metrics & Dashboards", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Alarms & Notifications with SNS", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "CloudTrail & CloudWatch Logs Basics", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p3w3s1.pdf",
                checklistLink: "/checklists?aws_p3w3s1"
              },
              {
                sessionId: "aws_p3w3s2",
                title: "Distributed Tracing with X-Ray",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Enabling X-Ray for Lambda & EC2", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Service Maps & Traces", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Debugging Latency & Errors", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p3w3s2.pdf",
                checklistLink: "/checklists?aws_p3w3s2"
              }
            ]
          },
          {
            weekId: 4,
            title: "Exam Final Review + Labs",
            sessions: [
              {
                sessionId: "aws_p3w4s1",
                title: "Exam Domains & Strategies",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Review of Key AWS Services", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Practice Questions & Explanations", duration: "15m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Time Management & Exam Tips", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p3w4s1.pdf",
                checklistLink: "/checklists?aws_p3w4s1"
              },
              {
                sessionId: "aws_p3w4s2",
                title: "Hands-On Lab Recap",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "End-to-End Serverless App Lab", duration: "16m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Infrastructure as Code Intro (CloudFormation)", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Final Q&A & Next Steps", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/aws_p3w4s2.pdf",
                checklistLink: "/checklists?aws_p3w4s2"
              }
            ]
          }
        ]
      }
    ]
  },

  {
    id: "course_sf_001",
    title: "Salesforce CRM & Administrator",
    batch: "Salesforce Batch",
    class: "Class of Salesforce Admin 2025",
    status: "Active",
    duration: "3 months",
    logo: "https://www.salesforce.com/content/dam/web/en_us/www/images/home/logo-salesforce.svg",

    phases: [
      {
        id: 1,
        title: "Phase 1: Salesforce CRM Foundation",
        icon: "https://cdn-icons-png.flaticon.com/512/906/906349.png",
        description: "Org setup, objects, fields, Lightning experience & core CRM concepts.",
        weeks: [
          {
            weekId: 1,
            title: "SF Introduction & Cloud Concepts",
            sessions: [
              {
                sessionId: "sf_p1w1s1",
                title: "Salesforce Platform Overview",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "What is Salesforce & Multi-Tenancy", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Salesforce Clouds (Sales, Service, Experience)", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Org Setup & Company Settings", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p1w1s1.pdf",
                checklistLink: "/checklists?sf_p1w1s1"
              },
              {
                sessionId: "sf_p1w1s2",
                title: "User Interface & Navigation",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Lightning Experience Navigation", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "App Launcher, Tabs & Records", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Personal Settings & List Views", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p1w1s2.pdf",
                checklistLink: "/checklists?sf_p1w1s2"
              }
            ]
          },
          {
            weekId: 2,
            title: "Standard Objects & Custom Objects",
            sessions: [
              {
                sessionId: "sf_p1w2s1",
                title: "Accounts, Contacts, Opportunities",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Account & Contact Relationships", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Opportunity Stages & Pipelines", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Activities & Tasks Overview", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p1w2s1.pdf",
                checklistLink: "/checklists?sf_p1w2s1"
              },
              {
                sessionId: "sf_p1w2s2",
                title: "Custom Objects & Tabs",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Creating Custom Objects", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Custom Tabs & App Builder", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Record Types Introduction", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p1w2s2.pdf",
                checklistLink: "/checklists?sf_p1w2s2"
              }
            ]
          },
          {
            weekId: 3,
            title: "Fields, Page Layouts & Validation",
            sessions: [
              {
                sessionId: "sf_p1w3s1",
                title: "Field Types & Behavior",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Standard vs Custom Fields", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Picklist, Lookup & Formula Fields", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Field-Level Security", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p1w3s1.pdf",
                checklistLink: "/checklists?sf_p1w3s1"
              },
              {
                sessionId: "sf_p1w3s2",
                title: "Page Layouts & Validation Rules",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Configuring Page Layouts", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Validation Rule Syntax & Examples", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Record Types with Layouts", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p1w3s2.pdf",
                checklistLink: "/checklists?sf_p1w3s2"
              }
            ]
          },
          {
            weekId: 4,
            title: "Relationships: Lookup, Master-Detail",
            sessions: [
              {
                sessionId: "sf_p1w4s1",
                title: "Relationship Types",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Lookup vs Master-Detail", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Many-to-Many Relationships", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Impact on Security & Deletion", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p1w4s1.pdf",
                checklistLink: "/checklists?sf_p1w4s1"
              },
              {
                sessionId: "sf_p1w4s2",
                title: "Roll-Up Summary & Schema Builder",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Configuring Roll-Up Summary Fields", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Using Schema Builder to Visualize", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Hands-On Relationship Design Exercise", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p1w4s2.pdf",
                checklistLink: "/checklists?sf_p1w4s2"
              }
            ]
          }
        ]
      },
      {
        id: 2,
        title: "Phase 2: Automation & Process Management",
        icon: "https://cdn-icons-png.flaticon.com/512/906/906349.png",
        description: "Workflow rules, Process Builder, Flows, approvals & automation best practices.",
        weeks: [
          {
            weekId: 1,
            title: "Business Rules & Workflow",
            sessions: [
              {
                sessionId: "sf_p2w1s1",
                title: "Workflow Rules Basics",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Creating Workflow Rules & Criteria", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Field Updates, Email Alerts & Tasks", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Time-Based Workflow", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p2w1s1.pdf",
                checklistLink: "/checklists?sf_p2w1s1"
              },
              {
                sessionId: "sf_p2w1s2",
                title: "Transition to Flows & Best Practices",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Why Salesforce is Moving to Flows", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "When to Use Which Automation Tool", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Deactivating & Migrating Old Workflows", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p2w1s2.pdf",
                checklistLink: "/checklists?sf_p2w1s2"
              }
            ]
          },
          {
            weekId: 2,
            title: "Process Builder + Flow Basics",
            sessions: [
              {
                sessionId: "sf_p2w2s1",
                title: "Process Builder",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Creating a Process on Opportunity", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Immediate vs Scheduled Actions", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Best Practices & Limits", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p2w2s1.pdf",
                checklistLink: "/checklists?sf_p2w2s1"
              },
              {
                sessionId: "sf_p2w2s2",
                title: "Introduction to Flows",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Flow Types (Screen, Record-Triggered, etc.)", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Creating Your First Record-Triggered Flow", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Debugging & Testing Flows", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p2w2s2.pdf",
                checklistLink: "/checklists?sf_p2w2s2"
              }
            ]
          },
          {
            weekId: 3,
            title: "Approval Processes & Actions",
            sessions: [
              {
                sessionId: "sf_p2w3s1",
                title: "Approval Processes",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Designing an Approval Process", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Approval Steps & Email Templates", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Rejection & Reassignment", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p2w3s1.pdf",
                checklistLink: "/checklists?sf_p2w3s1"
              },
              {
                sessionId: "sf_p2w3s2",
                title: "Combining Approvals with Flows",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Triggering Approvals from Flow", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Updating Records After Approval", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Real-World Approval Use Cases", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p2w3s2.pdf",
                checklistLink: "/checklists?sf_p2w3s2"
              }
            ]
          },
          {
            weekId: 4,
            title: "Email Templates & Notifications",
            sessions: [
              {
                sessionId: "sf_p2w4s1",
                title: "Email Templates & Alerts",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Classic vs Lightning Templates", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Merge Fields & Branding", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Testing Email Deliverability", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p2w4s1.pdf",
                checklistLink: "/checklists?sf_p2w4s1"
              },
              {
                sessionId: "sf_p2w4s2",
                title: "Notifications & Chatter Integration",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "In-App & Push Notifications", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Chatter Posts from Automations", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Communication Best Practices", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p2w4s2.pdf",
                checklistLink: "/checklists?sf_p2w4s2"
              }
            ]
          }
        ]
      },
      {
        id: 3,
        title: "Phase 3: Security, Deployment & Reporting",
        icon: "https://cdn-icons-png.flaticon.com/512/906/906349.png",
        description: "Profiles, permission sets, data management, reports, dashboards & deployment.",
        weeks: [
          {
            weekId: 1,
            title: "Profiles & Permission Sets",
            sessions: [
              {
                sessionId: "sf_p3w1s1",
                title: "Security Model Overview",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Org-Wide Defaults (OWD)", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Profiles vs Permission Sets", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Role Hierarchies & Sharing Rules", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p3w1s1.pdf",
                checklistLink: "/checklists?sf_p3w1s1"
              },
              {
                sessionId: "sf_p3w1s2",
                title: "Field-Level Security & Object Access",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Controlling Access to Objects & Fields", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Permission Set Groups & Muting", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Security Review Checklist", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p3w1s2.pdf",
                checklistLink: "/checklists?sf_p3w1s2"
              }
            ]
          },
          {
            weekId: 2,
            title: "Reports & Dashboards",
            sessions: [
              {
                sessionId: "sf_p3w2s1",
                title: "Building Reports",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Report Types & Formats", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Filters, Grouping & Summaries", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Joined & Summary Reports", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p3w2s1.pdf",
                checklistLink: "/checklists?sf_p3w2s1"
              },
              {
                sessionId: "sf_p3w2s2",
                title: "Dashboards & KPIs",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Creating & Customizing Dashboards", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Dashboard Components & Filters", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Scheduling & Sharing Dashboards", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p3w2s2.pdf",
                checklistLink: "/checklists?sf_p3w2s2"
              }
            ]
          },
          {
            weekId: 3,
            title: "SOQL, Data Import & Export",
            sessions: [
              {
                sessionId: "sf_p3w3s1",
                title: "Data Management",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Data Loader & Data Import Wizard", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Exporting & Backing up Data", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Mass Update & Delete Considerations", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p3w3s1.pdf",
                checklistLink: "/checklists?sf_p3w3s1"
              },
              {
                sessionId: "sf_p3w3s2",
                title: "SOQL Basics",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Writing Basic SOQL Queries", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Filtering & Ordering Results", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Relational Queries & Limits", duration: "9m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p3w3s2.pdf",
                checklistLink: "/checklists?sf_p3w3s2"
              }
            ]
          },
          {
            weekId: 4,
            title: "Deployment & Certification Prep",
            sessions: [
              {
                sessionId: "sf_p3w4s1",
                title: "Change Sets & Sandboxes",
                liveRecording: null,
                videos: [
                  { id: "1.1", title: "Sandbox Types & Uses", duration: "11m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.2", title: "Creating & Deploying Change Sets", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "1.3", title: "Release Management Best Practices", duration: "10m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p3w4s1.pdf",
                checklistLink: "/checklists?sf_p3w4s1"
              },
              {
                sessionId: "sf_p3w4s2",
                title: "Admin Exam Prep & Final Review",
                liveRecording: null,
                videos: [
                  { id: "2.1", title: "Review of Key Admin Topics", duration: "13m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.2", title: "Practice Questions Walkthrough", duration: "14m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" },
                  { id: "2.3", title: "Study Plan & Next Certifications", duration: "12m", url: "https://youtube.com/watch?v=PLACEHOLDER", type: "PRE_RECORDED" }
                ],
                notesLink: "/notes/sf_p3w4s2.pdf",
                checklistLink: "/checklists?sf_p3w4s2"
              }
            ]
          }
        ]
      }
    ]
  }
];
