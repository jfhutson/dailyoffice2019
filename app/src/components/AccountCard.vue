<template>
  <section class="account-card surface" aria-labelledby="account-card-title">
    <UiIcon
      :name="account.status === 'signedIn' ? 'cloud-check' : 'refresh'"
      class="account-card__icon"
    />
    <div class="account-card__body">
      <h2 id="account-card-title" class="account-card__title">
        Sync across devices
      </h2>

      <template v-if="account.status === 'choosing'">
        <p class="account-card__text">
          Your account already has settings, and they differ from the ones on
          this device. Which would you like to keep? Your intercessions from
          both are kept.
        </p>
        <div class="account-card__actions">
          <UiButton
            variant="primary"
            size="sm"
            :disabled="account.busy"
            @click="chooseSettings('account')"
            >Use my account’s settings</UiButton
          >
          <UiButton
            size="sm"
            :disabled="account.busy"
            @click="chooseSettings('device')"
            >Keep this device’s</UiButton
          >
          <UiButton
            variant="ghost"
            size="sm"
            :disabled="account.busy"
            @click="signOut"
            >Cancel</UiButton
          >
        </div>
      </template>

      <template v-else-if="account.status === 'signedIn'">
        <p class="account-card__text" role="status">
          <template v-if="account.syncFailed">
            Your settings haven’t synced yet. They will when the connection
            returns.
          </template>
          <template v-else>
            Signed in as
            <span class="account-card__email">{{
              account.email || 'a Google account'
            }}</span
            >. Your settings and intercessions follow you to every device you
            sign in on. Text size and downloads stay with each device.
          </template>
        </p>
        <div class="account-card__actions">
          <UiButton size="sm" :disabled="account.busy" @click="signOut"
            >Sign out</UiButton
          >
          <UiButton
            variant="ghost"
            size="sm"
            :disabled="account.busy"
            @click="askToDelete"
            >Delete account</UiButton
          >
        </div>
      </template>

      <template v-else>
        <p class="account-card__text">
          Sign in to use the same settings and intercessions on all your
          devices. Everything works without it too.
          <router-link to="/privacy-policy">What is stored</router-link>
        </p>
        <div class="account-card__actions">
          <UiButton
            icon="google"
            size="sm"
            :loading="account.busy"
            @click="signIn"
            >Sign in with Google</UiButton
          >
        </div>
      </template>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue';
import {
  account,
  chooseSettings,
  deleteAccount,
  prepareSignIn,
  signIn,
  signOut,
} from '@/helpers/account';
import { confirm } from '@/ui/feedback';

onMounted(prepareSignIn);

async function askToDelete() {
  const ok = await confirm({
    title: 'Delete your account?',
    message:
      'Your account and the settings and intercessions stored in it are deleted, and syncing stops on all your devices. Each device keeps what it has now. Google will ask you to confirm it’s you.',
    confirmText: 'Delete account',
    tone: 'danger',
  });
  if (ok) await deleteAccount();
}
</script>

<style scoped>
.account-card {
  display: flex;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
}

.account-card__icon {
  flex-shrink: 0;
  margin-top: 0.15rem;
  font-size: var(--text-lg);
  color: var(--accent);
}

.account-card__body {
  flex: 1;
  min-width: 0;
}

.account-card__title {
  font-size: var(--text-md);
  font-weight: 400;
  font-variant-caps: all-small-caps;
  letter-spacing: 0.1em;
  color: var(--ink);
}

.account-card__text {
  font-size: var(--text-sm);
  line-height: 1.45;
  color: var(--ink-soft);
}

.account-card__text a {
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

.account-card__email {
  overflow-wrap: anywhere;
}

.account-card__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-3);
}
</style>
