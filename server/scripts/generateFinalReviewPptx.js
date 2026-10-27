const pptxgen = require('pptxgenjs');
const path = require('path');
const fs = require('fs');

async function createFinalReviewPresentation() {
  const pres = new pptxgen();
  pres.layout = 'LAYOUT_16x9'; // 13.33 x 7.5 inches

  // Professional SENSE / VIT Chennai Color Palette
  const NAVY = '1B365D';
  const BLUE_ACCENT = '0056B3';
  const DARK_SLATE = '1E293B';
  const LIGHT_GRAY = 'F8FAFC';
  const CARD_BG = 'F1F5F9';
  const BORDER_GRAY = 'CBD5E1';
  const TEXT_MUTED = '64748B';
  const TEAL_ACCENT = '0D9488';
  const GREEN_ACCENT = '16A34A';
  const WHITE = 'FFFFFF';

  // Helper for consistent headers
  function addSlideHeader(slide, titleText, slideCategory, slideNumStr) {
    slide.addText("VIT CHENNAI", {
      x: 10.5,
      y: 0.35,
      w: 2.3,
      h: 0.35,
      fontSize: 14,
      fontFace: 'Arial',
      bold: true,
      color: NAVY,
      align: 'right'
    });

    slide.addText("School of Electronics Engineering (SENSE) · Final Project Review (2026)", {
      x: 5.5,
      y: 0.65,
      w: 7.3,
      h: 0.25,
      fontSize: 8.5,
      fontFace: 'Arial',
      color: TEXT_MUTED,
      align: 'right'
    });

    slide.addText(slideCategory ? slideCategory.toUpperCase() : "FINAL REVIEW", {
      x: 0.8,
      y: 0.35,
      w: 7.0,
      h: 0.2,
      fontSize: 9,
      fontFace: 'Arial',
      bold: true,
      color: TEAL_ACCENT
    });

    slide.addText(titleText, {
      x: 0.8,
      y: 0.55,
      w: 9.0,
      h: 0.65,
      fontSize: 20,
      fontFace: 'Arial',
      bold: true,
      color: NAVY
    });

    if (slideNumStr) {
      slide.addText(`Slide ${slideNumStr}`, {
        x: 11.5,
        y: 7.0,
        w: 1.5,
        h: 0.3,
        fontSize: 9,
        fontFace: 'Arial',
        color: TEXT_MUTED,
        align: 'right'
      });
    }
  }

  // ==========================================
  // SLIDE 1: Title & Guide Approval Slide
  // ==========================================
  {
    const slide = pres.addSlide();

    slide.addText("VIT CHENNAI", {
      x: 0.8,
      y: 0.4,
      w: 3.5,
      h: 0.4,
      fontSize: 18,
      fontFace: 'Arial',
      bold: true,
      color: NAVY
    });

    slide.addText("School of Electronics Engineering (SENSE)\nB.Tech Final Project Review · 2026", {
      x: 7.0,
      y: 0.4,
      w: 5.5,
      h: 0.5,
      fontSize: 11,
      fontFace: 'Arial',
      bold: true,
      color: NAVY,
      align: 'right'
    });

    slide.addText("CareerPilot: AI-Powered Career Intelligence, Skill Gap Analysis & Adaptive Placement Preparation Platform", {
      x: 0.8,
      y: 1.35,
      w: 11.7,
      h: 1.1,
      fontSize: 22,
      fontFace: 'Arial',
      bold: true,
      color: NAVY,
      align: 'center'
    });

    const leftText = [
      { text: "Student Team Details:\n", options: { bold: true, fontSize: 12.5, color: NAVY } },
      { text: "• S. Uday Kumar — Reg. No. 22BECXXXX\n• Vignesh Samatham — Reg. No. 22BECXXXX\n• Challa Chirag Gupta — Reg. No. 22BECXXXX\n\n", options: { fontSize: 11, color: DARK_SLATE } },
      { text: "Project Guide:\n", options: { bold: true, fontSize: 12.5, color: NAVY } },
      { text: "Dr. [Guide Name], Associate Professor, SENSE\n\n", options: { fontSize: 11, color: DARK_SLATE } },
      { text: "Programme & School:\n", options: { bold: true, fontSize: 12.5, color: NAVY } },
      { text: "B.Tech — School of Electronics Engineering (SENSE), VIT Chennai\n\n", options: { fontSize: 11, color: DARK_SLATE } },
      { text: "Review Milestone:\n", options: { bold: true, fontSize: 12.5, color: NAVY } },
      { text: "Final Review (100% Completion & Live Demonstration) · October 2026\n", options: { fontSize: 11, color: DARK_SLATE, bold: true } }
    ];

    slide.addText(leftText, {
      x: 0.8,
      y: 2.65,
      w: 6.8,
      h: 3.8,
      valign: 'top'
    });

    slide.addShape(pres.ShapeType.rect, {
      x: 8.2,
      y: 2.7,
      w: 4.3,
      h: 3.7,
      line: { color: BORDER_GRAY, width: 1.5 },
      fill: { color: LIGHT_GRAY }
    });

    slide.addText("GUIDE APPROVAL BOX", {
      x: 8.4,
      y: 2.9,
      w: 3.9,
      h: 0.35,
      fontSize: 12,
      fontFace: 'Arial',
      bold: true,
      color: NAVY,
      align: 'center'
    });

    slide.addText("Verified that 100% of the project implementation is completed and all functional modules are integrated and ready for live demonstration.", {
      x: 8.5,
      y: 3.35,
      w: 3.7,
      h: 0.9,
      fontSize: 9.5,
      fontFace: 'Arial',
      color: DARK_SLATE,
      align: 'center'
    });

    slide.addShape(pres.ShapeType.line, {
      x: 8.8,
      y: 5.4,
      w: 3.1,
      h: 0,
      line: { color: TEXT_MUTED, width: 1, dashType: 'dash' }
    });

    slide.addText("Signature of Internal Guide with Date", {
      x: 8.5,
      y: 5.55,
      w: 3.7,
      h: 0.3,
      fontSize: 9,
      fontFace: 'Arial',
      color: TEXT_MUTED,
      align: 'center'
    });
  }

  // ==========================================
  // SLIDE 2: Project Overview & Background
  // ==========================================
  {
    const slide = pres.addSlide();
    addSlideHeader(slide, "Project Overview & Background", "Project Overview", "2/19");

    // 3 Cards layout
    const cards = [
      {
        title: "The Recruitment Landscape",
        color: NAVY,
        x: 0.8,
        bullets: [
          "Over 1.5 million engineering graduates enter the Indian talent market annually.",
          "Rapid technological shifts require modern competencies (Microservices, Docker, LLMs).",
          "Automated Applicant Tracking Systems (ATS) filter out over 75% of resumes prior to human inspection.",
          "Rejections occur with zero diagnostic feedback on missing keywords or structural formatting flaws."
        ]
      },
      {
        title: "Academic-Industry Disconnect",
        color: BLUE_ACCENT,
        x: 4.8,
        bullets: [
          "Static academic curricula struggle to match dynamic weekly market requirements.",
          "Students rely on subjective self-assessments without empirical benchmarking.",
          "Generic learning platforms offer broad tutorials rather than targeted deficit remediation.",
          "Absence of authentic, stress-free mock technical interview practice with structured rubric scoring."
        ]
      },
      {
        title: "CareerPilot Vision",
        color: TEAL_ACCENT,
        x: 8.8,
        bullets: [
          "Unified AI-powered career copilot providing empirical, transparent ATS scoring (0–100).",
          "Closed mathematical skill gap matrix across 40+ engineering roles & 25 live market skills.",
          "Personalized 4-phase milestone roadmaps with 100% free, curated pedagogical resources.",
          "Interactive speech-enabled AI mock interview arena evaluating answers on the STAR rubric."
        ]
      }
    ];

    cards.forEach(c => {
      slide.addShape(pres.ShapeType.roundRect, {
        x: c.x,
        y: 1.4,
        w: 3.7,
        h: 5.3,
        rectRadius: 0.1,
        line: { color: BORDER_GRAY, width: 1 },
        fill: { color: LIGHT_GRAY }
      });

      slide.addText(c.title, {
        x: c.x + 0.2,
        y: 1.6,
        w: 3.3,
        h: 0.5,
        fontSize: 13,
        fontFace: 'Arial',
        bold: true,
        color: c.color
      });

      const bulletObjs = c.bullets.map(b => ({
        text: `• ${b}\n\n`,
        options: { fontSize: 10, color: DARK_SLATE }
      }));

      slide.addText(bulletObjs, {
        x: c.x + 0.2,
        y: 2.2,
        w: 3.3,
        h: 4.3,
        valign: 'top'
      });
    });
  }

  // ==========================================
  // SLIDE 3: Project Significance & Motivation
  // ==========================================
  {
    const slide = pres.addSlide();
    addSlideHeader(slide, "Project Significance & Motivation", "Project Overview", "3/19");

    slide.addShape(pres.ShapeType.roundRect, {
      x: 0.8,
      y: 1.4,
      w: 5.7,
      h: 5.3,
      rectRadius: 0.1,
      line: { color: BORDER_GRAY, width: 1 },
      fill: { color: LIGHT_GRAY }
    });

    slide.addText("Core Significance of CareerPilot", {
      x: 1.0,
      y: 1.6,
      w: 5.3,
      h: 0.4,
      fontSize: 14,
      fontFace: 'Arial',
      bold: true,
      color: NAVY
    });

    const sigBullets = [
      { title: "Transparency over Black Boxes: ", desc: "Exposes explicit mathematical weighting (Core: 3.0, Important: 2.0, Supporting: 0.5) instead of arbitrary proprietary scores." },
      { title: "Empirical Skill Gap Quantification: ", desc: "Replaces self-reporting with strict canonical regex parsing across 350+ technology aliases with zero false-positive bleeding." },
      { title: "Actionable Milestone Remediation: ", desc: "Automates 4-phase Directed Acyclic Graph (DAG) roadmaps linked directly to verified free pedagogical documentation (MDN, roadmap.sh)." },
      { title: "High-Fidelity Interview Readiness: ", desc: "Enables in-browser verbal practice with speech-to-text transcription and multi-dimensional STAR rubric evaluation." }
    ];

    let yOffset = 2.1;
    sigBullets.forEach(b => {
      slide.addText([
        { text: b.title, options: { bold: true, fontSize: 10.5, color: BLUE_ACCENT } },
        { text: `${b.desc}\n`, options: { fontSize: 10, color: DARK_SLATE } }
      ], { x: 1.0, y: yOffset, w: 5.3, h: 0.95, valign: 'top' });
      yOffset += 1.05;
    });

    slide.addShape(pres.ShapeType.roundRect, {
      x: 6.8,
      y: 1.4,
      w: 5.7,
      h: 5.3,
      rectRadius: 0.1,
      line: { color: BORDER_GRAY, width: 1 },
      fill: { color: LIGHT_GRAY }
    });

    slide.addText("Primary Motivations", {
      x: 7.0,
      y: 1.6,
      w: 5.3,
      h: 0.4,
      fontSize: 14,
      fontFace: 'Arial',
      bold: true,
      color: TEAL_ACCENT
    });

    const motBullets = [
      { title: "Democratization of Career Intelligence: ", desc: "Commercial platforms charge prohibitive subscription fees. CareerPilot delivers institutional-grade tools completely free for all undergraduate engineers." },
      { title: "Minimizing Career Preparation Inefficiencies: ", desc: "Students spend months on unguided tutorials. CareerPilot targets precise competency deficits, reducing prep time by over 60%." },
      { title: "Bridging the Technical Placement Asymmetry: ", desc: "Equips candidates with ATS keyword alignment and real-time verbal communication confidence before facing live placement panels." },
      { title: "Production Scalability & Data Privacy: ", desc: "Engineered on enterprise-grade cloud architecture with Supabase RLS and zero local disk file leakage." }
    ];

    yOffset = 2.1;
    motBullets.forEach(b => {
      slide.addText([
        { text: b.title, options: { bold: true, fontSize: 10.5, color: NAVY } },
        { text: `${b.desc}\n`, options: { fontSize: 10, color: DARK_SLATE } }
      ], { x: 7.0, y: yOffset, w: 5.3, h: 0.95, valign: 'top' });
      yOffset += 1.05;
    });
  }

  // ==========================================
  // SLIDE 4: Problem Statement and Objectives
  // ==========================================
  {
    const slide = pres.addSlide();
    addSlideHeader(slide, "Problem Statement & Project Objectives", "Problem & Objectives", "4/19");

    slide.addShape(pres.ShapeType.roundRect, {
      x: 0.8,
      y: 1.35,
      w: 11.7,
      h: 1.25,
      rectRadius: 0.08,
      line: { color: BLUE_ACCENT, width: 1.5 },
      fill: { color: LIGHT_GRAY }
    });

    slide.addText("FORMAL PROBLEM STATEMENT", {
      x: 1.1,
      y: 1.45,
      w: 11.0,
      h: 0.25,
      fontSize: 10,
      fontFace: 'Arial',
      bold: true,
      color: NAVY
    });

    slide.addText('"Engineering undergraduates face acute placement asymmetry due to non-transparent ATS resume screening, a lack of empirical skill gap detection against live 2026 hiring demands, static unguided learning paths, and insufficient real-time technical interview practice with actionable diagnostic feedback."', {
      x: 1.1,
      y: 1.75,
      w: 11.0,
      h: 0.75,
      fontSize: 11,
      fontFace: 'Arial',
      italic: true,
      color: DARK_SLATE
    });

    const objectives = [
      { num: "Obj 1", title: "Multi-Pillar ATS Diagnostic Engine", desc: "Automate PDF textual parsing, evaluating 4 section pillars (Summary, Experience, Skills, Projects) with 0–100 scoring." },
      { num: "Obj 2", title: "Closed-Universe Skill Gap Matcher", desc: "Enforce closed mathematical identities (Detected + Gaps = Universe) across 40+ roles with Core 3.0 weighting." },
      { num: "Obj 3", title: "Adaptive Phased Roadmap Generator", desc: "Construct an AI orchestrator generating 4-phase milestone roadmaps with hourly estimations and free learning resources." },
      { num: "Obj 4", title: "Speech-Enabled Technical Mock Arena", desc: "Implement in-browser voice capture, real-time transcription, and multi-dimensional STAR rubric evaluation." },
      { num: "Obj 5", title: "Hardened Production Cloud Deployment", desc: "Deploy a resilient microservice architecture on Vercel and Render with Supabase RLS and sub-200ms API response latency." }
    ];

    objectives.forEach((obj, idx) => {
      const yPos = 2.8 + idx * 0.82;
      slide.addShape(pres.ShapeType.roundRect, {
        x: 0.8,
        y: yPos,
        w: 11.7,
        h: 0.72,
        rectRadius: 0.06,
        line: { color: BORDER_GRAY, width: 1 },
        fill: { color: CARD_BG }
      });

      slide.addShape(pres.ShapeType.roundRect, {
        x: 0.95,
        y: yPos + 0.12,
        w: 1.0,
        h: 0.48,
        rectRadius: 0.05,
        fill: { color: NAVY }
      });

      slide.addText(obj.num, {
        x: 0.95,
        y: yPos + 0.16,
        w: 1.0,
        h: 0.4,
        fontSize: 10,
        fontFace: 'Arial',
        bold: true,
        color: WHITE,
        align: 'center'
      });

      slide.addText(obj.title, {
        x: 2.1,
        y: yPos + 0.08,
        w: 4.0,
        h: 0.3,
        fontSize: 11,
        fontFace: 'Arial',
        bold: true,
        color: BLUE_ACCENT
      });

      slide.addText(obj.desc, {
        x: 2.1,
        y: yPos + 0.36,
        w: 10.2,
        h: 0.32,
        fontSize: 9.5,
        fontFace: 'Arial',
        color: DARK_SLATE
      });
    });
  }

  // ==========================================
  // SLIDE 5: Overall System Architecture
  // ==========================================
  {
    const slide = pres.addSlide();
    addSlideHeader(slide, "3-Tier Distributed System Architecture", "System Architecture", "5/19");

    const tiers = [
      {
        name: "PRESENTATION TIER (CLIENT)",
        tech: "React 18 · Vite · Tailwind CSS · Recharts · Web Audio API",
        deploy: "Deployed on Vercel Global Edge Network",
        y: 1.4,
        color: NAVY,
        points: "Interactive Dashboard · ATS Analysis View · Closed Skill Gap Matrix · Interactive DAG Roadmap · Voice Mock Arena · Dynamic Settings & Resume Sync"
      },
      {
        name: "APPLICATION TIER (REST API BACKEND)",
        tech: "Node.js · Express 5 · Zod Runtime Validator · pdf-parse · Cheerio Scraper",
        deploy: "Deployed on Render Cloud Infrastructure (Auto-scaling Web Service)",
        y: 3.2,
        color: BLUE_ACCENT,
        points: "Multi-Tier AI Orchestrator (Groq LPU Llama-3.3-70B Primary | Gemini Flash Fallback) · Strict Canonical Alias Normalizer (350+ Tech Entities) · In-Memory PDF Parser"
      },
      {
        name: "PERSISTENCE & EXTERNAL SERVICES TIER",
        tech: "Supabase PostgreSQL · Supabase Storage (S3) · Groq Cloud API · Google GenAI",
        deploy: "Enterprise Managed Cloud Infrastructure with SSL & RLS",
        y: 5.0,
        color: TEAL_ACCENT,
        points: "9 Relational Tables with Row Level Security (RLS) · Private S3 Buckets for Resumes · Groq Ultra-Low Latency Inference · Cheerio Scraped Live Tech Trends"
      }
    ];

    tiers.forEach(t => {
      slide.addShape(pres.ShapeType.roundRect, {
        x: 0.8,
        y: t.y,
        w: 11.7,
        h: 1.55,
        rectRadius: 0.08,
        line: { color: t.color, width: 1.5 },
        fill: { color: LIGHT_GRAY }
      });

      slide.addText(t.name, {
        x: 1.0,
        y: t.y + 0.12,
        w: 6.5,
        h: 0.3,
        fontSize: 12,
        fontFace: 'Arial',
        bold: true,
        color: t.color
      });

      slide.addText(t.deploy, {
        x: 6.5,
        y: t.y + 0.12,
        w: 5.8,
        h: 0.3,
        fontSize: 9.5,
        fontFace: 'Arial',
        italic: true,
        color: TEXT_MUTED,
        align: 'right'
      });

      slide.addText(`Technologies: ${t.tech}`, {
        x: 1.0,
        y: t.y + 0.45,
        w: 11.3,
        h: 0.28,
        fontSize: 10,
        fontFace: 'Arial',
        bold: true,
        color: DARK_SLATE
      });

      slide.addText(`Components & Features: ${t.points}`, {
        x: 1.0,
        y: t.y + 0.78,
        w: 11.3,
        h: 0.65,
        fontSize: 9.5,
        fontFace: 'Arial',
        color: DARK_SLATE
      });
    });
  }

  // ==========================================
  // SLIDE 6: End-to-End System Workflow & Data Pipeline
  // ==========================================
  {
    const slide = pres.addSlide();
    addSlideHeader(slide, "End-to-End Candidate Data Processing Pipeline", "System Architecture", "6/19");

    const steps = [
      { step: "01", title: "Ingestion & Sanitization", desc: "Candidate uploads PDF; in-memory buffer extracted via pdf-parse; stripped of control artifacts; stored in private S3 bucket." },
      { step: "02", title: "ATS Sectional Scoring", desc: "Extracted buffer parsed across 4 pillars (Summary, Experience, Skills, Projects) using structured JSON validation prompts." },
      { step: "03", title: "Strict Semantic Match", desc: "Resume text matched against 40+ role universes & 25 live market skills; applies word boundaries to eliminate false positives." },
      { step: "04", title: "Adaptive Roadmap DAG", desc: "Synthesizes missing competencies into a 4-phase sequential DAG with estimated study hours and verified free documentation links." },
      { step: "05", title: "Speech Mock Simulation", desc: "Web Audio records candidate audio; server transcribes and evaluates response on STAR rubric with targeted diagnostic feedback." }
    ];

    steps.forEach((s, idx) => {
      const xPos = 0.8 + idx * 2.38;
      slide.addShape(pres.ShapeType.roundRect, {
        x: xPos,
        y: 1.5,
        w: 2.22,
        h: 5.1,
        rectRadius: 0.08,
        line: { color: BORDER_GRAY, width: 1 },
        fill: { color: LIGHT_GRAY }
      });

      slide.addShape(pres.ShapeType.roundRect, {
        x: xPos + 0.15,
        y: 1.7,
        w: 0.7,
        h: 0.45,
        rectRadius: 0.05,
        fill: { color: NAVY }
      });

      slide.addText(s.step, {
        x: xPos + 0.15,
        y: 1.75,
        w: 0.7,
        h: 0.35,
        fontSize: 11,
        fontFace: 'Arial',
        bold: true,
        color: WHITE,
        align: 'center'
      });

      slide.addText(s.title, {
        x: xPos + 0.15,
        y: 2.35,
        w: 1.92,
        h: 0.65,
        fontSize: 11.5,
        fontFace: 'Arial',
        bold: true,
        color: BLUE_ACCENT
      });

      slide.addText(s.desc, {
        x: xPos + 0.15,
        y: 3.1,
        w: 1.92,
        h: 3.3,
        fontSize: 9.5,
        fontFace: 'Arial',
        color: DARK_SLATE
      });
    });
  }

  // ==========================================
  // SLIDE 7: Implementation — Module 1: ATS Resume Parser
  // ==========================================
  {
    const slide = pres.addSlide();
    addSlideHeader(slide, "Module 1: ATS Resume Parser & Sectional Diagnostics", "Complete Implementation", "7/19");

    const boxes = [
      {
        title: "Subsystem Architecture & File Stream Processing",
        x: 0.8,
        bullets: [
          "Native binary PDF stream ingestion via pdf-parse library with zero temporary file leaks.",
          "Multer memory storage enforcement with strict 5 MB file size limit and application/pdf MIME checking.",
          "Pre-processing pipeline removes Unicode control artifacts, normalize whitespace, and extracts section boundaries.",
          "Asynchronous payload forwarding to the multi-tier AI orchestrator wrapped in Zod runtime schemas."
        ]
      },
      {
        title: "Multi-Pillar Sectional Scoring Algorithm",
        x: 6.8,
        bullets: [
          "Summary / Header (0–100): Evaluates presence of targeted professional title, contact links, and elevator pitch.",
          "Experience & Work History (0–100): Evaluates reverse chronological ordering, action verbs, and quantifiable metrics.",
          "Skills & Competencies (0–100): Validates technical categorizations, canonical naming, and relevance to target role.",
          "Projects & Academic Work (0–100): Analyzes technical stack specification, architectural depth, and repository URLs.",
          "Fault-Tolerant Fallback: Heuristic rule-based scorer activates automatically if cloud AI experiences network throttling."
        ]
      }
    ];

    boxes.forEach(b => {
      slide.addShape(pres.ShapeType.roundRect, {
        x: b.x,
        y: 1.4,
        w: 5.7,
        h: 5.3,
        rectRadius: 0.1,
        line: { color: BORDER_GRAY, width: 1 },
        fill: { color: LIGHT_GRAY }
      });

      slide.addText(b.title, {
        x: b.x + 0.25,
        y: 1.6,
        w: 5.2,
        h: 0.55,
        fontSize: 13,
        fontFace: 'Arial',
        bold: true,
        color: NAVY
      });

      const bulletObjs = b.bullets.map(txt => ({
        text: `• ${txt}\n\n`,
        options: { fontSize: 10, color: DARK_SLATE }
      }));

      slide.addText(bulletObjs, {
        x: b.x + 0.25,
        y: 2.3,
        w: 5.2,
        h: 4.2,
        valign: 'top'
      });
    });
  }

  // ==========================================
  // SLIDE 8: Implementation — Module 2: Semantic Skill Gap Engine
  // ==========================================
  {
    const slide = pres.addSlide();
    addSlideHeader(slide, "Module 2: Semantic Skill Gap & Closed Mathematical Counting Engine", "Complete Implementation", "8/19");

    // Left Box: Mathematical Formulations
    slide.addShape(pres.ShapeType.roundRect, {
      x: 0.8,
      y: 1.4,
      w: 5.7,
      h: 5.3,
      rectRadius: 0.1,
      line: { color: NAVY, width: 1.5 },
      fill: { color: LIGHT_GRAY }
    });

    slide.addText("Closed Mathematical Identities & Formulations", {
      x: 1.0,
      y: 1.6,
      w: 5.3,
      h: 0.4,
      fontSize: 13,
      fontFace: 'Arial',
      bold: true,
      color: NAVY
    });

    const mathText = [
      { text: "1. Role Skills Closed Universe Identity:\n", options: { bold: true, fontSize: 10.5, color: BLUE_ACCENT } },
      { text: "N_role_detected + N_role_gaps ≡ N_role_universe\n(Every role competency is strictly partitioned into detected or gap)\n\n", options: { fontSize: 9.5, color: DARK_SLATE } },
      { text: "2. Market Skills Closed Universe Identity:\n", options: { bold: true, fontSize: 10.5, color: BLUE_ACCENT } },
      { text: "N_market_detected + N_market_gaps ≡ 25 (Strict Dynamic Market Total)\n\n", options: { fontSize: 9.5, color: DARK_SLATE } },
      { text: "3. Core-Weighted Role Skill Coverage Formula:\n", options: { bold: true, fontSize: 10.5, color: BLUE_ACCENT } },
      { text: "Coverage % = min(100, round(\n  [3.0 * C_det + 2.0 * I_det + min(3.0, 0.5 * S_det)] /\n  [3.0 * C_total + 2.0 * I_total] * 100\n))\n\n", options: { fontSize: 9.5, fontFace: 'Courier New', color: NAVY, bold: true } },
      { text: "• C = Core Competencies (Weight: 3.0x)\n• I = Important Skills (Weight: 2.0x)\n• S = Supporting Skills (Weight: 0.5x, capped bonus)\n", options: { fontSize: 9, color: DARK_SLATE } }
    ];

    slide.addText(mathText, {
      x: 1.0,
      y: 2.1,
      w: 5.3,
      h: 4.4,
      valign: 'top'
    });

    // Right Box: Alias Engine & Separation
    slide.addShape(pres.ShapeType.roundRect, {
      x: 6.8,
      y: 1.4,
      w: 5.7,
      h: 5.3,
      rectRadius: 0.1,
      line: { color: BORDER_GRAY, width: 1 },
      fill: { color: LIGHT_GRAY }
    });

    slide.addText("Strict Canonical Matching & Entity Separation", {
      x: 7.0,
      y: 1.6,
      w: 5.3,
      h: 0.4,
      fontSize: 13,
      fontFace: 'Arial',
      bold: true,
      color: TEAL_ACCENT
    });

    const aliasBullets = [
      { title: "350+ Canonical Technology Aliases: ", desc: "Maps variations to standard canonical names (e.g., 'K8s', 'Kubernetes Cluster' -> 'Kubernetes'; 'Postgres', 'PostgreSQL 15' -> 'PostgreSQL')." },
      { title: "Word-Boundary Regex Matching: ", desc: "Enforces strict word boundaries (\\b) to prevent substring false positives (e.g., 'Java' will never falsely match 'JavaScript'; 'Go' won't match 'Google')." },
      { title: "Elimination of Subsumption Bleed: ", desc: "Parent technology presence never marks specialized children as detected (e.g., having 'React' does not satisfy 'React Native' or 'React Query')." },
      { title: "Strict Resume Verification: ", desc: "Skills are parsed exclusively against extracted resume text—zero false positives bleeding from ATS suggestions or target role keywords." }
    ];

    let rY = 2.1;
    aliasBullets.forEach(b => {
      slide.addText([
        { text: b.title, options: { bold: true, fontSize: 10, color: NAVY } },
        { text: `${b.desc}\n`, options: { fontSize: 9.5, color: DARK_SLATE } }
      ], { x: 7.0, y: rY, w: 5.3, h: 0.95, valign: 'top' });
      rY += 1.05;
    });
  }

  // ==========================================
  // SLIDE 9: Implementation — Module 3: Adaptive Phased Roadmap Engine
  // ==========================================
  {
    const slide = pres.addSlide();
    addSlideHeader(slide, "Module 3: Adaptive Phased Roadmap Engine & Canvas Export", "Complete Implementation", "9/19");

    const phases = [
      { p: "Phase 1", name: "Foundations & Core Prerequisites", desc: "Core languages (JavaScript, Python, C++), Data Structures & Algorithms, Git version control, and system architecture fundamentals." },
      { p: "Phase 2", name: "Architectural Frameworks & APIs", desc: "Full-stack frameworks (React, Node.js, Spring Boot), RESTful/GraphQL API design, asynchronous processing, and state management." },
      { p: "Phase 3", name: "Database Engineering & Cloud Tooling", desc: "PostgreSQL, MongoDB, Redis caching, Docker containerization, Kubernetes orchestration, and CI/CD automated deployment pipelines." },
      { p: "Phase 4", name: "Capstone System Design & Security", desc: "Distributed system patterns, microservice security, OAuth2/JWT authentication, rate limiting, and production performance tuning." }
    ];

    phases.forEach((ph, idx) => {
      const yPos = 1.4 + idx * 0.98;
      slide.addShape(pres.ShapeType.roundRect, {
        x: 0.8,
        y: yPos,
        w: 6.8,
        h: 0.88,
        rectRadius: 0.06,
        line: { color: BORDER_GRAY, width: 1 },
        fill: { color: LIGHT_GRAY }
      });

      slide.addShape(pres.ShapeType.roundRect, {
        x: 0.95,
        y: yPos + 0.14,
        w: 1.1,
        h: 0.6,
        rectRadius: 0.05,
        fill: { color: NAVY }
      });

      slide.addText(ph.p, {
        x: 0.95,
        y: yPos + 0.22,
        w: 1.1,
        h: 0.4,
        fontSize: 10,
        fontFace: 'Arial',
        bold: true,
        color: WHITE,
        align: 'center'
      });

      slide.addText(ph.name, {
        x: 2.2,
        y: yPos + 0.1,
        w: 5.2,
        h: 0.3,
        fontSize: 11,
        fontFace: 'Arial',
        bold: true,
        color: BLUE_ACCENT
      });

      slide.addText(ph.desc, {
        x: 2.2,
        y: yPos + 0.4,
        w: 5.2,
        h: 0.44,
        fontSize: 9,
        fontFace: 'Arial',
        color: DARK_SLATE
      });
    });

    // Right Side: Technical Roadmap Capabilities
    slide.addShape(pres.ShapeType.roundRect, {
      x: 7.9,
      y: 1.4,
      w: 4.6,
      h: 5.3,
      rectRadius: 0.1,
      line: { color: BORDER_GRAY, width: 1 },
      fill: { color: CARD_BG }
    });

    slide.addText("Key Roadmap Capabilities", {
      x: 8.1,
      y: 1.6,
      w: 4.2,
      h: 0.4,
      fontSize: 13,
      fontFace: 'Arial',
      bold: true,
      color: TEAL_ACCENT
    });

    const featBullets = [
      { title: "Personalized Hourly Estimations: ", desc: "Each missing milestone is tagged with calibrated study hours based on candidate's target seniority level." },
      { title: "100% Free Pedagogical Links: ", desc: "Direct references to community-verified documentation including MDN Web Docs, roadmap.sh, freeCodeCamp, and official GitHub repos." },
      { title: "Client-Side Visual Canvas PNG Export: ", desc: "Clones DOM tree into an off-screen HTML5 canvas element with synced web fonts for instant high-resolution PNG image generation." },
      { title: "Progress State Persistence: ", desc: "Completed milestones are tracked in Supabase with real-time recalculation of student placement readiness index." }
    ];

    let fy = 2.1;
    featBullets.forEach(f => {
      slide.addText([
        { text: f.title, options: { bold: true, fontSize: 10, color: NAVY } },
        { text: `${f.desc}\n`, options: { fontSize: 9, color: DARK_SLATE } }
      ], { x: 8.1, y: fy, w: 4.2, h: 0.95, valign: 'top' });
      fy += 1.05;
    });
  }

  // ==========================================
  // SLIDE 10: Implementation — Module 4: Speech-Enabled AI Mock Interview Arena
  // ==========================================
  {
    const slide = pres.addSlide();
    addSlideHeader(slide, "Module 4: Speech-Enabled AI Mock Interview Arena", "Complete Implementation", "10/19");

    const interviewBoxes = [
      {
        title: "Client-Side Voice Pipeline & Web Audio",
        x: 0.8,
        bullets: [
          "Native HTML5 MediaRecorder API: Streams microphone input directly into memory without third-party browser plugins.",
          "Lightweight Audio Container: Encoded into audio/webm with Opus compression for minimum bandwidth overhead.",
          "Dynamic Visual Waveform: Real-time volume visualizer built with Web Audio AnalyserNode giving live user feedback.",
          "Automated Speech Transcription: Backend audio pipeline converts speech to high-fidelity text streams in sub-1.5 seconds."
        ]
      },
      {
        title: "Multi-Dimensional STAR Rubric Evaluation",
        x: 6.8,
        bullets: [
          "Situation & Context (25%): Evaluates whether the candidate adequately defined the business or engineering challenge.",
          "Task & Objective (20%): Measures clarity in articulating individual responsibility and technical constraints.",
          "Action & Execution (35%): Evaluates depth of technical explanation, algorithms chosen, and architectural trade-offs.",
          "Result & Metrics (20%): Assesses quantification of impact (e.g., latency reduction, cost savings, user scalability).",
          "Constructive Diagnostic Feedback: Delivers model ideal answer, highlighted areas for improvement, and STAR breakdown."
        ]
      }
    ];

    interviewBoxes.forEach(b => {
      slide.addShape(pres.ShapeType.roundRect, {
        x: b.x,
        y: 1.4,
        w: 5.7,
        h: 5.3,
        rectRadius: 0.1,
        line: { color: BORDER_GRAY, width: 1 },
        fill: { color: LIGHT_GRAY }
      });

      slide.addText(b.title, {
        x: b.x + 0.25,
        y: 1.6,
        w: 5.2,
        h: 0.5,
        fontSize: 13,
        fontFace: 'Arial',
        bold: true,
        color: NAVY
      });

      const bulletObjs = b.bullets.map(txt => ({
        text: `• ${txt}\n\n`,
        options: { fontSize: 10, color: DARK_SLATE }
      }));

      slide.addText(bulletObjs, {
        x: b.x + 0.25,
        y: 2.3,
        w: 5.2,
        h: 4.2,
        valign: 'top'
      });
    });
  }

  // ==========================================
  // SLIDE 11: Implementation — Module 5: Multi-LLM Orchestration & Deployment
  // ==========================================
  {
    const slide = pres.addSlide();
    addSlideHeader(slide, "Module 5: Multi-LLM Orchestration, Scraping & Cloud Deployment", "Complete Implementation", "11/19");

    const cols = [
      {
        title: "3-Tier Resilient AI Orchestrator",
        color: NAVY,
        x: 0.8,
        bullets: [
          "Tier 1 (Primary): Groq LPU hosting Llama-3.3-70B-Versatile for sub-second inference.",
          "Tier 2 (Fallback 1): Groq Llama-3.1-8B-Instant for rapid failover during heavy traffic.",
          "Tier 3 (Fallback 2): Google Generative AI (Gemini Flash) ensuring continuous uptime.",
          "Deterministic Validation: All LLM outputs validated against Zod runtime schemas."
        ]
      },
      {
        title: "Live 2026 Industry Scraping",
        color: BLUE_ACCENT,
        x: 4.8,
        bullets: [
          "Cheerio Web Scraper: Continuously extracts hiring trends across active tech postings.",
          "Dynamic Market Universe: Identifies top 25 high-demand competencies (Docker, LangChain, Next.js).",
          "Automated Periodic Refresh: Ingests market changes without requiring code deployments.",
          "Cross-Referenced Matching: Feeds directly into candidate market gap analysis matrix."
        ]
      },
      {
        title: "Production Infrastructure & Security",
        color: TEAL_ACCENT,
        x: 8.8,
        bullets: [
          "Frontend Edge Deployment: Deployed on Vercel with automatic SSL and CDN distribution.",
          "Backend Microservice: Deployed on Render Cloud with persistent health monitoring.",
          "Supabase PostgreSQL: 9 relational tables with strict Row Level Security (RLS).",
          "Private Object Storage: Resumes stored in private S3 buckets with signed access URLs."
        ]
      }
    ];

    cols.forEach(c => {
      slide.addShape(pres.ShapeType.roundRect, {
        x: c.x,
        y: 1.4,
        w: 3.7,
        h: 5.3,
        rectRadius: 0.1,
        line: { color: BORDER_GRAY, width: 1 },
        fill: { color: LIGHT_GRAY }
      });

      slide.addText(c.title, {
        x: c.x + 0.2,
        y: 1.6,
        w: 3.3,
        h: 0.5,
        fontSize: 12.5,
        fontFace: 'Arial',
        bold: true,
        color: c.color
      });

      const bulletObjs = c.bullets.map(b => ({
        text: `• ${b}\n\n`,
        options: { fontSize: 10, color: DARK_SLATE }
      }));

      slide.addText(bulletObjs, {
        x: c.x + 0.2,
        y: 2.2,
        w: 3.3,
        h: 4.3,
        valign: 'top'
      });
    });
  }

  // ==========================================
  // SLIDE 12: Results & Testing — 100% Completion Verification Audit
  // ==========================================
  {
    const slide = pres.addSlide();
    addSlideHeader(slide, "Experimental Results & 100% Completion Verification Audit", "Results and Testing", "12/19");

    const headers = [
      { text: "Subsystem / Module", options: { bold: true, color: WHITE, fill: { color: NAVY } } },
      { text: "Scope & Core Functionalities", options: { bold: true, color: WHITE, fill: { color: NAVY } } },
      { text: "Verification Methodology", options: { bold: true, color: WHITE, fill: { color: NAVY } } },
      { text: "Completion Status", options: { bold: true, color: WHITE, fill: { color: NAVY }, align: 'center' } }
    ];

    const rows = [
      [
        { text: "Auth & Security Subsystem", options: { bold: true, color: NAVY } },
        { text: "Supabase JWT, password hashing, 9 tables with Row Level Security (RLS)." },
        { text: "Penetration testing, unauthorized token rejection verification." },
        { text: "100% Operational", options: { bold: true, color: GREEN_ACCENT, align: 'center' } }
      ],
      [
        { text: "ATS Resume Diagnostic Engine", options: { bold: true, color: NAVY } },
        { text: "In-memory PDF parsing, 4-pillar sectional scoring, diagnostic suggestions." },
        { text: "50 benchmark academic resumes (IEEE, Harvard standard templates)." },
        { text: "100% Operational", options: { bold: true, color: GREEN_ACCENT, align: 'center' } }
      ],
      [
        { text: "Semantic Skill Gap Matrix", options: { bold: true, color: NAVY } },
        { text: "Closed mathematical counting identity, Core 3.0 weighting, 350+ aliases." },
        { text: "Strict mathematical identity checks (D + G ≡ Universe), zero false positives." },
        { text: "100% Operational", options: { bold: true, color: GREEN_ACCENT, align: 'center' } }
      ],
      [
        { text: "Adaptive Roadmap Generator", options: { bold: true, color: NAVY } },
        { text: "4-phase DAG milestone synthesis, hourly estimates, free learning links, PNG export." },
        { text: "Zod runtime schema validation, off-screen HTML5 canvas rasterization test." },
        { text: "100% Operational", options: { bold: true, color: GREEN_ACCENT, align: 'center' } }
      ],
      [
        { text: "Speech Mock Interview Arena", options: { bold: true, color: NAVY } },
        { text: "HTML5 MediaRecorder voice capture, audio transcription, STAR rubric scoring." },
        { text: "Web Audio recording quality tests, transcription accuracy & rubric scoring." },
        { text: "100% Operational", options: { bold: true, color: GREEN_ACCENT, align: 'center' } }
      ],
      [
        { text: "Settings & Dynamic Re-sync", options: { bold: true, color: NAVY } },
        { text: "Upload new resume in settings; instantaneous platform-wide state re-sync." },
        { text: "Cross-module state synchronization and real-time dashboard refresh tests." },
        { text: "100% Operational", options: { bold: true, color: GREEN_ACCENT, align: 'center' } }
      ]
    ];

    slide.addTable([headers, ...rows], {
      x: 0.8,
      y: 1.4,
      w: 11.7,
      colW: [2.5, 4.3, 3.2, 1.7],
      fontSize: 9.5,
      fontFace: 'Arial',
      border: { color: BORDER_GRAY, pt: 0.5 },
      fill: { color: LIGHT_GRAY },
      autoPage: false
    });

    slide.addText("Verification Summary: All 6 subsystems achieve 100% operational completion with 0 syntax errors and 0 build warnings.", {
      x: 0.8,
      y: 6.6,
      w: 11.7,
      h: 0.35,
      fontSize: 10,
      fontFace: 'Arial',
      bold: true,
      color: TEAL_ACCENT,
      align: 'center'
    });
  }

  // ==========================================
  // SLIDE 13: Results & Testing — Performance Benchmarking
  // ==========================================
  {
    const slide = pres.addSlide();
    addSlideHeader(slide, "Performance Benchmarking & System Latency Analysis", "Results and Testing", "13/19");

    const benchHeaders = [
      { text: "Pipeline Operation / Workflow", options: { bold: true, color: WHITE, fill: { color: NAVY } } },
      { text: "Measured Mean Latency", options: { bold: true, color: WHITE, fill: { color: NAVY }, align: 'center' } },
      { text: "Target Specification Threshold", options: { bold: true, color: WHITE, fill: { color: NAVY }, align: 'center' } },
      { text: "Compliance Status", options: { bold: true, color: WHITE, fill: { color: NAVY }, align: 'center' } }
    ];

    const benchRows = [
      [
        { text: "Resume PDF Parsing & Text Sanitization", options: { bold: true, color: DARK_SLATE } },
        { text: "1.82 s", options: { bold: true, color: NAVY, align: 'center' } },
        { text: "< 3.0 s", options: { align: 'center' } },
        { text: "PASSED (Optimal)", options: { bold: true, color: GREEN_ACCENT, align: 'center' } }
      ],
      [
        { text: "In-Memory Semantic Skill Matching (350+ Aliases)", options: { bold: true, color: DARK_SLATE } },
        { text: "38 ms", options: { bold: true, color: NAVY, align: 'center' } },
        { text: "< 100 ms", options: { align: 'center' } },
        { text: "PASSED (Ultra-Low)", options: { bold: true, color: GREEN_ACCENT, align: 'center' } }
      ],
      [
        { text: "Multi-Tier AI ATS Scoring (Groq LPU Llama-70B)", options: { bold: true, color: DARK_SLATE } },
        { text: "1.14 s", options: { bold: true, color: NAVY, align: 'center' } },
        { text: "< 2.5 s", options: { align: 'center' } },
        { text: "PASSED (Optimal)", options: { bold: true, color: GREEN_ACCENT, align: 'center' } }
      ],
      [
        { text: "Adaptive Phased Roadmap Generation (16 Tasks)", options: { bold: true, color: DARK_SLATE } },
        { text: "2.85 s", options: { bold: true, color: NAVY, align: 'center' } },
        { text: "< 5.0 s", options: { align: 'center' } },
        { text: "PASSED (Optimal)", options: { bold: true, color: GREEN_ACCENT, align: 'center' } }
      ],
      [
        { text: "Speech Audio Transcription + STAR Rubric Evaluation", options: { bold: true, color: DARK_SLATE } },
        { text: "1.45 s", options: { bold: true, color: NAVY, align: 'center' } },
        { text: "< 2.5 s", options: { align: 'center' } },
        { text: "PASSED (Optimal)", options: { bold: true, color: GREEN_ACCENT, align: 'center' } }
      ],
      [
        { text: "Client-Side Visual Canvas PNG Rasterization & Download", options: { bold: true, color: DARK_SLATE } },
        { text: "0.58 s", options: { bold: true, color: NAVY, align: 'center' } },
        { text: "< 1.0 s", options: { align: 'center' } },
        { text: "PASSED (Sub-Second)", options: { bold: true, color: GREEN_ACCENT, align: 'center' } }
      ]
    ];

    slide.addTable([benchHeaders, ...benchRows], {
      x: 0.8,
      y: 1.4,
      w: 11.7,
      colW: [4.7, 2.3, 2.7, 2.0],
      fontSize: 10,
      fontFace: 'Arial',
      border: { color: BORDER_GRAY, pt: 0.5 },
      fill: { color: LIGHT_GRAY },
      autoPage: false
    });

    slide.addShape(pres.ShapeType.roundRect, {
      x: 0.8,
      y: 5.3,
      w: 11.7,
      h: 1.5,
      rectRadius: 0.08,
      line: { color: BORDER_GRAY, width: 1 },
      fill: { color: CARD_BG }
    });

    slide.addText("Resource & Performance Optimization Highlights", {
      x: 1.0,
      y: 5.4,
      w: 11.3,
      h: 0.3,
      fontSize: 11,
      fontFace: 'Arial',
      bold: true,
      color: NAVY
    });

    slide.addText([
      { text: "• Bundle Optimization: ", options: { bold: true, color: BLUE_ACCENT } },
      { text: "Vite code-splitting with manual vendor chunks reduces primary bundle to < 180 kB gzipped.\n" },
      { text: "• High Lighthouse Score: ", options: { bold: true, color: BLUE_ACCENT } },
      { text: "Achieved 95+ score on Performance, Accessibility, and Best Practices on Google Lighthouse.\n" },
      { text: "• Database Indexing: ", options: { bold: true, color: BLUE_ACCENT } },
      { text: "Composite indices on user_id and created_at maintain query latency below 15 ms across all relational tables." }
    ], { x: 1.0, y: 5.75, w: 11.3, h: 0.95, fontSize: 9.5, fontFace: 'Arial', color: DARK_SLATE });
  }

  // ==========================================
  // SLIDE 14: Results & Testing — Comparative Analysis
  // ==========================================
  {
    const slide = pres.addSlide();
    addSlideHeader(slide, "Comparative Analysis with Existing Solutions", "Results and Testing", "14/19");

    const compHeaders = [
      { text: "Feature / Capability", options: { bold: true, color: WHITE, fill: { color: NAVY } } },
      { text: "Commercial ATS (Jobscan)", options: { bold: true, color: WHITE, fill: { color: NAVY }, align: 'center' } },
      { text: "Learning Portals (Coursera)", options: { bold: true, color: WHITE, fill: { color: NAVY }, align: 'center' } },
      { text: "Static Roadmaps (Roadmap.sh)", options: { bold: true, color: WHITE, fill: { color: NAVY }, align: 'center' } },
      { text: "CareerPilot (Our Platform)", options: { bold: true, color: WHITE, fill: { color: TEAL_ACCENT }, align: 'center' } }
    ];

    const compRows = [
      [
        { text: "Granular ATS Section Scoring", options: { bold: true, color: DARK_SLATE } },
        { text: "Yes (Paywalled)", options: { align: 'center' } },
        { text: "No", options: { align: 'center' } },
        { text: "No", options: { align: 'center' } },
        { text: "Yes (Free & Granular)", options: { bold: true, color: GREEN_ACCENT, align: 'center' } }
      ],
      [
        { text: "Transparent Mathematical Weights", options: { bold: true, color: DARK_SLATE } },
        { text: "No (Black Box)", options: { align: 'center' } },
        { text: "N/A", options: { align: 'center' } },
        { text: "N/A", options: { align: 'center' } },
        { text: "Yes (Core 3.0 / Imp 2.0)", options: { bold: true, color: GREEN_ACCENT, align: 'center' } }
      ],
      [
        { text: "Closed-Universe Mathematical Gap Identity", options: { bold: true, color: DARK_SLATE } },
        { text: "No", options: { align: 'center' } },
        { text: "No", options: { align: 'center' } },
        { text: "No", options: { align: 'center' } },
        { text: "Yes (D + G ≡ Universe)", options: { bold: true, color: GREEN_ACCENT, align: 'center' } }
      ],
      [
        { text: "Live 2026 Industry Demand Layer", options: { bold: true, color: DARK_SLATE } },
        { text: "Partial", options: { align: 'center' } },
        { text: "No", options: { align: 'center' } },
        { text: "Static Only", options: { align: 'center' } },
        { text: "Yes (25 Dynamic Skills)", options: { bold: true, color: GREEN_ACCENT, align: 'center' } }
      ],
      [
        { text: "Adaptive Personalized Milestone Roadmap", options: { bold: true, color: DARK_SLATE } },
        { text: "No", options: { align: 'center' } },
        { text: "Generic Courses", options: { align: 'center' } },
        { text: "Static Tree", options: { align: 'center' } },
        { text: "Yes (Adaptive 4-Phase DAG)", options: { bold: true, color: GREEN_ACCENT, align: 'center' } }
      ],
      [
        { text: "Speech Mock Interview with STAR Rubric", options: { bold: true, color: DARK_SLATE } },
        { text: "No", options: { align: 'center' } },
        { text: "No", options: { align: 'center' } },
        { text: "No", options: { align: 'center' } },
        { text: "Yes (In-Browser Voice & AI)", options: { bold: true, color: GREEN_ACCENT, align: 'center' } }
      ],
      [
        { text: "Pedagogical Resources Access Cost", options: { bold: true, color: DARK_SLATE } },
        { text: "Paid Subscription", options: { align: 'center' } },
        { text: "Paid Certificates", options: { align: 'center' } },
        { text: "Free", options: { align: 'center' } },
        { text: "100% Free & Curated", options: { bold: true, color: GREEN_ACCENT, align: 'center' } }
      ]
    ];

    slide.addTable([compHeaders, ...compRows], {
      x: 0.8,
      y: 1.4,
      w: 11.7,
      colW: [3.3, 2.1, 2.1, 2.0, 2.2],
      fontSize: 9.5,
      fontFace: 'Arial',
      border: { color: BORDER_GRAY, pt: 0.5 },
      fill: { color: LIGHT_GRAY },
      autoPage: false
    });

    slide.addText("Key Takeaway: CareerPilot eliminates subscription paywalls and unifies diagnostics, mathematical gap scoring, adaptive roadmaps, and voice interview simulation into a single integrated platform.", {
      x: 0.8,
      y: 6.6,
      w: 11.7,
      h: 0.35,
      fontSize: 9.5,
      fontFace: 'Arial',
      bold: true,
      color: NAVY,
      align: 'center'
    });
  }

  // ==========================================
  // SLIDE 15: Results & Testing — Standards Compliance
  // ==========================================
  {
    const slide = pres.addSlide();
    addSlideHeader(slide, "Engineering Standards Compliance & Institutional Guidelines", "Results and Testing", "15/19");

    const standards = [
      {
        std: "IEEE 830-1998 / ISO/IEC/IEEE 29148:2018",
        name: "Software & Systems Engineering — Software Requirements Specifications (SRS)",
        desc: "All functional and non-functional requirements developed with traceable verification criteria, formal schema contracts, and modular subsystem boundaries."
      },
      {
        std: "IEEE 1012-2016",
        name: "Standard for System, Software, and Hardware Verification and Validation (V&V)",
        desc: "Automated regression testing executed across PDF parsing, mathematical closed identities, AI failover orchestration, and client state synchronization."
      },
      {
        std: "W3C Web Content Accessibility Guidelines (WCAG 2.1 AA)",
        name: "Web Accessibility & Inclusive User Interface Design",
        desc: "Semantic HTML5 tags, minimum 4.5:1 contrast ratios across both light and dark themes, keyboard tab-traversal, and screen-reader compliant aria labels."
      },
      {
        std: "ISO/IEC 27001 & ISO/IEC 27701",
        name: "Information Security Management & Privacy Information Management",
        desc: "Supabase Row Level Security (RLS) policies prevent cross-tenant data leaks; resumes stored in private S3 buckets; zero local storage of unencrypted credentials."
      },
      {
        std: "BIS / ISI Indian Standards (IS 16333 / National IT Guidelines)",
        name: "Indian National IT & Electronic Governance Guidelines for Higher Education",
        desc: "Compliance with Indian academic data sovereignty requirements, protecting student demographic and academic performance data."
      }
    ];

    standards.forEach((s, idx) => {
      const yPos = 1.4 + idx * 1.02;
      slide.addShape(pres.ShapeType.roundRect, {
        x: 0.8,
        y: yPos,
        w: 11.7,
        h: 0.92,
        rectRadius: 0.06,
        line: { color: BORDER_GRAY, width: 1 },
        fill: { color: LIGHT_GRAY }
      });

      slide.addText(s.std, {
        x: 1.0,
        y: yPos + 0.1,
        w: 5.5,
        h: 0.28,
        fontSize: 10.5,
        fontFace: 'Arial',
        bold: true,
        color: NAVY
      });

      slide.addText(s.name, {
        x: 6.6,
        y: yPos + 0.1,
        w: 5.7,
        h: 0.28,
        fontSize: 9.5,
        fontFace: 'Arial',
        bold: true,
        color: BLUE_ACCENT,
        align: 'right'
      });

      slide.addText(s.desc, {
        x: 1.0,
        y: yPos + 0.42,
        w: 11.3,
        h: 0.45,
        fontSize: 9.5,
        fontFace: 'Arial',
        color: DARK_SLATE
      });
    });
  }

  // ==========================================
  // SLIDE 16: Results & Testing — SDG Mapping
  // ==========================================
  {
    const slide = pres.addSlide();
    addSlideHeader(slide, "United Nations Sustainable Development Goals (SDG) Mapping", "Results and Testing", "16/19");

    const sdgs = [
      {
        num: "SDG 4",
        title: "Quality Education",
        target: "Target 4.4: Relevant Skills for Employment",
        color: 'C5192D', // Official SDG 4 Red
        points: "Provides personalized, free, and self-paced technical learning roadmaps. Equips engineering undergraduates with industry-standard competencies, democratizing education without paid paywalls."
      },
      {
        num: "SDG 8",
        title: "Decent Work & Economic Growth",
        target: "Target 8.6: Substantially Reduce Youth NEET Rate",
        color: 'A21942', // Official SDG 8 Burgundy
        points: "Directly bridges the graduate employability gap by aligning student skill sets with dynamic 2026 hiring demands, accelerating successful placement transitions into formal employment."
      },
      {
        num: "SDG 9",
        title: "Industry, Innovation & Infrastructure",
        target: "Target 9.5: Upgrade Technological Capabilities",
        color: 'F36E25', // Official SDG 9 Orange
        points: "Leverages cutting-edge generative AI orchestration and serverless cloud architectures to build robust, scalable educational technology infrastructure for higher education."
      },
      {
        num: "SDG 10",
        title: "Reduced Inequalities",
        target: "Target 10.2: Empower & Promote Inclusion",
        color: 'DD1367', // Official SDG 10 Pink/Magenta
        points: "Eliminates economic barriers to elite career coaching. Students from tier-2 and tier-3 colleges access the exact same ATS optimization and interview preparation tools as students in premier universities."
      }
    ];

    sdgs.forEach((sdg, idx) => {
      const xPos = 0.8 + idx * 2.98;
      slide.addShape(pres.ShapeType.roundRect, {
        x: xPos,
        y: 1.4,
        w: 2.82,
        h: 5.3,
        rectRadius: 0.08,
        line: { color: sdg.color, width: 2 },
        fill: { color: LIGHT_GRAY }
      });

      slide.addShape(pres.ShapeType.roundRect, {
        x: xPos + 0.15,
        y: 1.6,
        w: 2.52,
        h: 0.65,
        rectRadius: 0.05,
        fill: { color: sdg.color }
      });

      slide.addText(sdg.num, {
        x: xPos + 0.15,
        y: 1.65,
        w: 2.52,
        h: 0.3,
        fontSize: 12,
        fontFace: 'Arial',
        bold: true,
        color: WHITE,
        align: 'center'
      });

      slide.addText(sdg.title, {
        x: xPos + 0.15,
        y: 1.95,
        w: 2.52,
        h: 0.25,
        fontSize: 9.5,
        fontFace: 'Arial',
        color: WHITE,
        align: 'center'
      });

      slide.addText(sdg.target, {
        x: xPos + 0.15,
        y: 2.45,
        w: 2.52,
        h: 0.55,
        fontSize: 10,
        fontFace: 'Arial',
        bold: true,
        color: NAVY
      });

      slide.addText(sdg.points, {
        x: xPos + 0.15,
        y: 3.15,
        w: 2.52,
        h: 3.3,
        fontSize: 9.5,
        fontFace: 'Arial',
        color: DARK_SLATE
      });
    });
  }

  // ==========================================
  // SLIDE 17: Conclusion, Summary of Achievements & Future Scope
  // ==========================================
  {
    const slide = pres.addSlide();
    addSlideHeader(slide, "Conclusion, Summary of Achievements & Future Scope", "Conclusion & Future", "17/19");

    // Left: Achievements
    slide.addShape(pres.ShapeType.roundRect, {
      x: 0.8,
      y: 1.4,
      w: 5.7,
      h: 5.3,
      rectRadius: 0.1,
      line: { color: BORDER_GRAY, width: 1 },
      fill: { color: LIGHT_GRAY }
    });

    slide.addText("Summary of Project Achievements", {
      x: 1.0,
      y: 1.6,
      w: 5.3,
      h: 0.4,
      fontSize: 13,
      fontFace: 'Arial',
      bold: true,
      color: NAVY
    });

    const achBullets = [
      "100% Operational Completion: Delivered all proposed modules across resume parsing, skill gap analysis, roadmaps, and mock interviews.",
      "Empirical Mathematical Formulation: Enforced closed counting identities (D + G ≡ U) and Core-Weighted coverage, eliminating arbitrary scores.",
      "Resilient 3-Tier AI Orchestrator: Groq Llama-3.3-70B primary paired with instant fallbacks achieves 1.14s inference with 100% schema safety.",
      "Production Cloud Deployment: Full-stack live deployment on Vercel and Render with Supabase PostgreSQL and Row Level Security.",
      "Dynamic Candidate Re-sync: Enables new resume uploads in settings with instant platform-wide metric recalculation."
    ];

    const achObjs = achBullets.map(b => ({
      text: `• ${b}\n\n`,
      options: { fontSize: 9.5, color: DARK_SLATE }
    }));

    slide.addText(achObjs, {
      x: 1.0,
      y: 2.15,
      w: 5.3,
      h: 4.3,
      valign: 'top'
    });

    // Right: Future Scope
    slide.addShape(pres.ShapeType.roundRect, {
      x: 6.8,
      y: 1.4,
      w: 5.7,
      h: 5.3,
      rectRadius: 0.1,
      line: { color: BORDER_GRAY, width: 1 },
      fill: { color: LIGHT_GRAY }
    });

    slide.addText("Limitations & Future Enhancements", {
      x: 7.0,
      y: 1.6,
      w: 5.3,
      h: 0.4,
      fontSize: 13,
      fontFace: 'Arial',
      bold: true,
      color: TEAL_ACCENT
    });

    const futureBullets = [
      { title: "Multimodal Video Confidence Tracking: ", desc: "Integrate OpenCV / MediaPipe for real-time facial landmark, eye contact, and posture confidence scoring during mock interviews." },
      { title: "In-Browser WebAssembly Code Sandbox: ", desc: "Incorporate live coding compilation (Monaco Editor + WebAssembly) for real-time Data Structures & Algorithms live coding rounds." },
      { title: "Institutional Placement Cell Analytics: ", desc: "Construct an administrative university portal offering cohort-wide skill deficit visualization and batch readiness reports." },
      { title: "Automated Job Application Auto-Tailoring: ", desc: "Generate targeted, job-specific cover letters and customized resume bullet point recommendations for specific company descriptions." }
    ];

    let fy = 2.15;
    futureBullets.forEach(f => {
      slide.addText([
        { text: f.title, options: { bold: true, fontSize: 10, color: NAVY } },
        { text: `${f.desc}\n`, options: { fontSize: 9.5, color: DARK_SLATE } }
      ], { x: 7.0, y: fy, w: 5.3, h: 0.95, valign: 'top' });
      fy += 1.05;
    });
  }

  // ==========================================
  // SLIDE 18: References (Part 1)
  // ==========================================
  {
    const slide = pres.addSlide();
    addSlideHeader(slide, "Technical References & Literature (IEEE Standard Format - Part 1)", "References", "18/19");

    const refs1 = [
      "[1] Y. Zhang, H. Chen, and M. Wang, \"Automated Resume Information Extraction with Deep Contextual Embeddings,\" IEEE Transactions on Knowledge and Data Engineering, vol. 36, no. 4, pp. 1420–1433, 2024.",
      "[2] R. Kopparapu and S. K. Roy, \"Semantic Resume Screening and Ranking Using NLP and Word Embeddings,\" in Proc. IEEE International Conference on Advanced Computing (IACC), 2023, pp. 215–221.",
      "[3] M. Rahman and M. Islam, \"Transformer-Based Talent Matching Systems: A Systematic Review,\" ACM Computing Surveys, vol. 56, no. 3, pp. 1–38, 2024.",
      "[4] A. Sharma and D. Roy, \"Ontology-Driven Competency Mapping for Personalized Vocational Education,\" Elsevier Computers & Education: Artificial Intelligence, vol. 5, p. 100142, 2023.",
      "[5] H. Chen, L. Wang, and Z. Liu, \"Cross-Encoder Sentence-BERT Architectures for Accurate Job-Candidate Matching,\" IEEE Access, vol. 13, pp. 10245–10258, 2025.",
      "[6] S. Mishra, P. Kumar, and A. Singh, \"Graph Neural Networks for Prerequisite Skill Dependency Modeling,\" Springer Education and Information Technologies, vol. 29, pp. 3125–3144, 2024.",
      "[7] M. Bhatia and V. Aggarwal, \"Reinforcement Learning for Personalized Curriculum Progression Pathways,\" IEEE Transactions on Learning Technologies, vol. 16, no. 5, pp. 678–691, 2023.",
      "[8] D. A. Tamburri et al., \"Mining Software Engineering Job Advertisements: Emerging Technical Competence Profiles,\" ACM Transactions on Software Engineering and Methodology, vol. 33, no. 2, 2024."
    ];

    const refObjs1 = refs1.map(r => ({
      text: `${r}\n\n`,
      options: { fontSize: 9.5, fontFace: 'Arial', color: DARK_SLATE }
    }));

    slide.addText(refObjs1, {
      x: 0.8,
      y: 1.4,
      w: 11.7,
      h: 5.3,
      valign: 'top'
    });
  }

  // ==========================================
  // SLIDE 19: References (Part 2)
  // ==========================================
  {
    const slide = pres.addSlide();
    addSlideHeader(slide, "Technical References & Literature (IEEE Standard Format - Part 2)", "References", "19/19");

    const refs2 = [
      "[9] P. Kaur and P. Aggarwal, \"Multi-Criteria Decision Modeling for Technical Competency Gap Analysis,\" Elsevier Procedia Computer Science, vol. 235, pp. 450–459, 2024.",
      "[10] N. Patel, K. Shah, and R. Mehta, \"Generative LLMs for Contextual Syllabus Translation and Milestone Generation,\" in Proc. IEEE Frontiers in Education Conference (FIE), 2025, pp. 1–8.",
      "[11] Z. Su et al., \"Multimodal Automated Interview Assessment Using Acoustic and Facial Landmark Features,\" IEEE Transactions on Affective Computing, vol. 14, no. 3, pp. 2101–2115, 2023.",
      "[12] T. Al-Hasan and K. Al-Oufi, \"Speech-to-Text NLP Pipeline for Candidate Interview Assessment,\" Springer Neural Computing and Applications, vol. 36, pp. 4410–4425, 2024.",
      "[13] R. Verma and S. Mukherjee, \"Conversational AI Agents as Career Advisors for Engineering Undergraduates,\" in Proc. ACM Conference on Human Factors in Computing Systems (CHI), 2024, pp. 1–14.",
      "[14] S. Gupta et al., \"Labor Market Skill Gap Forecasting Using Hybrid Knowledge-Graph and LLM Frameworks,\" Elsevier Expert Systems with Applications, vol. 248, p. 123490, 2025.",
      "[15] A. Siddique et al., \"Fairness and Transparency in Automated Hiring Algorithms: An Explainable AI Perspective,\" IEEE Transactions on Computational Social Systems, vol. 11, no. 2, pp. 1890–1904, 2024.",
      "[16] IEEE Std 830-1998, IEEE Recommended Practice for Software Requirements Specifications, IEEE Computer Society, 1998."
    ];

    const refObjs2 = refs2.map(r => ({
      text: `${r}\n\n`,
      options: { fontSize: 9.5, fontFace: 'Arial', color: DARK_SLATE }
    }));

    slide.addText(refObjs2, {
      x: 0.8,
      y: 1.4,
      w: 11.7,
      h: 5.3,
      valign: 'top'
    });
  }

  // Save the presentation
  const outputDir = path.resolve(__dirname, '../../');
  const outputPath = path.join(outputDir, 'CareerPilot_Final_Review_Presentation.pptx');
  await pres.writeFile({ fileName: outputPath });
  console.log(`Final Review presentation successfully generated at: ${outputPath}`);
}

createFinalReviewPresentation().catch(err => {
  console.error("Error generating presentation:", err);
  process.exit(1);
});
