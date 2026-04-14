SELECT date, "singleOccupancy", "doubleOccupancy"
FROM room_pricing
WHERE EXTRACT(HOUR FROM date) = 0
ORDER BY date ASC
LIMIT 10;

SELECT MIN(date) as earliest, MAX(date) as latest FROM room_pricing WHERE EXTRACT(HOUR FROM date) = 0;
SELECT MIN(date) as earliest, MAX(date) as latest FROM room_pricing WHERE EXTRACT(HOUR FROM date) = 22;
