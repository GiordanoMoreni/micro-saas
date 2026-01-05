-- Migration: Add log_date and unique constraint for daily logs

-- Add log_date column (defaults to current date)
ALTER TABLE logs ADD COLUMN IF NOT EXISTS log_date DATE DEFAULT CURRENT_DATE;

-- Update existing rows to use created_at date
UPDATE logs SET log_date = DATE(created_at) WHERE log_date IS NULL;

-- Make log_date NOT NULL after updating existing rows
ALTER TABLE logs ALTER COLUMN log_date SET NOT NULL;
ALTER TABLE logs ALTER COLUMN log_date SET DEFAULT CURRENT_DATE;

-- Create unique index to prevent duplicate logs per day per goal
CREATE UNIQUE INDEX IF NOT EXISTS logs_goal_id_log_date_unique_idx 
ON logs(goal_id, log_date);

-- Index for efficient date queries
CREATE INDEX IF NOT EXISTS logs_log_date_idx ON logs(log_date DESC);

