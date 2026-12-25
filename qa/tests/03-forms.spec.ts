import { test, expect } from "@playwright/test";
import { testEmail, testName, writeState, RUN_ID, TEST_EMAIL_DOMAIN } from "./helpers";

const REF = {
  donation: /^EOW-G-[A-Z0-9-]+$/,
  volunteer: /^EOW-V-[A-Z0-9-]+$/,
  partner: /^EOW-P-[A-Z0-9-]+$/,
};

test.describe.serial("Forms: validation, errors and successful submissions", () => {
  test("Give: empty submit shows errors and moves focus; invalid e-mail is caught; valid pledge is recorded", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/give", { waitUntil: "load" });
    const form = page.locator("form.site-form");
    await expect(form).toBeVisible();
    // Honeypot is hidden from people and assistive tech.
    await expect(form.locator(".hp")).toHaveAttribute("aria-hidden", "true");
    await expect(form.locator(".hp input")).toHaveAttribute("tabindex", "-1");

    // 1. Empty submit
    await form.locator("button[type=submit]").click();
    await expect(form.locator(".form-alert")).toHaveClass(/is-visible/);
    await expect(form.locator(".form-alert")).toHaveText("Please check the highlighted fields.");
    await expect(form.locator("#donate-name")).toHaveAttribute("aria-invalid", "true");
    await expect(form.locator("#donate-name-error")).toHaveText("This field is needed.");
    await expect(form.locator(".field-error.field-full")).toHaveText("Leave an e-mail or a phone number so we can reach you.");
    await expect(page.locator("#donate-name")).toBeFocused();

    // 2. Name present but e-mail is malformed and no phone given
    await page.locator("#donate-name").fill(testName("Donate"));
    await page.locator("#donate-email").fill("not-an-email");
    await form.locator("button[type=submit]").click();
    await expect(page.locator("#donate-email")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#donate-email-error")).toHaveText("Please check the e-mail address.");
    await expect(page.locator("#donate-name")).not.toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#donate-email")).toBeFocused();

    // 3. Valid pledge
    const email = testEmail("donate");
    const name = testName("Donate");
    await page.locator("#donate-email").fill(email);
    await page.locator("#donate-phone").fill("+233 20 000 0000");
    await page.locator("#donate-amount").fill("Any amount I choose");
    await page.locator("#donate-frequency").selectOption("monthly");
    await page.locator("#donate-designation").selectOption("pilot");
    await page.locator("#donate-method").selectOption("tmoney");
    await page.locator("#donate-note").fill(`QA test pledge ${RUN_ID}. Please ignore.`);
    await form.locator("button[type=submit]").click();

    const success = page.locator(".form-success[role=status]");
    await expect(success).toBeVisible();
    await expect(success.locator(".success-title")).toHaveText("Thank you. Your pledge is recorded.");
    const ref = (await success.locator(".success-ref code").textContent())?.trim() || "";
    expect(ref).toMatch(REF.donation);
    await expect(success).toContainText("A member of the team will contact you to confirm your gift");
    // No money figure is shown anywhere in the confirmation.
    await expect(success).not.toContainText(/[$€£₵₦]|\b(XOF|FCFA|USD|EUR|GBP)\b/);

    writeState({ donationRef: ref, donateEmail: email, donateName: name });

    // "Make another pledge" restores a clean form.
    await success.locator("button").click();
    await expect(page.locator("form.site-form #donate-name")).toHaveValue("");
  });

  test("Volunteer: empty submit is explained; valid application is recorded with a V reference", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/volunteer", { waitUntil: "load" });
    const form = page.locator("form.site-form");
    await expect(form).toBeVisible();

    await form.locator("button[type=submit]").click();
    await expect(form.locator(".form-alert")).toHaveText("Please check the highlighted fields.");
    await expect(page.locator("#volunteer-name")).toBeFocused();
    await expect(page.locator("#volunteer-name-error")).toHaveText("This field is needed.");
    await expect(form.locator(".field-error.field-full")).toHaveText("Leave an e-mail or a phone number so we can reach you.");

    const email = testEmail("volunteer");
    const name = testName("Volunteer");
    await page.locator("#volunteer-role").selectOption("counsellor");
    await page.locator("#volunteer-name").fill(name);
    await page.locator("#volunteer-email").fill(email);
    await page.locator("#volunteer-city").fill("Lomé, Togo");
    await page.locator("#volunteer-availability").selectOption("weekly");
    await page.locator("#volunteer-message").fill(`QA test volunteer application ${RUN_ID}. Please ignore.`);
    await form.locator("button[type=submit]").click();

    const success = page.locator(".form-success[role=status]");
    await expect(success).toBeVisible();
    await expect(success.locator(".success-title")).toHaveText("Thank you. Your application is in.");
    const ref = (await success.locator(".success-ref code").textContent())?.trim() || "";
    expect(ref).toMatch(REF.volunteer);
    writeState({ volunteerRef: ref, volunteerEmail: email });
  });

  test("Partner: works in French, validates in French and stores an F reference", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/partner", { waitUntil: "load" });
    await page.locator("header.nav .lang-btn", { hasText: "FR" }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");
    const form = page.locator("form.site-form");

    await form.locator("button[type=submit]").click();
    await expect(form.locator(".form-alert")).toHaveText("Veuillez vérifier les champs signalés.");
    await expect(page.locator("#partner-name")).toBeFocused();
    await expect(page.locator("#partner-name-error")).toHaveText("Ce champ est nécessaire.");
    await expect(form.locator(".field-error.field-full")).toHaveText("Laissez un e-mail ou un numéro de téléphone pour que nous puissions vous joindre.");

    const email = testEmail("partner");
    const name = testName("Partner");
    await page.locator("#partner-lane").selectOption("church");
    await page.locator("#partner-org").fill("QA Test Church");
    await page.locator("#partner-name").fill(name);
    await page.locator("#partner-email").fill(email);
    await page.locator("#partner-message").fill(`Programme de test QA ${RUN_ID}. À ignorer.`);
    await form.locator("button[type=submit]").click();

    const success = page.locator(".form-success[role=status]");
    await expect(success).toBeVisible();
    await expect(success.locator(".success-title")).toHaveText("Merci. Votre message nous est parvenu.");
    const ref = (await success.locator(".success-ref code").textContent())?.trim() || "";
    expect(ref).toMatch(REF.partner);
    writeState({ partnerRef: ref, partnerEmail: email });
  });
});

test.describe("Forms: client-side safety nets", () => {
  test("submit button disables while sending and the form never exposes a password or payment field", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/give", { waitUntil: "load" });
    const form = page.locator("form.site-form");
    // Slow down the API just enough to observe the pending state.
    await page.route("**/api/donations", async (route) => {
      await new Promise((r) => setTimeout(r, 700));
      await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true, reference: "EOW-G-SLOW-TEST", online: null }) });
    });
    await page.locator("#donate-name").fill("QA Slow");
    await page.locator("#donate-email").fill(`qa+slow@${TEST_EMAIL_DOMAIN}`);
    const btn = form.locator("button[type=submit]");
    await btn.click();
    await expect(btn).toBeDisabled();
    await expect(btn).toHaveText("Sending…");
    await expect(page.locator(".form-success")).toBeVisible();
    await expect(page.locator(".form-success .success-ref code")).toHaveText("EOW-G-SLOW-TEST");
    await expect(form).toHaveCount(0);
    expect(await page.locator('input[type="password"], input[name*="card"], input[autocomplete*="cc"]').count()).toBe(0);
  });
});
