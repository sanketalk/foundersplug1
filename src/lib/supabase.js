import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: false,
      },
    })
  : null;

export async function submitBooking(payload) {
  if (!supabase) {
    throw new Error('Supabase is not configured. Check your .env.local variables.');
  }

  const { error } = await supabase.from('bookings').insert({
    name: payload.name.trim(),
    phone: payload.phone.trim(),
    email: payload.email.trim().toLowerCase(),
    business: payload.business?.trim() || null,
    service_slug: payload.serviceSlug,
    service_title: payload.serviceTitle || null,
    booking_date: payload.bookingDate,
    time_slot: payload.timeSlot,
    status: 'pending',
  });

  if (error) throw error;
}

export async function submitContactEnquiry(payload) {
  if (!supabase) {
    throw new Error('Supabase is not configured. Check your .env.local variables.');
  }

  const { error } = await supabase.from('contact_enquiries').insert({
    name: payload.name.trim(),
    phone: payload.phone.trim(),
    email: payload.email.trim().toLowerCase(),
    service_slug: payload.serviceSlug || null,
    service_title: payload.serviceTitle || null,
    message: payload.message.trim(),
    status: 'new',
  });

  if (error) throw error;
}

export async function subscribeNewsletter(email, source = 'footer') {
  if (!supabase) {
    throw new Error('Supabase is not configured. Check your .env.local variables.');
  }

  const { error } = await supabase.from('newsletter_subscribers').insert({
    email: email.trim().toLowerCase(),
    source,
  });

  // Treat duplicate email (unique violation 23505) as a friendly already-subscribed success
  if (error && error.code === '23505') {
    return { alreadySubscribed: true };
  }

  if (error) throw error;
  return { alreadySubscribed: false };
}
