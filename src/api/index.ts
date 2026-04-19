import { Router } from 'express';
import { Mind } from '../mind/index.js';

export function createApiRouter(mind: Mind): Router {
  const router = Router();
  
  // Health check
  router.get('/health', (req, res) => {
    res.json({
      status: 'healthy',
      version: '1.0.0',
      uptime: process.uptime()
    });
  });
  
  // AI Chat
  router.post('/chat', async (req, res) => {
    try {
      const { message, context } = req.body;
      
      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }
      
      const response = await mind.think(message, context);
      
      res.json({ response });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  // Code Analysis
  router.post('/analyze', async (req, res) => {
    try {
      const { code } = req.body;
      
      if (!code) {
        return res.status(400).json({ error: 'Code is required' });
      }
      
      const analysis = await mind.analyze(code);
      
      res.json(analysis);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  // Debug Assistance
  router.post('/debug', async (req, res) => {
    try {
      const { error, stackTrace } = req.body;
      
      if (!error) {
        return res.status(400).json({ error: 'Error is required' });
      }
      
      const debugResult = await mind.debug(error, stackTrace);
      
      res.json(debugResult);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  // Generate Code
  router.post('/generate', async (req, res) => {
    try {
      const { prompt, language, framework } = req.body;
      
      const response = await mind.think(
        `Generate ${language || 'code'}${framework ? ` using ${framework}` : ''}: ${prompt}`,
        { language, framework }
      );
      
      res.json({ code: response });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });
  
  return router;
}
