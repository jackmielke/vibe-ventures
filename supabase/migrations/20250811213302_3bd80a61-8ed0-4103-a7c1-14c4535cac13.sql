-- Add new columns to applications table for housing preference and DevConnect attendance
ALTER TABLE applications 
ADD COLUMN want_house_accommodation boolean DEFAULT false,
ADD COLUMN planning_dev_connect boolean DEFAULT false;