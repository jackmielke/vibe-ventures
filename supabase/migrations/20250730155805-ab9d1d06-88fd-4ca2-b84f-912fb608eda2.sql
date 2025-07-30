-- Remove "Mate on horses" from experiences array in communities table
UPDATE communities 
SET experiences = array_remove(experiences, 'Mate on horses')
WHERE 'Mate on horses' = ANY(experiences);