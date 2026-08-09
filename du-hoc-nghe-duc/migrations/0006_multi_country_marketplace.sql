-- Multi-country marketplace foundation

ALTER TABLE jobs ADD COLUMN destination_country TEXT NOT NULL DEFAULT 'germany';
ALTER TABLE jobs ADD COLUMN destination_city TEXT;

UPDATE jobs
SET destination_city = COALESCE(destination_city, location_germany),
    destination_country = COALESCE(destination_country, 'germany');

CREATE INDEX IF NOT EXISTS idx_jobs_destination_country ON jobs(destination_country);
CREATE INDEX IF NOT EXISTS idx_jobs_marketplace ON jobs(status, destination_country, category);
