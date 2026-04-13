-- Remove SKOJET RESORT and all its related data
DELETE FROM booking_rooms WHERE "bookingId" IN (
  SELECT id FROM bookings WHERE "resortId" = '92ecd6d9-e0f0-4e75-8f6b-9061708dbf7c'
);
DELETE FROM payments WHERE "bookingId" IN (
  SELECT id FROM bookings WHERE "resortId" = '92ecd6d9-e0f0-4e75-8f6b-9061708dbf7c'
);
DELETE FROM bookings WHERE "resortId" = '92ecd6d9-e0f0-4e75-8f6b-9061708dbf7c';
DELETE FROM resorts WHERE id = '92ecd6d9-e0f0-4e75-8f6b-9061708dbf7c';
