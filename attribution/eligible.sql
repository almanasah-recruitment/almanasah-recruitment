-- Private review only. Google Ads delivery must be configured separately.
-- Never upload UTM-only, unconfirmed or aggregated BRAID entries as GCLIDs.
SELECT click_id AS "Google Click ID",
  'MNSA WhatsApp Received' AS "Conversion Name",
  strftime('%Y-%m-%d %H:%M:%S',received_at,'unixepoch') || '+00:00' AS "Conversion Time",
  'mnsa-' || ref AS "Order ID"
FROM requests
WHERE kind='gclid' AND received_at IS NOT NULL
 AND created_at > unixepoch()-2592000
ORDER BY received_at;
