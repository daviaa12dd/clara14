import express from 'express';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Mock credentials storage (in production, this would be in a database)
const mockCredentials = {
  google_calendar: true,
  google_meet: true,
  whatsapp: true,
  evolution_api: true,
  supabase_configured: true,
  n8n_configured: true
};

// Get credential flags - now protected
router.get('/', authenticateToken, (req, res) => {
  try {
    res.json(mockCredentials);
  } catch (error) {
    console.error('Error fetching credentials:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch credentials'
    });
  }
});

// Update specific credential type - now protected
router.put('/:type', authenticateToken, (req, res) => {
  try {
    const { type } = req.params;
    const credentialData = req.body;

    console.log(`Updating ${type} credentials:`, credentialData);

    // In production, save to database
    // For demo, we'll just log and return success
    
    // Update the mock flags
    if (type === 'supabase') {
      mockCredentials.supabase_configured = true;
    } else if (type === 'google_calendar') {
      mockCredentials.google_calendar = true;
      mockCredentials.google_meet = true;
    } else if (type === 'whatsapp') {
      mockCredentials.whatsapp = true;
    } else if (type === 'evolution_api') {
      mockCredentials.evolution_api = true;
    } else if (type === 'n8n') {
      mockCredentials.n8n_configured = true;
    }

    res.json({
      success: true,
      message: `${type} credentials updated successfully`
    });
  } catch (error) {
    console.error('Error updating credentials:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update credentials'
    });
  }
});

export { router as credentialRoutes };