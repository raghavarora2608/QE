
import { test, expect } from '@playwright/test';

test('admin can invite a teammate successfully', async ({ page }) => {

  // Simulate the Team Settings page
  await page.setContent(`
    <html>
      <body>
        <h1>Team Settings</h1>

        <p id="notification" aria-live="polite"></p>

        <form id="invite-form">

          <label for="role">Role</label>
          <select id="role">
            <option value="admin">Admin</option>
            <option value="editor">Editor</option>
            <option value="viewer">Viewer</option>
          </select>

          <br><br>

          <label for="email">Email address</label>
          <input
            type="email"
            id="email"
            placeholder="Enter email address"
            required
          />

          <br><br>

          <button type="submit">Send invite</button>
        </form>

        <script>
          document.getElementById('invite-form')
            .addEventListener('submit', (event) => {
              event.preventDefault();

              document.getElementById('notification')
                .textContent = 'Invite sent';
            });
        </script>
      </body>
    </html>
  `);

  // Select a role using an accessible role-based locator
  const roleDropdown = page.getByRole('combobox', {
    name: 'Role'
  });

  await roleDropdown.selectOption('editor');

  // Enter email using the associated label
  const emailField = page.getByLabel('Email address');

  await emailField.fill('teammate@example.com');

  // Click the invitation button using its accessible name
  const inviteButton = page.getByRole('button', {
    name: 'Send invite'
  });

  await inviteButton.click();

  // Verify successful invitation
  await expect(
    page.getByText('Invite sent')
  ).toBeVisible();

});
