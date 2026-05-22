# iPAS AI Community Landing Page Design

## Project Summary

This project builds a public landing page for an iPAS AI application learning community.

The community goal is to use Course Creator plus Docker agent workflows to produce iPAS AI application learning materials, route the generated materials through human review, and publish reviewed resources for people preparing for iPAS AI Application Planner exams.

The landing page is not just a marketing site. It is the public front door for a community production system:

1. People join through LINE.
2. Members request or review generated learning materials.
3. Docker agents generate course artifacts.
4. Outputs are stored on Cloudflare R2.
5. Human reviewers claim and verify content.
6. Reviewed materials are published for broader iPAS learners.

## Product Positioning

### One-Line Positioning

An open community that uses AI agents and human review to create reliable iPAS AI Application Planner learning materials.

### Expanded Positioning

iPAS AI Application Planner exams cover AI foundations, data processing, machine learning, generative AI, deployment, governance, privacy, and risk. The scope changes as official exams and AI practice evolve. Static notes and one-off slide decks become stale quickly.

This project proposes a repeatable material production pipeline:

- AI agents generate draft lessons, slides, diagrams, and question explanations.
- Community reviewers verify correctness, exam alignment, wording, and layout.
- Published materials remain traceable to sources, versions, review status, and update dates.

## Target Audiences

### Primary Audience: iPAS Learners

People preparing for iPAS AI Application Planner exams who need clear, structured, Traditional Chinese materials.

Needs:

- Understand official exam scope.
- Learn core AI concepts without excessive academic overhead.
- Practice official-style questions.
- Know why wrong answers are wrong.
- Track weak areas.
- Get updated materials as exam scope changes.

### Secondary Audience: Review Contributors

People with AI, data, ML, teaching, or exam-prep experience who can review generated materials.

Needs:

- Clear review tasks.
- Simple claim workflow.
- Public credit.
- Concrete checklist.
- Low friction participation through LINE.

### Tertiary Audience: Partner Organizations

Schools, training centers, study groups, and companies preparing members for AI application certification.

Needs:

- Reusable course materials.
- Group onboarding.
- Reviewable and traceable content.
- Private or custom material generation.
- Potential cohort management.

## Core User Flows

### Flow 1: Join Community

1. Visitor lands on website.
2. Visitor sees what the project is and why it exists.
3. Visitor clicks LINE join button.
4. LINE bot or group welcomes the visitor.
5. Visitor chooses a role:
   - Learner
   - Reviewer
   - Instructor / organizer
   - Contributor / developer

### Flow 2: Request Learning Material

Example request:

```text
製作 iPAS AI 應用規劃師初級 L11，40 頁，考照用，要有考點整理與官方題型解析
```

Expected LINE flow:

1. User submits natural language request.
2. Bot extracts structured fields:
   - Exam level
   - Subject
   - Topic
   - Audience
   - Page count
   - Output format
   - Public/private preference
3. Bot asks user to confirm.
4. User replies `送出`.
5. Backend creates a generation job.
6. Docker agent generates content.
7. Artifacts are uploaded to Cloudflare R2.
8. Bot returns a viewer URL.

### Flow 3: Review Material

1. Reviewer opens "待審教材" from LINE or landing page.
2. Reviewer claims a task.
3. Reviewer checks one or more dimensions:
   - Factual correctness
   - Official exam scope alignment
   - Question explanation quality
   - Wrong-answer elimination
   - Citation and source quality
   - Slide readability
   - Diagram quality
   - CJK font/layout quality
4. Reviewer submits result:
   - Pass
   - Needs fix
   - Blocked by source issue
5. Material status updates.
6. Reviewer receives public credit after accepted review.

### Flow 4: Publish Reviewed Material

1. Generated artifact reaches human-reviewed status.
2. Maintainer verifies metadata and source links.
3. Material is marked as published.
4. Public index and landing page show it as reviewed.
5. LINE community receives update notification.

## Artifact Storage Model

Final generated content is stored on Cloudflare R2 and served through public URLs such as:

```text
https://pages.projectai.tw/tasks/gen_01KRMMT5ZSYC507Z9R80JT91H6/viewer.html
```

Recommended task prefix:

