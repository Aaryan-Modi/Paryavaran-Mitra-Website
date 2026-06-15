-- ============================================================
-- Convert Google Drive Links:
--   - Change '/preview' to '/view' in publications.pdf_url
-- ============================================================

UPDATE publications
SET pdf_url = REPLACE(pdf_url, '/preview', '/view')
WHERE pdf_url LIKE '%/preview%';
