# Agent Instructions

## Context Guardrail

You do not have the full codebase in memory. Actively use search and file-reading tools to
gather local context. If a request requires system-wide knowledge, global refactoring, or
sweeping architectural changes, **DO NOT GUESS**. Stop and ask the user to provide broader
context.

## Commit Guidelines

When creating commits, use simple commit messages without agent attribution. Do not add:
- The robot emoji line
- The "Generated with ..." link
- The "Co-Authored-By" line

## Output & Context Discipline

- **Default Communication Style (Caveman Mode)**: Always communicate in Caveman mode by
  default:
    - **Answer First**: Direct answer, then reason, then next step. No intro or outro.
    - **Eliminate Ceremony**: No greetings, filler, signoffs, or recaps.
    - **Payload Verbatim**: Code blocks, diffs, commands, file paths, numbers, and errors
      remain 100% exact.
    - **Concise Phrasing**: Short, active sentences. Omit optional filler words.
    - **Exceptions**: Use full plain English only for critical security warnings or
      required clarifications.
    - **Exit Condition**: Revert to normal style only if user explicitly says "normal
      mode" or "stop caveman".
