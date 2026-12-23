import { test, expect, Page } from '@playwright/test';

async function mockApi(page: Page) {
  await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1' ? route.continue() : route.abort());
  let signedIn = false;
  const records: Record<string, any[]> = { events: [], videos: [], ebooks: [], prayers: [], inquiries: [], announcements: [], members: [], email_campaigns: [] };
  let failSubmission = false;
  await page.route('**/api/**', async route => {
    const req = route.request();
    const path = new URL(req.url()).pathname.replace('/api', '');
    const method = req.method();
    const payload = req.postDataJSON();
    const respond = (body: unknown, status = 200) => route.fulfill({ status, json: body });
    if (path === '/auth/login') {
      if (payload.password === 'wrong') return respond({ detail: 'Invalid credentials or expired session.' }, 401);
      signedIn = true; return respond({ id: 'admin', email: payload.email });
    }
    if (path === '/auth/logout') { signedIn = false; return respond({ ok: true }); }
    if (path.startsWith('/auth/')) return signedIn ? respond({ id: 'admin', email: 'admin@example.com' }) : respond({ detail: 'Please sign in to continue.' }, 401);
    if (path === '/admin/email/status') return signedIn
      ? respond({ configured: true, fromAddress: 'RCCG KFA <updates@example.com>', adminAddress: 'rccgkfa@gmail.com' })
      : respond({ detail: 'Please sign in.' }, 401);
    if (path === '/admin/email/send' && method === 'POST') {
      const eligible = records.members.filter(member => member.membershipStatus === 'active' && member.emailOptIn && (payload.recipientMode === 'all' || member.id === payload.memberId));
      if (!eligible.length) return respond({ detail: 'There are no active opted-in members to email.' }, 422);
      const item = { ...payload, id: crypto.randomUUID(), recipientCount: eligible.length, sentCount: eligible.length, failedCount: 0, status: 'sent', sentAt: new Date().toISOString(), sentBy: 'admin@example.com', revision: 1 };
      records.email_campaigns.unshift(item);
      return respond(item, 201);
    }
    const [, scope, kind, id] = path.split('/');
    if (scope === 'admin' && !signedIn) return respond({ detail: 'Please sign in.' }, 401);
    if (path === '/admin/backup') return respond(records);
    if (method === 'GET') return respond(kind === 'announcements' && scope === 'public' ? records[kind].filter(r => r.isActive) : records[kind] || []);
    if (scope === 'public') {
      if (failSubmission) return respond({ detail: 'The church records service is temporarily unavailable. Please try again.' }, 503);
      records[kind].push({ ...payload, id: crypto.randomUUID(), status: 'new', submittedAt: new Date().toISOString(), revision: 1 });
      return respond({ ok: true }, 201);
    }
    if (method === 'POST') { const item = { ...payload, revision: 1 }; records[kind].push(item); return respond(item, 201); }
    if (method === 'PUT') {
      const item = { ...payload, revision: (payload.revision || 1) + 1 };
      records[kind] = records[kind].map(r => r.id === id ? item : r); return respond(item);
    }
    if (method === 'DELETE') { records[kind] = records[kind].filter(r => r.id !== id); return route.fulfill({ status: 204 }); }
    return respond({ detail: 'Not found' }, 404);
  });
  return { records, fail: (value: boolean) => { failSubmission = value; } };
}

async function signIn(page: Page) {
  await page.goto('/admin', { waitUntil: 'domcontentloaded' });
  await page.getByLabel('Admin email').fill('admin@example.com');
  await page.getByPlaceholder('Enter your password').fill('test-password');
  await page.getByRole('button', { name: 'Sign in to Admin Console' }).click();
  await expect(page.getByText('Church Activities Administration')).toBeVisible();
}

