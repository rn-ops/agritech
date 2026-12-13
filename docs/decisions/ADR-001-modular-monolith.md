# ADR-001: Modular monolith

- **Status:** Accepted
- **Date:** 2026-12-13

## Context

Agritech needs a clear separation between its React client and API while its feature set and operating needs are still evolving. Starting with distributed services would add deployment, networking, and operational overhead before independent scaling or ownership boundaries are established.

## Decision

Build a modular monolith: one Express/Node.js API process organized into domain modules and one React client. Use MongoDB with Mongoose. Keep HTTP routes and controllers separate from business services and persistence models. Communicate from client to server using a versioned REST API under `/api/v1`.

## Consequences

- Domain code can be developed and tested in focused modules while sharing a deployment and persistence boundary.
- Local development and deployment remain simpler than a distributed service architecture.
- Modules must maintain clear interfaces and avoid tightly coupling unrelated domains.
- If independent scaling or deployment becomes necessary, a well-isolated module can be extracted later at an explicit cost.
- The client and API remain separate workspaces and may be deployed independently.
