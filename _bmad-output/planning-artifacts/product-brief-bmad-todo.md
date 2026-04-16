---
title: "Product Brief: bmad-todo"
status: "complete"
created: "2026-04-16"
updated: "2026-04-16"
inputs: [docs/PRD.md, docs/TASK.md]
---

# Product Brief: bmad-todo

## Executive Summary

bmad-todo is a minimalist full-stack Todo application designed for productivity enthusiasts who are tired of bloated task managers. It provides exactly four actions — create, view, complete, and delete tasks — with zero onboarding, instant responsiveness, and a polished experience across desktop and mobile.

The application pairs a React frontend with an Express API backend and SQLite persistence, delivering a clean architecture that prioritizes simplicity, performance, and maintainability. The first version intentionally excludes accounts, collaboration, priorities, and deadlines to stay focused on doing the fundamentals exceptionally well.

bmad-todo is a demonstration of what disciplined product thinking looks like: a complete, usable product delivered at deliberately minimal scope with full test coverage, containerized deployment, and a codebase any developer can understand in minutes.

## The Problem

Productivity enthusiasts adopt task management tools hoping for clarity, but most tools quickly become sources of friction themselves. Feature-heavy apps like Todoist, Notion, and Microsoft To-Do offer powerful capabilities, but that power comes with cognitive overhead — settings to configure, views to choose, labels to organize, integrations to manage.

For many users, the result is ironic: the tool meant to reduce mental load adds to it. They stop using the app, fall back to sticky notes or plain text files, and lose the benefits of persistent, cross-session task tracking.

The core need is not another feature. It is a task manager that does less, deliberately and well.

## The Solution

bmad-todo provides a single-screen interface where users see their tasks immediately on load and can add, complete, or remove them without any learning curve. Completed tasks are visually distinguished. Loading, empty, and error states are handled gracefully. Every interaction feels instantaneous.

The backend exposes a small REST API for CRUD operations, ensuring data persists reliably across sessions. The architecture is deliberately simple — React, Express, SQLite — making the entire system easy to understand, deploy, and extend.

## What Makes This Different

bmad-todo's differentiator is restraint. While competitors compete on feature count, bmad-todo competes on the absence of everything unnecessary. There are no accounts, no sharing, no priorities, no deadlines, no notifications. Just tasks, their status, and a clean interface.

This is not a limitation — it is a design philosophy. A user should be able to open the app and be productive within seconds, every time.

## Who This Serves

**Primary users:** Productivity enthusiasts who value simplicity and speed. They have tried heavier tools and found them excessive for day-to-day personal task capture. They want a digital equivalent of a clean notepad — always ready, never in the way.

These users care about polish and reliability. They notice when an interaction feels sluggish, when empty states are unhandled, or when the UI shifts during loading. They appreciate craft in software.

## Success Criteria

- A user can create, view, complete, and delete todos without any guidance or instruction
- All interactions feel instantaneous under normal conditions (< 200ms perceived latency)
- Data persists reliably across browser refreshes and sessions
- The interface works cleanly on both desktop and mobile viewports
- The application runs successfully via `docker-compose up` with zero manual configuration
- Minimum 70% meaningful test coverage across unit, integration, and E2E tests
- Zero critical WCAG AA accessibility violations

## Scope

**In scope (v1):**
- Single-page task list with create, complete, and delete actions
- REST API with full CRUD support
- SQLite database for persistence
- Responsive design (desktop + mobile)
- Loading, empty, and error states
- Search or filtering of tasks
- Drag-and-drop reordering
- Dark mode
- Dockerized deployment with docker-compose
- Comprehensive test suite (unit, integration, E2E)

**Out of scope (v1):**
- User accounts and authentication
- Multi-user support or collaboration
- Task priorities, deadlines, or due dates
- Categories, labels, or tags
- Notifications or reminders

## Vision

If bmad-todo succeeds as a foundation, it becomes a platform for exploring how far intentional minimalism can go in productivity software. Future iterations could introduce optional layers — authentication, filtering, simple prioritization — but each addition would need to prove it earns its complexity. The guiding principle remains: every feature must justify the cognitive cost it adds.
