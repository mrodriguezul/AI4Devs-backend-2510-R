import { Request, Response } from 'express';
import { getCandidatesByPosition, verifyPositionExists } from '../../application/services/positionService';

/**
 * Controller to get all candidates for a specific position
 * GET /positions/:id/candidates
 */
export const getCandidatesByPositionController = async (req: Request, res: Response) => {
    try {
        const positionId = parseInt(req.params.id);
        
        // Validate ID format
        if (isNaN(positionId)) {
            return res.status(400).json({ 
                error: 'Invalid position ID format',
                message: 'Position ID must be a valid number'
            });
        }

        // Verify position exists
        const positionExists = await verifyPositionExists(positionId);
        if (!positionExists) {
            return res.status(404).json({ 
                error: 'Position not found',
                message: `Position with ID ${positionId} does not exist`
            });
        }

        // Get candidates for the position
        const candidates = await getCandidatesByPosition(positionId);
        
        res.status(200).json({
            positionId,
            totalCandidates: candidates.length,
            candidates
        });
    } catch (error) {
        console.error('Error fetching candidates for position:', error);
        res.status(500).json({ 
            error: 'Internal Server Error',
            message: 'An error occurred while fetching candidates'
        });
    }
};
