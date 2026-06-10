const express = require('express');
const cors = require('cors');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

const app = express();

// Supabase connection
const SUPABASE_URL = 'https://xqmgyarsntyqiofzlqnu.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhxbWd5YXJzbnR5cWlvZnpscW51Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEwODEzNzEsImV4cCI6MjA5NjY1NzM3MX0.LCjZUsvZEDNSvUsiKxa_0I_zMq1U5AfSqGn_w1qQdsc';
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ========== API ROUTES ==========

// GET all leads
app.get('/api/leads', async (req, res) => {
    const { data, error } = await supabase
        .from('leads')
        .select('*');
    if (error) return res.status(500).json({ message: error.message });
    res.json(data || []);
});
// POST - Add new lead
app.post('/api/leads', async (req, res) => {
    const { data, error } = await supabase
        .from('leads')
        .insert([req.body])
        .select();
    if (error) return res.status(400).json({ message: error.message });
    res.status(201).json(data[0]);
});

// PUT - Update lead
app.put('/api/leads/:id', async (req, res) => {
    const { data, error } = await supabase
        .from('leads')
        .update(req.body)
        .eq('id', req.params.id)
        .select();
    if (error) return res.status(400).json({ message: error.message });
    res.json(data[0]);
});

// DELETE - Delete lead
app.delete('/api/leads/:id', async (req, res) => {
    const { error } = await supabase
        .from('leads')
        .delete()
        .eq('id', req.params.id);
    if (error) return res.status(400).json({ message: error.message });
    res.json({ message: 'Lead deleted' });
});

// Serve frontend
app.get('/{*path}', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});