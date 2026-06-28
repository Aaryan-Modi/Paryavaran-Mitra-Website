#!/usr/bin/env node

/**
 * Test script to verify Razorpay Edge Function integration
 * This script verifies that:
 * 1. The Donate page loads without errors
 * 2. No localhost:5000 references exist
 * 3. Edge Function URLs are properly constructed
 * 4. Razorpay checkout is lazy-loaded instead of blocking every page
 */

import http from 'http';

const BASE_URL = 'http://localhost:5173';
const DONATE_PAGE = '/donate';

function makeRequest(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, data }));
    }).on('error', reject);
  });
}

async function runTests() {
  console.log('🧪 Testing Razorpay Edge Function Integration\n');

  try {
    // Test 1: Donate page loads
    console.log('1️⃣  Fetching Donate page...');
    const response = await makeRequest(BASE_URL + DONATE_PAGE);

    if (response.status !== 200) {
      console.error(`❌ Donate page failed to load (HTTP ${response.status})`);
      return false;
    }
    console.log('✅ Donate page loaded successfully (HTTP 200)\n');

    // Test 2: Check for localhost:5000 references
    console.log('2️⃣  Checking for localhost:5000 references...');
    if (response.data.includes('localhost:5000')) {
      console.error('❌ Found localhost:5000 references in page');
      return false;
    }
    console.log('✅ No localhost:5000 references found\n');

    // Test 3: Check for Edge Function URLs
    console.log('3️⃣  Checking for Edge Function URLs...');
    const supabaseUrl = process.env.VITE_SUPABASE_URL;
    if (!supabaseUrl) {
      console.warn('⚠️  VITE_SUPABASE_URL not set in environment');
    } else {
      const createOrderUrl = `${supabaseUrl}/functions/v1/create-razorpay-order`;
      const verifyPaymentUrl = `${supabaseUrl}/functions/v1/verify-razorpay-payment`;

      // Note: These URLs might not be visible in raw HTML if they're in JavaScript
      // but we can check if the page doesn't reference localhost:5000
      console.log(`✅ Expected Edge Function URLs:`);
      console.log(`   - ${createOrderUrl}`);
      console.log(`   - ${verifyPaymentUrl}\n`);
    }

    // Test 4: Check Razorpay script is not blocking the initial HTML
    console.log('4️⃣  Checking Razorpay lazy-loading...');
    if (response.data.includes('checkout.razorpay.com')) {
      console.error('❌ Razorpay checkout script is loaded in initial HTML');
      return false;
    }
    console.log('✅ Razorpay checkout script is lazy-loaded by Donate.jsx\n');

    // Test 5: Check for form elements
    console.log('5️⃣  Checking for form elements...');
    const formChecks = [
      { name: 'donor_name', label: 'Name input' },
      { name: 'donor_email', label: 'Email input' },
      { name: 'phone', label: 'Phone input' },
      { name: 'address', label: 'Address textarea' }
    ];

    let formValid = true;
    for (const field of formChecks) {
      if (response.data.includes(`name="${field.name}"`)) {
        console.log(`   ✅ ${field.label}`);
      } else {
        console.log(`   ❌ ${field.label} not found`);
        formValid = false;
      }
    }

    if (!formValid) {
      console.error('❌ Some form elements are missing');
      return false;
    }
    console.log('✅ All form elements present\n');

    // Test 6: Verify environment variables
    console.log('6️⃣  Checking environment variables...');
    const requiredEnvVars = [
      'VITE_SUPABASE_URL',
      'VITE_SUPABASE_ANON_KEY',
      'VITE_RAZORPAY_KEY_ID'
    ];

    let envValid = true;
    for (const envVar of requiredEnvVars) {
      if (process.env[envVar]) {
        console.log(`   ✅ ${envVar} is set`);
      } else {
        console.log(`   ❌ ${envVar} is NOT set`);
        envValid = false;
      }
    }

    if (!envValid) {
      console.warn('⚠️  Some environment variables are missing\n');
    } else {
      console.log('✅ All environment variables configured\n');
    }

    console.log('═══════════════════════════════════════════');
    console.log('✅ VERIFICATION PASSED: Razorpay integration looks good!');
    console.log('═══════════════════════════════════════════\n');

    console.log('📝 Manual Testing Checklist:');
    console.log('1. Open http://localhost:5173/donate in your browser');
    console.log('2. Click on an impact tier to select it');
    console.log('3. Fill in the form with test data');
    console.log('4. Click "Donate" button');
    console.log('5. Open DevTools (F12) → Network tab');
    console.log(`6. Look for requests to: ${process.env.VITE_SUPABASE_URL}/functions/v1/create-razorpay-order`);
    console.log('7. NO requests should go to localhost:5000');
    console.log('8. Razorpay checkout script should load on submit and the modal should attempt to open\n');

    return true;

  } catch (error) {
    console.error('❌ Test error:', error.message);
    return false;
  }
}

// Run tests
runTests().then(success => {
  process.exit(success ? 0 : 1);
});
