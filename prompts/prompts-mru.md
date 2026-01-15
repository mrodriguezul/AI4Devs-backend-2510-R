# Prompts

Update the backend project

## Prompt 1

You are an expert backend developer with high experience using NodeJS, TypeScript, Prisma ORM, and DDD.

I need to add two new endpoints to the backend. I will give more details later after the project is running.

Firstly, I need to prepare the project, run the dependencies, prepare the existing database (based on prisma schema and seed.ts to preload the database), and make sure it is ready to add the new required functionality.

Consideration: For the PostgreSQL database container, you probably need to configure a different port to connect to the backend. Sometimes we get an issue because with another PostgreSQL instance installed on the computer.

## Prompt 2

It works. Now I need to add the following two endpoints, which allow for manipulating the candidates list in an application using an interface like Kanban.

1) GET /positions/:id/candidates
This endpoint retrieves all candidates in the process for a given position, i.e., all applications for a specific position ID. It must provide the following basic information:

Candidate's full name (from the candidate table).

current_interview_step: the stage of the process the candidate is in (from the application table).

The candidate's average score. Remember that each interview the candidate completes has a score.

2) PUT /candidates/:id/stage
This endpoint will update the stage of the moved candidate. It allows you to modify the current stage of the interview process a specific candidate is in.

Use the project structure, follow the existing code, and use the good practice of SOLID and DRY to create these new endpoints.

Do it step by step. When you complete one, let me know to test it. Wait until I tell you to continue.

Ask me questions if you have any doubts.

Do you understand?

## Prompt 3

## Prompt 4
