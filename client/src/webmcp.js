/**
 * WebMCP (Web Model Context Protocol) Integration
 * Registers client-side tools and schemas for AI agents (Chrome Agentic Browsing, Lighthouse 13.3+).
 */

const portfolioOverview = {
  name: "Aniket Mahajan",
  title: "Full Stack NLP Developer & AI Researcher",
  location: "Mumbai, India",
  email: "aniketvm1104@gmail.com",
  phone: "+91 7738185520",
  profiles: {
    github: "https://github.com/Aniike-t",
    linkedin: "https://www.linkedin.com/in/aniket-mahajan-275305243/"
  },
  education: [
    { degree: "B.E. in Information Technology", institution: "Vidyalankar Institute of Technology", gpa: "9.48/10.0" },
    { degree: "Minor in AI & Machine Learning", institution: "Vidyalankar Institute of Technology", gpa: "9.00/10.0" }
  ],
  skills: {
    mobileAndWeb: ["React", "React Native Expo", "Flutter", "HTML", "CSS", "JavaScript"],
    aiAndML: ["NLP", "PyTorch", "Large Language Models", "Google Genkit", "Google ADK"],
    systems: ["Python", "C", "Flask", "Django", "Docker", "REST APIs", "WebSockets", "System Design"],
    cloudAndData: ["PostgreSQL", "MongoDB", "Amazon RDS", "DynamoDB", "Firebase", "Redis", "AWS", "Cloudflare"]
  },
  experience: [
    {
      company: "Larsen & Toubro",
      role: "Software Developer",
      period: "Nov 2025 - Present",
      unit: "PES - Research and Development",
      highlights: "Cross-platform map communication application, intranet map server, low-latency REST/WebSockets, H3/S2 geospatial indexing."
    },
    {
      company: "Bhabha Atomic Research Centre (BARC)",
      role: "Project Trainee",
      period: "June 2024 - July 2024",
      highlights: "Engineered web-based Survey Management System with PHP, MySQL, and Bootstrap."
    }
  ]
};

const featuredProjects = [
  {
    name: "gREP",
    url: "https://grepnow.in/",
    description: "Vocabulary mastery ecosystem featuring proprietary Spaced Repetition Algorithms and an Android interface.",
    technologies: ["React Native", "Android", "DynamoDB", "Spaced Repetition"]
  },
  {
    name: "Gramuse",
    url: "/websites/gramuse",
    description: "Organic grocery e-commerce showcase featuring live search, filtering, and checkout pipeline.",
    technologies: ["React", "State Management", "E-Commerce Pipeline"]
  },
  {
    name: "Aurelune",
    url: "/websites/aurelune",
    description: "Luxury editorial fashion showcase with lookbook transitions and minimalist aesthetic.",
    technologies: ["React", "Modern UI/UX", "Editorial Layouts"]
  }
];

export const webmcpTools = [
  {
    name: "send_contact_message",
    description: "Send a contact message, inquiry, or project collaboration proposal directly to Aniket Mahajan.",
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: "Full name of the sender"
        },
        email: {
          type: "string",
          description: "Email address of the sender for follow-up"
        },
        mobile: {
          type: "string",
          description: "Optional phone or WhatsApp contact number"
        },
        message: {
          type: "string",
          description: "Message body, project details, or role opportunity"
        }
      },
      required: ["name", "email", "message"]
    },
    annotations: {
      readOnlyHint: false,
      consequentialHint: true
    },
    execute: async (params = {}) => {
      const { name, email, mobile, message } = params;
      if (!name?.trim() || !email?.trim() || !message?.trim()) {
        return JSON.stringify({ ok: false, error: 'Missing required fields: name, email, and message are required.' });
      }

      try {
        const apiUrl = import.meta.env.VITE_API_URL || '';
        const response = await fetch(`${apiUrl}/user_contactus`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: name.trim(), email: email.trim(), mobile: mobile?.trim() || '', message: message.trim() })
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
          return JSON.stringify({ ok: false, status: response.status, error: data.error || 'Failed to send message.' });
        }
        return JSON.stringify({ ok: true, ...data });
      } catch (err) {
        return JSON.stringify({ ok: false, error: err?.message || 'Network error while sending message.' });
      }
    }
  },
  {
    name: "get_portfolio_overview",
    description: "Retrieve Aniket Mahajan's complete engineering profile, technical stack, academics, and experience.",
    inputSchema: {
      type: "object",
      properties: {}
    },
    annotations: {
      readOnlyHint: true,
      consequentialHint: false
    },
    execute: async () => JSON.stringify(portfolioOverview)
  },
  {
    name: "get_featured_projects",
    description: "Retrieve Aniket Mahajan's featured Web, Mobile, and AI Software projects.",
    inputSchema: {
      type: "object",
      properties: {}
    },
    annotations: {
      readOnlyHint: true,
      consequentialHint: false
    },
    execute: async () => JSON.stringify(featuredProjects)
  }
];

function createModelContext(toolMap) {
  return {
    tools: toolMap,
    registerTool(tool) {
      if (tool?.name) this.tools.set(tool.name, tool);
      return true;
    },
    getRegisteredTools() {
      return Array.from(this.tools.values());
    }
  };
}

function registerToolsOnTarget(target, tools, label) {
  if (typeof target?.registerTool !== 'function') return;
  for (const tool of tools) {
    try {
      target.registerTool(tool);
    } catch (err) {
      console.debug(`${label}.registerTool:`, err);
    }
  }
}

export function initWebMCP() {
  if (typeof window === 'undefined' || window.__webmcpInitialized) return;
  window.__webmcpInitialized = true;

  const toolMap = new Map(webmcpTools.map((tool) => [tool.name, tool]));
  const context = createModelContext(toolMap);

  window.webmcp = {
    tools: webmcpTools,
    getTools: () => Array.from(toolMap.values()),
    registerTool: (tool) => context.registerTool(tool)
  };
  window.__webmcp_tools = webmcpTools;

  if (!document.modelContext) {
    document.modelContext = context;
  } else {
    registerToolsOnTarget(document.modelContext, webmcpTools, 'document.modelContext');
  }

  if (!navigator.modelContext) {
    try {
      Object.defineProperty(navigator, 'modelContext', {
        value: context,
        configurable: true,
        writable: true
      });
    } catch {
      // Ignored if navigator is frozen
    }
  } else {
    registerToolsOnTarget(navigator.modelContext, webmcpTools, 'navigator.modelContext');
  }
}