```text
tasks/{task_id}/
  viewer.html
  course_full.pptx
  course_full.pdf
  slides/course_full.json
  thumbs/course_full-1.jpg
  thumbs/course_full-2.jpg
  reports/qa.json
  reports/references.md
  reports/semantic_validation.json
  review/checklist.json
  metadata.json
```

### Required Metadata

Each generated task should include `metadata.json`.

```json
{
  "task_id": "gen_01KRMMT5ZSYC507Z9R80JT91H6",
  "title": "iPAS AI 應用規劃師初級 L11：人工智慧基礎概論",
  "status": "generated",
  "visibility": "public_review",
  "created_at": "2026-05-21T12:00:00+08:00",
  "updated_at": "2026-05-21T12:30:00+08:00",
  "exam": {
    "name": "iPAS AI 應用規劃師",
    "level": "初級",
    "subject": "L11 人工智慧基礎概論"
  },
  "generator": {
    "pipeline": "course-creator + docker-agent",
    "docker_image": "course-creator:<tag>",
    "course_creator_commit": "<commit>",
    "model": "<model>",
    "prompt_hash": "<hash>"
  },
  "artifacts": {
    "viewer": "viewer.html",
    "pptx": "course_full.pptx",
    "pdf": "course_full.pdf",
    "qa": "reports/qa.json",
    "references": "reports/references.md"
  },
  "review": {
    "state": "unclaimed",
    "reviewers": [],
    "issues": []
  }
}
```

## Review Status Model

The landing page should explain that generated materials are not automatically considered final.

Statuses:

- `generated`: AI-generated draft exists.
- `public_review`: visible to the community, not yet verified.
- `claimed`: reviewer has claimed the material.
- `needs_fix`: reviewer found issues.
- `fixed`: generator or maintainer produced a revised version.
- `human_reviewed`: human reviewer accepted the material.
- `published`: material is listed as stable public content.
- `deprecated`: material is outdated or replaced by a newer version.

Viewer pages should visibly show the current status.

Example labels:

```text
AI generated, not yet human reviewed
Human reviewed by <name>, last updated 2026-05-21
Deprecated: replaced by gen_xxx
```

## Landing Page Goals

### Primary Goal

Convert interested visitors into LINE community members.

### Secondary Goals

- Explain why the project exists.
- Show that generated materials are reviewed before formal publication.
- Recruit reviewers.
- Build trust around source traceability and versioned outputs.
- Let early users understand how to request materials.

## Page Information Architecture

### 1. Hero

Purpose: explain the project in one screen and drive LINE joins.

Suggested copy:

```text
iPAS AI 應用教材共創社群
用 AI agent 快速產生教材，由社群人審把關，公開給準備 iPAS AI 應用規劃師的人使用。
```

Primary CTA:

```text
加入 LINE 社群
```

Secondary CTA:

```text
查看已生成教材
```

### 2. Why This Exists

Key points:

- iPAS AI Application Planner scope spans AI foundations, generative AI, data, ML, deployment, privacy, and governance.
- The exam scope and AI practice evolve quickly.
- Learners need updated, readable Traditional Chinese materials.
- AI can draft quickly, but human review is required for trust.

### 3. How It Works

Show a simple pipeline:

```text
LINE 需求
→ Docker agent 生成
→ R2 viewer 發布
→ 社群認領審稿
→ 修正與版本更新
→ 正式公開
```

This section should be visual, likely a horizontal process diagram.

### 4. What Members Can Do

Cards:

- Learner: use public materials and request topics.
- Reviewer: claim generated lessons and verify correctness.
- Instructor: organize study groups or cohorts.
- Developer: improve the generation and QA pipeline.

### 5. What We Publish

Artifact examples:

- PPTX course slides
- Web viewer
- PDF export
- Question explanations
- Diagrams
- Source references
- QA reports
- Review checklist

### 6. Review Standards

Explain the human review bar.

Checklist categories:

- Official scope alignment
- Concept correctness
- Question explanation quality
- Wrong option analysis
- Source and citation quality
- Slide readability
- Diagram fit and CJK font quality
- Version and status metadata

### 7. Current Focus

Initial scope:

- iPAS AI 應用規劃師初級
- L11 人工智慧基礎概論
- L12 生成式 AI 應用與規劃
- Existing week-based materials from `week01` to `week10`

