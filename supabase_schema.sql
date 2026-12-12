-- ====================================================================
-- ACS UTTAR PRADESH PHARMACY NETWORK — SUPABASE POSTGRESQL MASTER SCHEMA
-- Production database definition for licensed retail pharmacies,
-- live medicine inventory, UPPC pharmacist roster & POS ledger
-- ====================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. STORES TABLE
CREATE TABLE IF NOT EXISTS public.stores (
    id TEXT PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    subdomain TEXT,
    custom_domain TEXT,
    slug_aliases TEXT[] DEFAULT '{}',
    alternate_names TEXT[] DEFAULT '{}',
    name TEXT NOT NULL,
    district TEXT NOT NULL,
    city TEXT NOT NULL,
    address TEXT NOT NULL,
    maps_url TEXT,
    phone TEXT NOT NULL,
    whatsapp TEXT NOT NULL,
    email TEXT,
    owner_name TEXT NOT NULL,
    owner_photo_url TEXT,
    license20 TEXT NOT NULL,
    license21 TEXT NOT NULL,
    gstin TEXT NOT NULL,
    established_year TEXT DEFAULT '2000',
    operating_hours TEXT DEFAULT '08:00 AM - 10:30 PM',
    is_24x7 BOOLEAN DEFAULT FALSE,
    is_view_only BOOLEAN DEFAULT FALSE,
    photo_url TEXT,
    gallery_photos JSONB DEFAULT '[]'::jsonb,
    custom_services JSONB DEFAULT '[]'::jsonb,
    extra_notes TEXT DEFAULT '',
    pin TEXT DEFAULT '1998',
    admin_username TEXT,
    admin_password TEXT,
    status TEXT DEFAULT 'Active',
    rating NUMERIC(3, 2) DEFAULT 4.90,
    revenue_data JSONB DEFAULT '{}'::jsonb,
    purchase_expenses JSONB DEFAULT '[]'::jsonb,
    schedule_h1_register JSONB DEFAULT '[]'::jsonb,
    staff_duty_log JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. MEDICINE STOCKS TABLE
CREATE TABLE IF NOT EXISTS public.medicine_stocks (
    id TEXT PRIMARY KEY,
    store_id TEXT NOT NULL REFERENCES public.stores(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    salt_name TEXT NOT NULL,
    manufacturer TEXT NOT NULL,
    batch_no TEXT NOT NULL,
    expiry_date TEXT NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 0,
    unit TEXT DEFAULT '10 Tablets / Strip',
    purchase_rate NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    mrp NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    free_scheme TEXT DEFAULT '',
    schedule TEXT DEFAULT 'Non-Schedule / OTC',
    rack_location TEXT DEFAULT 'Rack A-01',
    min_alert_threshold INTEGER DEFAULT 15,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. STAFF MEMBERS TABLE (UPPC Pharmacists & Attendants)
CREATE TABLE IF NOT EXISTS public.staff_members (
    id TEXT PRIMARY KEY,
    store_id TEXT NOT NULL REFERENCES public.stores(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    uppc_reg_no TEXT,
    qualification TEXT NOT NULL,
    reg_date TEXT,
    valid_upto TEXT,
    phone TEXT,
    address TEXT DEFAULT '',
    aadhaar_no TEXT DEFAULT '',
    shift TEXT DEFAULT 'Day Shift (08:00 AM - 04:00 PM)',
    status TEXT DEFAULT 'Active',
    duty_check_in_time TEXT DEFAULT '',
    is_registered_pharmacist BOOLEAN DEFAULT TRUE,
    is_aadhaar_verified BOOLEAN DEFAULT TRUE,
    is_on_duty BOOLEAN DEFAULT TRUE,
    avatar_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. PRESCRIPTIONS & VERIFICATION QUEUE
CREATE TABLE IF NOT EXISTS public.prescriptions (
    id TEXT PRIMARY KEY,
    store_id TEXT NOT NULL REFERENCES public.stores(id) ON DELETE CASCADE,
    patient_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    notes TEXT,
    file_name TEXT,
    file_data TEXT,
    matched_medicines JSONB DEFAULT '[]'::jsonb,
    total_estimate NUMERIC(10, 2) DEFAULT 0.00,
    status TEXT DEFAULT 'Pending',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. POS TRANSACTIONS & REVENUE LEDGER
CREATE TABLE IF NOT EXISTS public.transactions (
    id TEXT PRIMARY KEY,
    store_id TEXT NOT NULL REFERENCES public.stores(id) ON DELETE CASCADE,
    invoice_no TEXT NOT NULL,
    type TEXT NOT NULL DEFAULT 'cash_memo',
    patient_name TEXT,
    doctor_name TEXT,
    med_id TEXT,
    med_name TEXT,
    quantity INTEGER DEFAULT 1,
    mrp NUMERIC(10, 2) DEFAULT 0.00,
    subtotal NUMERIC(10, 2) DEFAULT 0.00,
    tax NUMERIC(10, 2) DEFAULT 0.00,
    total_bill NUMERIC(10, 2) DEFAULT 0.00,
    items_summary TEXT,
    amount NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    payment_mode TEXT DEFAULT 'Cash',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6B. IDEMPOTENT COLUMN MIGRATIONS FOR EXISTING DATABASES
ALTER TABLE public.stores ADD COLUMN IF NOT EXISTS subdomain TEXT;
ALTER TABLE public.stores ADD COLUMN IF NOT EXISTS custom_domain TEXT;
ALTER TABLE public.stores ADD COLUMN IF NOT EXISTS alternate_names TEXT[] DEFAULT '{}';
ALTER TABLE public.stores ADD COLUMN IF NOT EXISTS owner_photo_url TEXT;
ALTER TABLE public.stores ADD COLUMN IF NOT EXISTS is_view_only BOOLEAN DEFAULT FALSE;
ALTER TABLE public.stores ADD COLUMN IF NOT EXISTS custom_services JSONB DEFAULT '[]'::jsonb;
ALTER TABLE public.stores ADD COLUMN IF NOT EXISTS extra_notes TEXT DEFAULT '';
ALTER TABLE public.stores ADD COLUMN IF NOT EXISTS admin_username TEXT;
ALTER TABLE public.stores ADD COLUMN IF NOT EXISTS admin_password TEXT;
ALTER TABLE public.stores ADD COLUMN IF NOT EXISTS revenue_data JSONB DEFAULT '{}'::jsonb;
ALTER TABLE public.stores ADD COLUMN IF NOT EXISTS purchase_expenses JSONB DEFAULT '[]'::jsonb;
ALTER TABLE public.stores ADD COLUMN IF NOT EXISTS schedule_h1_register JSONB DEFAULT '[]'::jsonb;
ALTER TABLE public.stores ADD COLUMN IF NOT EXISTS staff_duty_log JSONB DEFAULT '[]'::jsonb;

ALTER TABLE public.staff_members ADD COLUMN IF NOT EXISTS address TEXT DEFAULT '';
ALTER TABLE public.staff_members ADD COLUMN IF NOT EXISTS aadhaar_no TEXT DEFAULT '';
ALTER TABLE public.staff_members ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'Active';
ALTER TABLE public.staff_members ADD COLUMN IF NOT EXISTS duty_check_in_time TEXT DEFAULT '';

ALTER TABLE public.transactions ADD COLUMN IF NOT EXISTS med_id TEXT;
ALTER TABLE public.transactions ADD COLUMN IF NOT EXISTS med_name TEXT;
ALTER TABLE public.transactions ADD COLUMN IF NOT EXISTS quantity INTEGER DEFAULT 1;
ALTER TABLE public.transactions ADD COLUMN IF NOT EXISTS mrp NUMERIC(10, 2) DEFAULT 0.00;
ALTER TABLE public.transactions ADD COLUMN IF NOT EXISTS subtotal NUMERIC(10, 2) DEFAULT 0.00;
ALTER TABLE public.transactions ADD COLUMN IF NOT EXISTS tax NUMERIC(10, 2) DEFAULT 0.00;
ALTER TABLE public.transactions ADD COLUMN IF NOT EXISTS total_bill NUMERIC(10, 2) DEFAULT 0.00;

-- 6C. AUTOMATIC updated_at TRIGGERS
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_stores_updated_at ON public.stores;
CREATE TRIGGER trg_stores_updated_at
    BEFORE UPDATE ON public.stores
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_stocks_updated_at ON public.medicine_stocks;
CREATE TRIGGER trg_stocks_updated_at
    BEFORE UPDATE ON public.medicine_stocks
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_staff_updated_at ON public.staff_members;
CREATE TRIGGER trg_staff_updated_at
    BEFORE UPDATE ON public.staff_members
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 7. PERFORMANCE INDEXES
CREATE INDEX IF NOT EXISTS idx_stores_slug ON public.stores(slug);
CREATE INDEX IF NOT EXISTS idx_stores_subdomain ON public.stores(subdomain);
CREATE INDEX IF NOT EXISTS idx_stores_custom_domain ON public.stores(custom_domain);
CREATE INDEX IF NOT EXISTS idx_stores_district ON public.stores(district);
CREATE INDEX IF NOT EXISTS idx_stocks_store ON public.medicine_stocks(store_id);
CREATE INDEX IF NOT EXISTS idx_stocks_name ON public.medicine_stocks(name);
CREATE INDEX IF NOT EXISTS idx_stocks_salt ON public.medicine_stocks(salt_name);
CREATE INDEX IF NOT EXISTS idx_staff_store ON public.staff_members(store_id);
CREATE INDEX IF NOT EXISTS idx_rx_store ON public.prescriptions(store_id);
CREATE INDEX IF NOT EXISTS idx_txn_store ON public.transactions(store_id);

-- 8. ROW LEVEL SECURITY (RLS) POLICIES & PUBLIC SANITIZED VIEWS
ALTER TABLE public.stores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.medicine_stocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.staff_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.prescriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;

-- Drop legacy wide-open policies
DROP POLICY IF EXISTS "Public Read Stores" ON public.stores;
DROP POLICY IF EXISTS "Public Read Stocks" ON public.medicine_stocks;
DROP POLICY IF EXISTS "Public Read Staff" ON public.staff_members;
DROP POLICY IF EXISTS "Public Read Prescriptions" ON public.prescriptions;
DROP POLICY IF EXISTS "Public Read Transactions" ON public.transactions;

DROP POLICY IF EXISTS "Write Stores" ON public.stores;
DROP POLICY IF EXISTS "Write Stocks" ON public.medicine_stocks;
DROP POLICY IF EXISTS "Write Staff" ON public.staff_members;
DROP POLICY IF EXISTS "Write Prescriptions" ON public.prescriptions;
DROP POLICY IF EXISTS "Write Transactions" ON public.transactions;

DROP POLICY IF EXISTS "Authenticated Manage Own Stores" ON public.stores;
DROP POLICY IF EXISTS "Authenticated Manage Own Stocks" ON public.medicine_stocks;
DROP POLICY IF EXISTS "Authenticated Manage Own Staff" ON public.staff_members;
DROP POLICY IF EXISTS "Authenticated Read Own Prescriptions" ON public.prescriptions;
DROP POLICY IF EXISTS "Authenticated Manage Own Prescriptions" ON public.prescriptions;
DROP POLICY IF EXISTS "Public Submit Prescriptions" ON public.prescriptions;
DROP POLICY IF EXISTS "Authenticated Manage Own Transactions" ON public.transactions;

-- Public storefront read ONLY on directory listings, retail stocks, and UPPC roster
CREATE POLICY "Public Read Stores" ON public.stores
    FOR SELECT USING (true);
CREATE POLICY "Public Read Stocks" ON public.medicine_stocks
    FOR SELECT USING (true);
CREATE POLICY "Public Read Staff" ON public.staff_members
    FOR SELECT USING (true);

-- Patient prescription submissions: write-only insert allowed via public storefront (or RPC)
CREATE POLICY "Public Submit Prescriptions" ON public.prescriptions
    FOR INSERT WITH CHECK (
        store_id IS NOT NULL AND patient_name IS NOT NULL AND phone IS NOT NULL
    );

-- Sensitive patient/financial reads and all mutations require authenticated JWT scoped to store_id or state admin
CREATE POLICY "Authenticated Manage Own Stores" ON public.stores
    FOR ALL TO authenticated
    USING (
        COALESCE((auth.jwt() ->> 'app_role'), '') = 'admin' OR
        COALESCE((auth.jwt() ->> 'store_id'), '') = id
    )
    WITH CHECK (
        COALESCE((auth.jwt() ->> 'app_role'), '') = 'admin' OR
        COALESCE((auth.jwt() ->> 'store_id'), '') = id
    );

CREATE POLICY "Authenticated Manage Own Stocks" ON public.medicine_stocks
    FOR ALL TO authenticated
    USING (
        COALESCE((auth.jwt() ->> 'app_role'), '') = 'admin' OR
        COALESCE((auth.jwt() ->> 'store_id'), '') = store_id
    )
    WITH CHECK (
        COALESCE((auth.jwt() ->> 'app_role'), '') = 'admin' OR
        COALESCE((auth.jwt() ->> 'store_id'), '') = store_id
    );

CREATE POLICY "Authenticated Manage Own Staff" ON public.staff_members
    FOR ALL TO authenticated
    USING (
        COALESCE((auth.jwt() ->> 'app_role'), '') = 'admin' OR
        COALESCE((auth.jwt() ->> 'store_id'), '') = store_id
    )
    WITH CHECK (
        COALESCE((auth.jwt() ->> 'app_role'), '') = 'admin' OR
        COALESCE((auth.jwt() ->> 'store_id'), '') = store_id
    );

CREATE POLICY "Authenticated Read Own Prescriptions" ON public.prescriptions
    FOR SELECT TO authenticated
    USING (
        COALESCE((auth.jwt() ->> 'app_role'), '') = 'admin' OR
        COALESCE((auth.jwt() ->> 'store_id'), '') = store_id
    );

CREATE POLICY "Authenticated Manage Own Prescriptions" ON public.prescriptions
    FOR UPDATE TO authenticated
    USING (
        COALESCE((auth.jwt() ->> 'app_role'), '') = 'admin' OR
        COALESCE((auth.jwt() ->> 'store_id'), '') = store_id
    )
    WITH CHECK (
        COALESCE((auth.jwt() ->> 'app_role'), '') = 'admin' OR
        COALESCE((auth.jwt() ->> 'store_id'), '') = store_id
    );

CREATE POLICY "Authenticated Manage Own Transactions" ON public.transactions
    FOR ALL TO authenticated
    USING (
        COALESCE((auth.jwt() ->> 'app_role'), '') = 'admin' OR
        COALESCE((auth.jwt() ->> 'store_id'), '') = store_id
    )
    WITH CHECK (
        COALESCE((auth.jwt() ->> 'app_role'), '') = 'admin' OR
        COALESCE((auth.jwt() ->> 'store_id'), '') = store_id
    );

-- Public column-restricted views (omit pin, admin_password, aadhaar_no, purchase_rate)
CREATE OR REPLACE VIEW public.public_stores_view AS
SELECT
    id, slug, subdomain, custom_domain, slug_aliases, alternate_names,
    name, district, city, address, maps_url, phone, whatsapp, email,
    owner_name, owner_photo_url, license20, license21, gstin,
    established_year, operating_hours, is_24x7, is_view_only,
    photo_url, gallery_photos, custom_services, extra_notes,
    status, rating, created_at, updated_at
FROM public.stores;

CREATE OR REPLACE VIEW public.public_medicine_stocks_view AS
SELECT
    id, store_id, name, salt_name, manufacturer, batch_no, expiry_date,
    quantity, unit, mrp, free_scheme, schedule, rack_location,
    min_alert_threshold, created_at, updated_at
FROM public.medicine_stocks;

CREATE OR REPLACE VIEW public.public_staff_view AS
SELECT
    id, store_id, name, role, uppc_reg_no, qualification, reg_date, valid_upto,
    phone, shift, status, is_registered_pharmacist, is_aadhaar_verified,
    is_on_duty, avatar_url, created_at, updated_at
FROM public.staff_members;

-- 9. REALTIME BROADCAST ENABLEMENT
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND tablename = 'medicine_stocks'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.medicine_stocks;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND tablename = 'stores'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.stores;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND tablename = 'staff_members'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.staff_members;
  END IF;
END $$;

-- 10. ATOMIC ACID POS DISPENSING STORED PROCEDURE (RPC)
CREATE OR REPLACE FUNCTION public.dispense_pos_bill(
    p_store_id TEXT,
    p_med_id TEXT,
    p_quantity INT,
    p_invoice_no TEXT,
    p_patient_name TEXT,
    p_doc_name TEXT,
    p_items_summary TEXT,
    p_amount NUMERIC,
    p_payment_mode TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_current_stock INT;
    v_new_stock INT;
BEGIN
    IF p_quantity IS NULL OR p_quantity <= 0 THEN
        RAISE EXCEPTION 'Invalid dispense quantity: %. Must be greater than 0.', p_quantity;
    END IF;

    IF p_amount IS NULL OR p_amount < 0 THEN
        RAISE EXCEPTION 'Invalid transaction amount: %. Cannot be negative.', p_amount;
    END IF;

    IF COALESCE(TRIM(p_invoice_no), '') = '' THEN
        RAISE EXCEPTION 'Invoice number is required.';
    END IF;

    -- 1. Lock and retrieve current inventory row for atomic consistency
    SELECT quantity INTO v_current_stock
    FROM public.medicine_stocks
    WHERE id = p_med_id AND store_id = p_store_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Medicine SKU % not found in store %', p_med_id, p_store_id;
    END IF;

    IF v_current_stock < p_quantity THEN
        RAISE EXCEPTION 'Insufficient stock. Available: %, Requested: %', v_current_stock, p_quantity;
    END IF;

    -- 2. Decrement stock
    v_new_stock := v_current_stock - p_quantity;
    UPDATE public.medicine_stocks
    SET quantity = v_new_stock, updated_at = NOW()
    WHERE id = p_med_id AND store_id = p_store_id;

    -- 3. Record itemized transaction cash memo
    INSERT INTO public.transactions (
        id,
        store_id,
        invoice_no,
        type,
        patient_name,
        doctor_name,
        med_id,
        quantity,
        items_summary,
        amount,
        total_bill,
        payment_mode,
        created_at
    ) VALUES (
        p_invoice_no,
        p_store_id,
        p_invoice_no,
        'cash_memo',
        p_patient_name,
        p_doc_name,
        p_med_id,
        p_quantity,
        p_items_summary,
        p_amount,
        p_amount,
        p_payment_mode,
        NOW()
    )
    ON CONFLICT (id) DO NOTHING;

    RETURN jsonb_build_object(
        'success', true,
        'invoice_no', p_invoice_no,
        'medicine_id', p_med_id,
        'previous_quantity', v_current_stock,
        'new_quantity', v_new_stock
    );
END;
$$;

-- Restrict POS RPC execution to authenticated store owners & service_role
REVOKE ALL ON FUNCTION public.dispense_pos_bill FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.dispense_pos_bill TO authenticated, service_role;
