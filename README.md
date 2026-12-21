# STYLE IT UP

Vanilla HTML/Tailwind/JavaScript site ready for Vercel.

1. The JPG files in `assets/` are illustrative Unsplash stock photos, not photos of Style It Up. Replace them with salon-owned photos before presenting the gallery as the salon's own work.
   - Salon interior: [Giorgio Trovato](https://unsplash.com/photos/woman-in-white-shirt-standing-near-black-leather-chairs-OKXwmdbdXkk)
   - Hair styling: [Engin Akyurt](https://unsplash.com/photos/woman-in-blue-shirt-holding-her-hair-35NAaB_Nmx8)
   - Nail care: [Giorgio Trovato](https://unsplash.com/photos/a-woman-getting-her-nails-done-at-a-nail-salon-gb6gtiTZKB8)
   - Facial care: [Rosa Rafael](https://unsplash.com/photos/woman-receiving-facial-mask-treatment-at-spa-Pe9IXUuC6QU)
   - Makeup: [LOLA AZIZADA](https://unsplash.com/photos/a-woman-is-putting-makeup-on-her-face-Bv8pYo9RJno)
2. Execute `supabase.sql` in Supabase.
3. Set `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `ADMIN_PIN` in Vercel.
4. The public anon key may also be exposed to the browser. `SUPABASE_SERVICE_ROLE_KEY` must remain server-only.
5. The service prices in `script.js` and `supabase.sql` follow the salon price sheet supplied as a WhatsApp image. Re-run the SQL seed only after reviewing it, because duplicate or renamed service rows may remain in an existing Supabase database.
6. Supabase RLS policies shown in `supabase.sql` allow public appointment inserts and reads; harden policies for production and unique-slot concurrency as required.
