/*
  # LUXIWAY E-commerce Platform - Initial Database Schema

  ## Overview
  This migration creates the complete database schema for the LUXIWAY premium concierge platform, including:
  - User authentication and profiles
  - Product catalog (physical and digital)
  - Orders and payments
  - Service packages (CAN 2025 and custom)
  - Price calculations and quotes

  ## New Tables

  ### 1. profiles
  User profile information linked to auth.users
  - `id` (uuid, primary key, references auth.users)
  - `email` (text)
  - `first_name` (text)
  - `last_name` (text)
  - `phone` (text)
  - `preferred_language` (text, default 'fr')
  - `is_admin` (boolean, default false)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 2. products
  Product catalog for digital and physical items
  - `id` (uuid, primary key)
  - `name` (text)
  - `name_en` (text)
  - `description` (text)
  - `description_en` (text)
  - `category` (text) - streaming, gaming, telecom, ecommerce, physical
  - `type` (text) - digital, physical
  - `price` (decimal)
  - `currency` (text, default 'EUR')
  - `stock_quantity` (integer)
  - `image_url` (text)
  - `api_provider` (text) - reloadly, dingconnect, kinguin, cardtonic
  - `external_product_id` (text)
  - `is_active` (boolean, default true)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 3. service_packages
  CAN 2025 and custom service packages
  - `id` (uuid, primary key)
  - `name` (text)
  - `name_en` (text)
  - `description` (text)
  - `description_en` (text)
  - `package_type` (text) - can2025, custom
  - `tier` (text) - basic, premium, vip
  - `price` (decimal)
  - `currency` (text, default 'EUR')
  - `features` (jsonb) - array of features
  - `max_persons` (integer)
  - `duration_days` (integer)
  - `is_active` (boolean, default true)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 4. orders
  Main orders table
  - `id` (uuid, primary key)
  - `user_id` (uuid, references profiles)
  - `order_number` (text, unique)
  - `order_type` (text) - product, service, package
  - `status` (text) - pending, paid, processing, completed, cancelled
  - `subtotal` (decimal)
  - `tax` (decimal)
  - `total` (decimal)
  - `currency` (text, default 'EUR')
  - `payment_method` (text) - stripe, paypal
  - `payment_status` (text) - pending, completed, failed, refunded
  - `payment_intent_id` (text)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 5. order_items
  Individual items in an order
  - `id` (uuid, primary key)
  - `order_id` (uuid, references orders)
  - `product_id` (uuid, references products, nullable)
  - `service_package_id` (uuid, references service_packages, nullable)
  - `quantity` (integer)
  - `unit_price` (decimal)
  - `total_price` (decimal)
  - `digital_code` (text) - for delivered digital products
  - `delivery_status` (text) - pending, delivered, failed
  - `delivered_at` (timestamptz)
  - `created_at` (timestamptz)

  ### 6. quotes
  Price calculator quotes
  - `id` (uuid, primary key)
  - `user_id` (uuid, references profiles, nullable)
  - `quote_number` (text, unique)
  - `items` (jsonb) - array of quote items
  - `subtotal` (decimal)
  - `tax` (decimal)
  - `total` (decimal)
  - `currency` (text, default 'EUR')
  - `customer_name` (text)
  - `customer_email` (text)
  - `customer_phone` (text)
  - `status` (text) - draft, sent, accepted, expired
  - `expires_at` (timestamptz)
  - `created_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Policies for authenticated users to manage their own data
  - Admin-only policies for product and package management
  - Public read access for active products and packages

  ## Important Notes
  - All monetary values use decimal type for precision
  - JSONB fields for flexible feature lists
  - Timestamps for audit trail
  - Unique order and quote numbers for tracking
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  first_name text,
  last_name text,
  phone text,
  preferred_language text DEFAULT 'fr',
  is_admin boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  name_en text NOT NULL,
  description text,
  description_en text,
  category text NOT NULL,
  type text NOT NULL DEFAULT 'digital',
  price decimal(10,2) NOT NULL,
  currency text DEFAULT 'EUR',
  stock_quantity integer DEFAULT 0,
  image_url text,
  api_provider text,
  external_product_id text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT valid_category CHECK (category IN ('streaming', 'gaming', 'telecom', 'ecommerce', 'physical', 'service')),
  CONSTRAINT valid_type CHECK (type IN ('digital', 'physical'))
);

-- Create service_packages table
CREATE TABLE IF NOT EXISTS service_packages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  name_en text NOT NULL,
  description text,
  description_en text,
  package_type text NOT NULL,
  tier text,
  price decimal(10,2) NOT NULL,
  currency text DEFAULT 'EUR',
  features jsonb DEFAULT '[]'::jsonb,
  max_persons integer,
  duration_days integer,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT valid_package_type CHECK (package_type IN ('can2025', 'custom', 'personal_shopping', 'logistics', 'gastronomy', 'lifestyle')),
  CONSTRAINT valid_tier CHECK (tier IN ('basic', 'premium', 'vip', NULL))
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  order_number text UNIQUE NOT NULL,
  order_type text NOT NULL,
  status text DEFAULT 'pending',
  subtotal decimal(10,2) NOT NULL,
  tax decimal(10,2) DEFAULT 0,
  total decimal(10,2) NOT NULL,
  currency text DEFAULT 'EUR',
  payment_method text,
  payment_status text DEFAULT 'pending',
  payment_intent_id text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT valid_order_type CHECK (order_type IN ('product', 'service', 'package', 'mixed')),
  CONSTRAINT valid_status CHECK (status IN ('pending', 'paid', 'processing', 'completed', 'cancelled')),
  CONSTRAINT valid_payment_method CHECK (payment_method IN ('stripe', 'paypal', NULL)),
  CONSTRAINT valid_payment_status CHECK (payment_status IN ('pending', 'completed', 'failed', 'refunded'))
);

-- Create order_items table
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES products(id) ON DELETE SET NULL,
  service_package_id uuid REFERENCES service_packages(id) ON DELETE SET NULL,
  quantity integer NOT NULL DEFAULT 1,
  unit_price decimal(10,2) NOT NULL,
  total_price decimal(10,2) NOT NULL,
  digital_code text,
  delivery_status text DEFAULT 'pending',
  delivered_at timestamptz,
  created_at timestamptz DEFAULT now(),
  CONSTRAINT valid_delivery_status CHECK (delivery_status IN ('pending', 'delivered', 'failed')),
  CONSTRAINT has_product_or_package CHECK (
    (product_id IS NOT NULL AND service_package_id IS NULL) OR
    (product_id IS NULL AND service_package_id IS NOT NULL)
  )
);

-- Create quotes table
CREATE TABLE IF NOT EXISTS quotes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  quote_number text UNIQUE NOT NULL,
  items jsonb NOT NULL DEFAULT '[]'::jsonb,
  subtotal decimal(10,2) NOT NULL,
  tax decimal(10,2) DEFAULT 0,
  total decimal(10,2) NOT NULL,
  currency text DEFAULT 'EUR',
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text,
  status text DEFAULT 'draft',
  expires_at timestamptz,
  created_at timestamptz DEFAULT now(),
  CONSTRAINT valid_quote_status CHECK (status IN ('draft', 'sent', 'accepted', 'expired'))
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_active ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_service_packages_type ON service_packages(package_type);
CREATE INDEX IF NOT EXISTS idx_service_packages_active ON service_packages(is_active);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_quotes_user ON quotes(user_id);
CREATE INDEX IF NOT EXISTS idx_quotes_status ON quotes(status);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Products policies
CREATE POLICY "Anyone can view active products"
  ON products FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Admins can manage products"
  ON products FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_admin = true
    )
  );

-- Service packages policies
CREATE POLICY "Anyone can view active packages"
  ON service_packages FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Admins can manage packages"
  ON service_packages FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_admin = true
    )
  );

-- Orders policies
CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create orders"
  ON orders FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admins can view all orders"
  ON orders FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_admin = true
    )
  );

CREATE POLICY "Admins can update orders"
  ON orders FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_admin = true
    )
  );

-- Order items policies
CREATE POLICY "Users can view own order items"
  ON order_items FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_items.order_id
      AND orders.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create order items"
  ON order_items FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_items.order_id
      AND orders.user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can manage all order items"
  ON order_items FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_admin = true
    )
  );

-- Quotes policies
CREATE POLICY "Users can view own quotes"
  ON quotes FOR SELECT
  TO authenticated
  USING (user_id = auth.uid() OR user_id IS NULL);

CREATE POLICY "Anyone can create quotes"
  ON quotes FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can view all quotes"
  ON quotes FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_admin = true
    )
  );

CREATE POLICY "Admins can update quotes"
  ON quotes FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_admin = true
    )
  );

-- Function to generate unique order number
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS text AS $$
BEGIN
  RETURN 'LUX' || TO_CHAR(NOW(), 'YYYYMMDD') || LPAD(FLOOR(RANDOM() * 10000)::text, 4, '0');
END;
$$ LANGUAGE plpgsql;

-- Function to generate unique quote number
CREATE OR REPLACE FUNCTION generate_quote_number()
RETURNS text AS $$
BEGIN
  RETURN 'QUO' || TO_CHAR(NOW(), 'YYYYMMDD') || LPAD(FLOOR(RANDOM() * 10000)::text, 4, '0');
END;
$$ LANGUAGE plpgsql;

-- Trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_service_packages_updated_at
  BEFORE UPDATE ON service_packages
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();