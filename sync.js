// --- CODEFLOW V3 CROSS-DEVICE REAL-TIME CLOUD SYNC ENGINE ---
class CloudSyncEngine {
  constructor() {
    this.githubToken = localStorage.getItem('codeflow_github_token') || '';
    this.gistId = localStorage.getItem('codeflow_gist_id') || '';
    this.autoSync = localStorage.getItem('codeflow_auto_sync') === 'true';
  }

  setToken(token) {
    this.githubToken = token;
    localStorage.setItem('codeflow_github_token', token);
  }

  // Sync Local State -> GitHub Gist
  async pushToCloud(statePayload) {
    if (!this.githubToken) return { success: false, reason: "No GitHub Token configured" };

    const payload = {
      description: "CodeFlow v3 User Cloud Sync Data",
      public: false,
      files: {
        "codeflow_backup.json": {
          content: JSON.stringify(statePayload, null, 2)
        }
      }
    };

    try {
      let url = 'https://api.github.com/gists';
      let method = 'POST';

      if (this.gistId) {
        url = `https://api.github.com/gists/${this.gistId}`;
        method = 'PATCH';
      }

      const res = await fetch(url, {
        method: method,
        headers: {
          'Authorization': `token ${this.githubToken}`,
          'Accept': 'application/vnd.github.v3+json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (res.ok) {
        this.gistId = data.id;
        localStorage.setItem('codeflow_gist_id', data.id);
        return { success: true, gistId: data.id, updatedAt: data.updated_at };
      } else {
        return { success: false, reason: data.message || "GitHub Gist API error" };
      }
    } catch (err) {
      return { success: false, reason: err.message };
    }
  }

  // Sync Cloud Gist -> Local State
  async pullFromCloud() {
    if (!this.githubToken || !this.gistId) {
      return { success: false, reason: "Missing GitHub Token or Gist ID" };
    }

    try {
      const res = await fetch(`https://api.github.com/gists/${this.gistId}`, {
        headers: {
          'Authorization': `token ${this.githubToken}`,
          'Accept': 'application/vnd.github.v3+json'
        }
      });

      const data = await res.json();
      if (res.ok && data.files && data.files['codeflow_backup.json']) {
        const contentStr = data.files['codeflow_backup.json'].content;
        const parsed = JSON.parse(contentStr);
        return { success: true, data: parsed, updatedAt: data.updated_at };
      } else {
        return { success: false, reason: "Could not fetch codeflow_backup.json from Gist" };
      }
    } catch (err) {
      return { success: false, reason: err.message };
    }
  }
}
