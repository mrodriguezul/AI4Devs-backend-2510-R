import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

interface CandidateWithStageAndScore {
    candidateId: number;
    fullName: string;
    currentInterviewStep: string;
    averageScore: number;
}

/**
 * Get all candidates for a specific position with their current stage and average score
 * @param positionId - The ID of the position
 * @returns Array of candidates with their information
 */
export const getCandidatesByPosition = async (positionId: number): Promise<CandidateWithStageAndScore[]> => {
    // Fetch all applications for the given position, including candidate and interview data
    const applications = await prisma.application.findMany({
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

    // Map the applications to the desired response format
    const candidates: CandidateWithStageAndScore[] = applications.map((application: any) => {
        // Calculate average score from all interviews
        const scores = application.interviews
            .map((interview: any) => interview.score ?? 0) // Treat null as 0
            .filter((score: number) => score !== null);
        
        const averageScore = scores.length > 0 
            ? scores.reduce((sum: number, score: number) => sum + score, 0) / scores.length
            : 0;

        return {
            candidateId: application.candidate.id,
            fullName: `${application.candidate.firstName} ${application.candidate.lastName}`,
            currentInterviewStep: application.interviewStep.name,
            averageScore: Math.round(averageScore * 100) / 100 // Round to 2 decimal places
        };
    });

    return candidates;
};

/**
 * Verify if a position exists
 * @param positionId - The ID of the position to verify
 * @returns true if the position exists, false otherwise
 */
export const verifyPositionExists = async (positionId: number): Promise<boolean> => {
    const position = await prisma.position.findUnique({
        where: { id: positionId }
    });
    return position !== null;
};