test('admin sign-in, event creation, public publishing, deletion and logout', async ({ page }) => {
  const { records } = await mockApi(page);
  await page.goto('/admin', { waitUntil: 'domcontentloaded' });
  await expect(page.getByText('Quick Sign In')).toHaveCount(0);
  await expect(page.getByLabel('Admin email')).toHaveValue('rccgkfa@gmail.com');
  await expect(page.getByPlaceholder('rccgkfa@gmail.com')).toBeVisible();
  await page.getByLabel('Admin email').fill('admin@example.com');
  await page.getByPlaceholder('Enter your password').fill('wrong');
  await page.getByRole('button', { name: 'Sign in to Admin Console' }).click();
  await expect(page.getByText('Invalid credentials or expired session.')).toBeVisible();
  await page.getByPlaceholder('Enter your password').fill('correct');
  await page.getByRole('button', { name: 'Sign in to Admin Console' }).click();
  await page.getByRole('button', { name: 'Create New Activity' }).click();
  await page.getByPlaceholder('e.g. Sunday Celebration Worship Service').fill('Community Thanksgiving');
  await page.getByPlaceholder('Details about what takes place during this activity...').fill('Everyone is welcome.');
  await page.getByRole('button', { name: 'Save Activity' }).click();
  await expect(page.getByText('Community Thanksgiving', { exact: true })).toBeVisible();
  expect(records.events).toHaveLength(1);
  await page.getByRole('button', { name: 'View Live Site' }).click();
  await page.getByRole('button', { name: 'Events', exact: true }).click();
  await expect(page.getByText('Community Thanksgiving', { exact: true }).first()).toBeVisible();
  await page.goto('/admin', { waitUntil: 'domcontentloaded' });
  page.once('dialog', dialog => dialog.accept());
  await page.getByTitle('Delete Event').click();
  await expect(page.getByText('Community Thanksgiving', { exact: true })).toHaveCount(0);
  expect(records.events).toHaveLength(0);
  await page.getByRole('button', { name: 'Lock / Exit' }).click();
  await expect(page.getByRole('button', { name: 'Sign in to Admin Console' })).toBeVisible();
});

test('e-book editor persists chapter and survives refresh; logout gates admin', async ({ page }) => {
  const { records } = await mockApi(page);
  await signIn(page);
  await page.getByRole('button', { name: /E-Books & Manuals/ }).click();
  await page.getByRole('button', { name: 'Add e-book', exact: true }).click();
  const editor = page.getByRole('dialog', { name: 'E-book editor' });
  await editor.getByLabel('Title', { exact: true }).fill('Walking in Faith');
  await editor.getByLabel('Author', { exact: true }).fill('Church Team');
  await editor.getByLabel('Short description').fill('A guide for the church.');
  await editor.getByLabel('Chapter title').fill('Trusting God');
  await editor.getByLabel('Chapter text (one paragraph per line)').fill('Walk by faith.');
  await editor.getByRole('button', { name: 'Save e-book' }).click();
  await expect(page.getByText('Walking in Faith', { exact: true })).toBeVisible();
  expect(records.ebooks[0].sampleChapter.paragraphs).toEqual(['Walk by faith.']);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.getByText('Church Activities Administration')).toBeVisible();
  await page.getByRole('button', { name: 'Lock / Exit' }).click();
  await expect(page.getByRole('button', { name: 'Sign in to Admin Console' })).toBeVisible();
});

