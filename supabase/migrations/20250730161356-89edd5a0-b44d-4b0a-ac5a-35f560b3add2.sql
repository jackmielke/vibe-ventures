-- Remove the duplicate Vibe Code Residency community (keeping the one that has applications linked to it)
DELETE FROM communities 
WHERE name = 'Vibe Code Residency' 
AND id = '36b4185e-405b-42cb-a794-289915f4ea0a';