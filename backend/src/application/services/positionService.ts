import { Application } from '../../domain/models/Application';
import { Position } from '../../domain/models/Position';

interface CandidateWithStageAndScore {
    candidateId: number;
    fullName: string;
    currentInterviewStep: string;
    averageScore: number;
}

/**
 * Calculate average score from interviews, treating null as 0
 * @param interviews - Array of interview objects with scores
 * @returns Average score rounded to 2 decimal places
 */
const calculateAverageScore = (interviews: any[]): number => {
    const scores = interviews
        .map((interview: any) => interview.score ?? 0)
        .filter((score: number) => score !== null);
    
    const averageScore = scores.length > 0 
        ? scores.reduce((sum: number, score: number) => sum + score, 0) / scores.length
        : 0;

    return Math.round(averageScore * 100) / 100; // Round to 2 decimal places
};

/**
 * Get all candidates for a specific position with their current stage and average score
 * @param positionId - The ID of the position
 * @returns Array of candidates with their information
 */
export const getCandidatesByPosition = async (positionId: number): Promise<CandidateWithStageAndScore[]> => {
    // Fetch all applications for the given position using domain model
    const applications = await Application.findByPositionWithDetails(positionId);

    // Map the applications to the desired response format
    const candidates: CandidateWithStageAndScore[] = applications.map((application: any) => {
        return {
            candidateId: application.candidate.id,
            fullName: `${application.candidate.firstName} ${application.candidate.lastName}`,
            currentInterviewStep: application.interviewStep.name,
            averageScore: calculateAverageScore(application.interviews)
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
    const position = await Position.findOne(positionId);
    return position !== null;
};
