-- Indexes
CREATE INDEX IF NOT EXISTS idx_properties_location ON properties USING GIST (location);
CREATE INDEX IF NOT EXISTS idx_properties_city ON properties(city);
CREATE INDEX IF NOT EXISTS idx_properties_status ON properties(status);
CREATE INDEX IF NOT EXISTS idx_properties_type ON properties(property_type);
CREATE INDEX IF NOT EXISTS idx_leads_stage ON leads(stage);
CREATE INDEX IF NOT EXISTS idx_leads_assigned_agent ON leads(assigned_agent_id);
CREATE INDEX IF NOT EXISTS idx_leads_source ON leads(source);
CREATE INDEX IF NOT EXISTS idx_whatsapp_lead ON whatsapp_messages(lead_id);
CREATE INDEX IF NOT EXISTS idx_visits_agent ON visits(agent_id);
CREATE INDEX IF NOT EXISTS idx_visits_property ON visits(property_id);

-- Seed default pipeline stages
INSERT INTO pipeline_stages (id, tenant_id, name, sort_order, color) VALUES
  (gen_random_uuid(), 'system', 'New', 1, '#ef4444'),
  (gen_random_uuid(), 'system', 'Contacted', 2, '#f59e0b'),
  (gen_random_uuid(), 'system', 'Site Visit', 3, '#3b82f6'),
  (gen_random_uuid(), 'system', 'Negotiation', 4, '#8b5cf6'),
  (gen_random_uuid(), 'system', 'Closed Won', 5, '#22c55e'),
  (gen_random_uuid(), 'system', 'Closed Lost', 6, '#6b7280')
ON CONFLICT DO NOTHING;