test('prayer form keeps entered text on failure and saves privately on retry', async ({ page }) => {
  const fixture = await mockApi(page);
  fixture.fail(true);
  await page.goto('/connect', { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'Submit Prayer Request', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Submit a Prayer Request' });
  await dialog.locator('input[type="text"]').fill('Test Guest');
  await dialog.locator('input[type="email"]').fill('guest@example.com');
  await dialog.locator('textarea').fill('Please pray for our family.');
  await dialog.getByRole('button', { name: /Submit|Send/i }).click();
  await expect(dialog.getByRole('alert')).toContainText('church records service is temporarily unavailable');
  await expect(dialog.locator('textarea')).toHaveValue('Please pray for our family.');
  expect(fixture.records.prayers).toHaveLength(0);
  fixture.fail(false);
  await dialog.getByRole('button', { name: /Submit|Send/i }).click();
  await expect(dialog.getByText('We Stand With You in Prayer')).toBeVisible();
  expect(fixture.records.prayers).toHaveLength(1);
  await dialog.getByRole('button', { name: 'Close & Return' }).click();
  await signIn(page);
  await page.getByRole('button', { name: /Prayer Pipeline/ }).click();
  await expect(page.getByText('Please pray for our family.', { exact: false })).toBeVisible();
});

test('mobile admin login fits viewport and no console runtime errors', async ({ page }) => {
  await mockApi(page);
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.setViewportSize({ width: 390, height: 844 });
  await signIn(page);
  await expect(page.getByRole('button', { name: 'Reload data' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
  expect(errors).toEqual([]);
});

test('admin registers a member and sends an individual sermon email', async ({ page }) => {
  const { records } = await mockApi(page);
  await signIn(page);
  await page.getByRole('button', { name: /Members & Email/ }).click();
  await expect(page.getByText('Church email delivery is active')).toBeVisible();
  await page.getByRole('button', { name: 'Register Member' }).click();
  await page.getByLabel('Member full name').fill('Jane Member');
  await page.getByLabel('Member email', { exact: true }).fill('jane@example.com');
  await page.getByLabel('Member phone').fill('862-555-0100');
  await page.getByLabel('Member ministry').fill('Choir');
  await page.getByRole('button', { name: 'Save Member' }).click();
  await expect(page.getByText('Jane Member', { exact: true })).toBeVisible();
  expect(records.members).toHaveLength(1);

  await page.getByRole('button', { name: 'Email', exact: true }).click();
  await expect(page.getByLabel('Email recipients')).toHaveValue('individual');
  await expect(page.getByLabel('Email member')).toHaveValue(records.members[0].id);
  page.once('dialog', dialog => dialog.accept());
  await page.getByRole('button', { name: 'Send to 1 member' }).click();
  await expect(page.getByText('Email sent to 1 member.')).toBeVisible();
  expect(records.email_campaigns).toHaveLength(1);
  expect(records.email_campaigns[0].templateType).toBe('sermon');
});

test('clean routes support direct loads and browser history without hashes', async ({ page }) => {
  await mockApi(page);
  await page.goto('/about', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

  await page.getByRole('button', { name: 'Sermons', exact: true }).click();
  await expect(page).toHaveURL(/\/sermons$/);
  expect(new URL(page.url()).hash).toBe('');

  await page.goBack();
  await expect(page).toHaveURL(/\/about$/);

  await page.goto('/events', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(/\/events$/);
  expect(new URL(page.url()).hash).toBe('');

  await page.getByRole('button', { name: 'Contact', exact: true }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.getByRole('heading', { name: 'Contact Kingdom First Assembly' })).toBeVisible();

  await page.getByRole('button', { name: 'Visit & Connect', exact: true }).click();
  await expect(page).toHaveURL(/\/connect$/);
  await expect(page.getByRole('heading', { name: 'Visit, Worship & Grow With Us' })).toBeVisible();
});

test('homepage uses a click-to-load YouTube player for the featured message', async ({ page }) => {
  await mockApi(page);
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const section = page.locator('#latest-sermon-section');
  await expect(section.locator('iframe')).toHaveCount(0);
  await section.getByRole('button', { name: /Play sermon/i }).click();
  const player = section.locator('iframe');
  await expect(player).toBeVisible();
  await expect(player).toHaveAttribute('src', /youtube-nocookie\.com\/embed\/FUAhAuUbDz4/);
  await expect(player).toHaveAttribute('allowfullscreen', '');
});

test('Sunday service topic and YouTube player come from admin-managed video data', async ({ page }) => {
  const { records } = await mockApi(page);
  records.videos.push({
    id: 'admin-sunday-service',
    youtubeId: 'dQw4w9WgXcQ',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    title: 'Sunday Service',
    speaker: 'Resident Pastor',
    category: 'sunday-service',
    categoryLabel: 'SUNDAY SERVICE',
    date: 'October 25, 2026',
    duration: '1 hr 30 min',
    scriptureRef: 'Matthew 6:33',
    description: 'The current Sunday message configured by the church administrator.',
    isFeatured: true,
    revision: 1,
  });

  await page.goto('/sermons', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('heading', { name: 'Sunday Service', exact: true }).first()).toBeVisible();
  await expect(page.getByRole('link', { name: /Open in YouTube/i }).first()).toHaveAttribute(
    'href',
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  );

  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const section = page.locator('#latest-sermon-section');
  await section.getByRole('button', { name: /Play sermon: Sunday Service/i }).click();
  await expect(section.locator('iframe')).toHaveAttribute(
    'src',
    /youtube-nocookie\.com\/embed\/dQw4w9WgXcQ/,
  );
});
