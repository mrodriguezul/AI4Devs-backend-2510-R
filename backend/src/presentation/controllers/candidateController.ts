import { Request, Response } from 'express';
import { addCandidate, findCandidateById, updateCandidateStage } from '../../application/services/candidateService';

export const addCandidateController = async (req: Request, res: Response) => {
    try {
        const candidateData = req.body;
        const candidate = await addCandidate(candidateData);
        res.status(201).json({ message: 'Candidate added successfully', data: candidate });
    } catch (error: unknown) {
        if (error instanceof Error) {
            res.status(400).json({ message: 'Error adding candidate', error: error.message });
        } else {
            res.status(400).json({ message: 'Error adding candidate', error: 'Unknown error' });
        }
    }
};

export const getCandidateById = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({ error: 'Invalid ID format' });
        }
        const candidate = await findCandidateById(id);
        if (!candidate) {
            return res.status(404).json({ error: 'Candidate not found' });
        }
        res.json(candidate);
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

/**
 * Controller to update a candidate's current interview stage
 * PUT /candidates/:id/stage
 */
export const updateCandidateStageController = async (req: Request, res: Response) => {
    try {
        const candidateId = parseInt(req.params.id);
        const { currentInterviewStep } = req.body;

        // Validate candidate ID format
        if (isNaN(candidateId)) {
            return res.status(400).json({
                error: 'Invalid candidate ID format',
                message: 'Candidate ID must be a valid number'
            });
        }

        // Validate request body
        if (!currentInterviewStep || isNaN(parseInt(currentInterviewStep))) {
            return res.status(400).json({
                error: 'Invalid request body',
                message: 'currentInterviewStep is required and must be a valid number'
            });
        }

        const newInterviewStepId = parseInt(currentInterviewStep);

        // Update the candidate's stage
        const updatedApplication = await updateCandidateStage(candidateId, newInterviewStepId);

        res.status(200).json({
            message: 'Candidate stage updated successfully',
            data: {
                candidateId: updatedApplication?.candidate.id,
                candidateName: `${updatedApplication?.candidate.firstName} ${updatedApplication?.candidate.lastName}`,
                positionTitle: updatedApplication?.position.title,
                previousStep: updatedApplication?.currentInterviewStep,
                newStep: updatedApplication?.interviewStep.name,
                updatedAt: new Date().toISOString()
            }
        });
    } catch (error) {
        console.error('Error updating candidate stage:', error);
        
        if (error instanceof Error) {
            // Handle specific error messages
            if (error.message === 'Candidate not found') {
                return res.status(404).json({
                    error: 'Candidate not found',
                    message: `Candidate with ID ${req.params.id} does not exist`
                });
            }
            if (error.message === 'Interview step not found') {
                return res.status(404).json({
                    error: 'Interview step not found',
                    message: 'The specified interview step does not exist'
                });
            }
            if (error.message === 'No applications found for this candidate') {
                return res.status(404).json({
                    error: 'No applications found',
                    message: 'This candidate has no active applications'
                });
            }
        }

        res.status(500).json({
            error: 'Internal Server Error',
            message: 'An error occurred while updating the candidate stage'
        });
    }
};

export { addCandidate };