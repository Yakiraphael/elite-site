import { createClient } from '@base44/sdk';
import { BASE44_APP_ID } from '@/config';

// Public, unauthenticated client: used only by the site's forms
// (pre-registration and contact), which write to the Base44 system.
export const base44 = createClient({ appId: BASE44_APP_ID, requiresAuth: false });
