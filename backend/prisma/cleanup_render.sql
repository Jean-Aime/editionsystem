-- Remove test resorts and their related data, keep only Gorillas-nest
DELETE FROM booking_rooms WHERE "bookingId" IN (
  SELECT id FROM bookings WHERE "resortId" IN (
    SELECT id FROM resorts WHERE slug IN ('palmilla-mexico','reethi-rah-maldives','skojet-resort')
  )
);
DELETE FROM payments WHERE "bookingId" IN (
  SELECT id FROM bookings WHERE "resortId" IN (
    SELECT id FROM resorts WHERE slug IN ('palmilla-mexico','reethi-rah-maldives','skojet-resort')
  )
);
DELETE FROM bookings WHERE "resortId" IN (
  SELECT id FROM resorts WHERE slug IN ('palmilla-mexico','reethi-rah-maldives','skojet-resort')
);
DELETE FROM resorts WHERE slug IN ('palmilla-mexico','reethi-rah-maldives','skojet-resort');
