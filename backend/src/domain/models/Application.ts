import { PrismaClient } from '@prisma/client';
import { Interview } from './Interview';

const prisma = new PrismaClient();

export class Application {
    id?: number;
    positionId: number;
    candidateId: number;
    applicationDate: Date;
    currentInterviewStep: number;
    notes?: string;
    interviews: Interview[]; // Added this line

    constructor(data: any) {
        this.id = data.id;
        this.positionId = data.positionId;
        this.candidateId = data.candidateId;
        this.applicationDate = new Date(data.applicationDate);
        this.currentInterviewStep = data.currentInterviewStep;
        this.notes = data.notes;
        this.interviews = data.interviews || []; // Added this line
    }

    async save() {
        const applicationData: any = {
            positionId: this.positionId,
            candidateId: this.candidateId,
            applicationDate: this.applicationDate,
            currentInterviewStep: this.currentInterviewStep,
            notes: this.notes,
        };

        if (this.id) {
            return await prisma.application.update({
                where: { id: this.id },
                data: applicationData,
            });
        } else {
            return await prisma.application.create({
                data: applicationData,
            });
        }
    }

    static async findOne(id: number): Promise<Application | null> {
        const data = await prisma.application.findUnique({
            where: { id: id },
        });
        if (!data) return null;
        return new Application(data);
    }

    /**
     * Find all applications for a candidate
     * @param candidateId - The candidate ID
     * @returns Array of applications
     */
    static async findByCandidateId(candidateId: number): Promise<Application[]> {
        const applications = await prisma.application.findMany({
            where: { candidateId: candidateId }
        });
        return applications.map((app: any) => new Application(app));
    }

    /**
     * Get all candidates for a specific position with interview data
     * @param positionId - The position ID
     * @returns Applications with candidate, interview step, and interviews data
     */
    static async findByPositionWithDetails(positionId: number) {
        return await prisma.application.findMany({
            where: {
                positionId: positionId
            },
            include: {
                candidate: true,
                interviewStep: true,
                interviews: {
                    select: {
                        score: true
                    }
                }
            }
        });
    }

    /**
     * Update the interview step for a candidate's application
     * @param candidateId - The candidate ID
     * @param newInterviewStepId - The new interview step ID
     * @returns Updated application with full details
     */
    static async updateCandidateStage(candidateId: number, newInterviewStepId: number) {
        // Update all applications for this candidate
        await prisma.application.updateMany({
            where: { candidateId: candidateId },
            data: { currentInterviewStep: newInterviewStepId }
        });

        // Return the first updated application with full details
        return await prisma.application.findFirst({
            where: { candidateId: candidateId },
            include: {
                candidate: true,
                interviewStep: true,
                position: true
            }
        });
    }
}
