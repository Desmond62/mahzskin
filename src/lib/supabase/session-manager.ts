"use client";

import { createClient } from "./client";

/**
 * Session Manager - Handles persistent authentication
 * Ensures users stay logged in across browser sessions
 */

const SESSION_CHECK_INTERVAL = 60000; // Check every 60 seconds

export class SessionManager {
  private static intervalId: NodeJS.Timeout | null = null;

  /**
   * Initialize session monitoring
   * This will keep the session alive and refresh tokens automatically
   */
  static initialize() {
    if (typeof window === 'undefined') return;

    // Clear any existing interval
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }

    // Check session immediately
    this.checkSession();

    // Set up periodic checks
    this.intervalId = setInterval(() => {
      this.checkSession();
    }, SESSION_CHECK_INTERVAL);

    // Listen for visibility changes to refresh session when user returns
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        this.checkSession();
      }
    });

    // Listen for online/offline events
    window.addEventListener('online', () => {
      this.checkSession();
    });
  }

  /**
   * Check and refresh session if needed
   */
  private static async checkSession() {
    try {
      const supabase = createClient();
      const { data: { session }, error } = await supabase.auth.getSession();

      if (error) {
        console.error('Session check error:', error);
        return;
      }

      if (session) {
        // Session exists, Supabase will auto-refresh if needed
        console.log('✅ Session active');
      } else {
        console.log('⚠️ No active session');
      }
    } catch (error) {
      console.error('Error checking session:', error);
    }
  }

  /**
   * Manually refresh the session
   */
  static async refresh() {
    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.refreshSession();

      if (error) {
        console.error('Session refresh error:', error);
        return false;
      }

      if (data.session) {
        console.log('✅ Session refreshed successfully');
        return true;
      }

      return false;
    } catch (error) {
      console.error('Error refreshing session:', error);
      return false;
    }
  }

  /**
   * Stop session monitoring
   */
  static cleanup() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}