Future scope:

- 中級 L21 人工智慧技術應用與規劃
- L22 大數據處理分析與應用
- L23 機器學習技術與應用
- Diagnostic quizzes and mock exams

### 8. Join CTA

Repeat LINE CTA.

Suggested copy:

```text
想準備考照、認領審稿、或一起打造開放教材？
加入 LINE，從第一批 iPAS AI 應用教材開始共創。
```

## Landing Page Tone

Use practical, transparent language.

Avoid overclaiming:

- Do not imply official iPAS endorsement.
- Do not claim guaranteed exam passing.
- Do not claim AI-generated content is automatically correct.

Preferred terms:

- `AI 生成草稿`
- `人審把關`
- `來源可追溯`
- `版本可更新`
- `考點導向`
- `公開教材`
- `社群認領`

Avoid:

- `保證考上`
- `官方授權`
- `最完整題庫`
- `不用讀也會過`

## Trust and Compliance Notes

The landing page should include a short disclaimer:

```text
本專案為社群教材共創計畫，非 iPAS 官方網站，也不代表官方立場。教材會盡量引用官方公開資訊與公告試題，但實際考試內容與規範仍以 iPAS 官方公告為準。
```

Copyright and source handling:

- Public official documents may be referenced with URLs.
- Do not copy entire official PDFs into generated pages.
- Prefer excerpt, summary, and citation.
- If official exam questions are used, keep source metadata and review usage policy before commercial publication.

## MVP Scope

### MVP 1: Static Landing Page

Deliverables:

- One-page landing page.
- LINE join CTA.
- Explanation of project workflow.
- Reviewer recruitment copy.
- Example artifact URL.
- Basic FAQ.

Success metric:

- People click LINE CTA.
- At least 20 community members join.
- At least 5 people volunteer as reviewers.

### MVP 2: Public Material Index

Deliverables:

- List generated materials from static metadata.
- Show status labels.
- Link to viewer pages.
- Link to review checklist.

Success metric:

- At least 3 generated materials receive human review.
- Reviewers can understand what to check without direct maintainer guidance.

### MVP 3: LINE-Driven Task Intake

Deliverables:

- LINE bot collects generation request.
- Bot asks for confirmation.
- Backend creates task.
- Generated R2 viewer URL is returned to LINE.

Success metric:

- 10 successful requests from non-developer users.
- Median user can submit a task without GitHub or CLI knowledge.

## Suggested Tech Stack

Initial landing page:

- Static site.
- HTML/CSS or Astro/Next.js, depending on deployment preference.
- Cloudflare Pages recommended for simple hosting.

Backend later:

- LINE Messaging API
- Job queue
- Docker runner
- Cloudflare R2 for artifacts
- D1 / Postgres / Supabase for task metadata and review state

## Initial Site Map

```text
/
  Landing page

/materials/
  Public material index

/materials/{slug}/
  Published material detail page

/tasks/{task_id}/
  Generated task detail page or redirect to R2 viewer

/review/
  Reviewer guide

/faq/
  FAQ and disclaimer
```

## FAQ Draft

### Is this official iPAS material?

No. This is a community project. Official exam information should always be checked on the iPAS website.

### Are the materials AI-generated?

Drafts are generated by AI agents. Materials intended for stable publication should pass human review.

### Can I request a custom lesson?

The planned LINE workflow will allow requests such as level, subject, topic, page count, and purpose.

### Can I help review?

Yes. Reviewers can claim generated materials and check correctness, exam alignment, explanations, citations, and slide quality.

### Where are generated files stored?

Generated artifacts are stored on Cloudflare R2 and served through viewer URLs.

## Open Questions

- What is the exact LINE join URL?
- Should the first landing page collect email in addition to LINE?
- Will materials be fully public by default, or public only after review?
- What license should community-reviewed materials use?
- How should reviewer credit be displayed?
- What commercial tier should exist, if any, before the first cohort?
- What official iPAS content usage policy must be followed before monetization?

## Recommended Next Steps

1. Build static landing page with LINE CTA.
2. Publish the first generated sample artifact.
3. Create reviewer checklist template.
4. Add public material status labels.
5. Recruit the first 5 reviewers through LINE.
6. Run one full cycle: request, generate, review, fix, publish.
