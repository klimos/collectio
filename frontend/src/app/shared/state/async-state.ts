import { signal } from '@angular/core';

export function createAsyncState(initialLoading = false) {
  return {
    loading: signal(initialLoading),
    error: signal(false),

    start() {
      this.loading.set(true);
      this.error.set(false);
    },

    stop() {
      this.loading.set(false);
    },

    fail() {
      this.loading.set(false);
      this.error.set(true);
    },

    reset() {
      this.loading.set(false);
      this.error.set(false);
    }
  };

}
