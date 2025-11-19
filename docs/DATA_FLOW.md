# EduScale Engine Data Flow

1. **Upload**
   - Users drop `.csv`, `.xlsx`, `.md`, or `.docx` files through the Overview page.
   - Files are persisted under `data/raw/` with timestamped names for full traceability.
   - Each upload is logged to `data/logs/ingest.log`.

2. **PII Masking & Normalisation**
   - Emails, phone numbers, and personal names are replaced with `[REDACTED]` before any further storage.
   - Cleaned tabular data lives in `data/normalized/`, while transcripts are stored as masked `.txt` files.

3. **Analytics Preparation**
   - Numeric columns feed the analytics service, which computes mean/median/std/min/max per dataset.
   - Qualitative text is summarised via the LLM integration (self-hosted recommended) and cached.
   - Outputs are written to `data/analytics/metrics/` and `data/analytics/themes/` for fast reuse.

4. **Dashboard Delivery**
   - Frontend pages call `/analytics/*` and `/schools/*` endpoints for charts, trends, and comparison views.
   - When no custom data exists, curated demo records keep dashboards meaningful for live demos.

## GDPR & Security Notes

- All processing is local-first: no personal data leaves the deployment environment unless EU-hosted AI APIs are explicitly configured.
- Masking happens **prior** to storing normalized copies, preventing raw PII from entering analytic stores.
- Dataset provenance and masking status are documented in ingestion logs, enabling quick compliance audits.

