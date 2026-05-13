# API Contracts

This directory contains the API contracts for the teacher dashboard functionality.

## Available Contracts

- `teacher-api-contract.yaml`: OpenAPI specification for the teacher dashboard API endpoints

## Contract Details

The teacher dashboard API includes endpoints for:

- Dashboard overview data
- Student management (listing, creating, updating)
- Student detail retrieval
- Analytics data retrieval
- Exercise management (creating, listing)
- Struggle alert management

All endpoints follow REST conventions and return JSON responses. Authentication is required for all endpoints using the teacher's session token.