-- Delete old imported records stored at 22:00 UTC (timezone offset artifacts)
-- Admin-set prices at 00:00 UTC are the correct ones
DELETE FROM room_pricing WHERE EXTRACT(HOUR FROM date) = 22;

-- Verify result
SELECT 
  EXTRACT(HOUR FROM date) as hour,
  COUNT(*) as count
FROM room_pricing
GROUP BY EXTRACT(HOUR FROM date)
ORDER BY hour;

SELECT MIN(date) as earliest, MAX(date) as latest, COUNT(*) as total FROM room_pricing;
