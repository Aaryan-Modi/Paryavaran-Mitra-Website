-- ============================================================
-- Combine Publication Types:
--   - Update 'newsletter' -> 'magazine'
--   - Update 'archive' -> 'book'
--   - Update check constraint
-- ============================================================

-- 1. Update existing types to combined categories
UPDATE publications SET type = 'magazine' WHERE type = 'newsletter';
UPDATE publications SET type = 'book' WHERE type = 'archive';

-- 2. Drop the old constraint if it exists (automatically named publications_type_check by default)
ALTER TABLE publications DROP CONSTRAINT IF EXISTS publications_type_check;

-- 3. Add the new constraint allowing only 'magazine' and 'book'
ALTER TABLE publications ADD CONSTRAINT publications_type_check CHECK (type IN ('magazine', 'book'));
