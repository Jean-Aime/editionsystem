SELECT date, "singleOccupancy", "doubleOccupancy", "isBlocked"
FROM room_pricing
ORDER BY date DESC
LIMIT 10;

SELECT 
  EXTRACT(HOUR FROM date) as hour,
  COUNT(*) as count
FROM room_pricing
GROUP BY EXTRACT(HOUR FROM date)
ORDER BY hour;
