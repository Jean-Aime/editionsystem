SELECT name, "isActive", "basePrice" FROM rooms;
SELECT COUNT(*) as pricing_records FROM room_pricing;
SELECT date, "singleOccupancy", "doubleOccupancy" FROM room_pricing ORDER BY date LIMIT 5;
