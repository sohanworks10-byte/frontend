/**
 * Web API Client - Replaces Electron IPC with HTTP fetch calls
 * This module provides the same interface as the Electron IPC handlers
 * but uses HTTP requests to communicate with the backend
 */

class WebAPIClient {
    constructor() {
        this.backendUrl = null;
        this.accessToken = null;
        this.supabaseClient = null;
        this.init();
    }

    async init() {
        // Load configuration
        try {
            const response = await fetch('/api/config');
            const config = await response.json();
            this.backendUrl = config.backendUrl;
            
            console.log('[web-api] Configuration loaded:', {
                backendUrl: this.backendUrl
            });
            
            // Initialize Supabase
            if (window.supabase) {
                this.supabaseClient = window.supabase.createClient(
                    config.supabaseUrl,
                    config.supabaseAnonKey
                );
            }
            
            // Load session from localStorage
            const sessionStr = localStorage.getItem('devyntra_session');
            if (sessionStr) {
                try {
                    const session = JSON.parse(sessionStr);
                    this.accessToken = session.access_token;
                } catch (e) {
                    console.error('[web-api] Failed to parse session:', e);
                }
            }
            
            console.log('[web-api] Initialized with backend:', this.backendUrl);
        } catch (e) {
            console.error('[web-api] Failed to initialize:', e);
            // Set a default backend URL as fallback
            this.backendUrl = 'https://devyntra-global-20260203.onrender.com';
            console.warn('[web-api] Using fallback backend URL:', this.backendUrl);
        }
    }

    async request(endpoint, options = {}) {
        // Wait for initialization if backendUrl is not set
        if (!this.backendUrl) {
            await this.init();
        }
        
        // Ensure endpoint starts with /
        if (!endpoint.startsWith('/') && !endpoint.startsWith('http')) {
            endpoint = '/' + endpoint;
        }
        
        const url = endpoint.startsWith('http') ? endpoint : `${this.backendUrl}${endpoint}`;
        
        console.log('[web-api] Making request to:', url);
        
        const headers = {
            'Content-Type': 'application/json',
            ...(this.accessToken && { 'Authorization': `Bearer ${this.accessToken}` }),
            ...options.headers
        };

        try {
            const response = await fetch(url, {
                ...options,
                headers
            });

            if (!response.ok) {
                const error = await response.json().catch(() => ({ error: response.statusText }));
                throw new Error(error.error || error.message || 'Request failed');
            }

            return await response.json();
        } catch (e) {
            console.error(`[web-api] Request failed for ${endpoint}:`, e);
            throw e;
        }
    }

    // Auth methods
    async setToken(token) {
        this.accessToken = token;
        return { success: true };
    }

    async getToken() {
        return this.accessToken;
    }

    async storeSession(session) {
        try {
            localStorage.setItem('devyntra_session', JSON.stringify(session));
            if (session?.access_token) {
                this.accessToken = session.access_token;
            }
            return { success: true };
        } catch (e) {
            return { success: false, error: e.message };
        }
    }

    async getSession() {
        try {
            const sessionStr = localStorage.getItem('devyntra_session');
            if (sessionStr) {
                const session = JSON.parse(sessionStr);
                return { success: true, session };
            }
            return { success: false, session: null };
        } catch (e) {
            return { success: false, error: e.message };
        }
    }

    // Backend URL
    async getBackendBaseUrl() {
        return { success: true, baseUrl: this.backendUrl };
    }

    // SSH Connection methods
    async sshConnect(config) {
        return await this.request('/api/ssh/connect', {
            method: 'POST',
            body: JSON.stringify(config)
        });
    }

    async sshDisconnect() {
        return await this.request('/api/ssh/disconnect', {
            method: 'POST'
        });
    }

    async sshExec(command) {
        return await this.request('/api/ssh/exec', {
            method: 'POST',
            body: JSON.stringify({ command })
        });
    }

    async sshReadFile(path) {
        return await this.request('/api/ssh/read-file', {
            method: 'POST',
            body: JSON.stringify({ path })
        });
    }

    async sshWriteFile(path, content) {
        return await this.request('/api/ssh/write-file', {
            method: 'POST',
            body: JSON.stringify({ path, content })
        });
    }

    async sshUploadFile(localPath, remotePath, content) {
        return await this.request('/api/ssh/upload-file', {
            method: 'POST',
            body: JSON.stringify({ remotePath, content })
        });
    }

    async sshDownloadFile(remotePath) {
        return await this.request('/api/ssh/download-file', {
            method: 'POST',
            body: JSON.stringify({ remotePath })
        });
    }

    async sshListFiles(path) {
        return await this.request('/api/ssh/list-files', {
            method: 'POST',
            body: JSON.stringify({ path })
        });
    }

    async sshDeleteFile(path) {
        return await this.request('/api/ssh/delete-file', {
            method: 'POST',
            body: JSON.stringify({ path })
        });
    }

    async sshRenameFile(oldPath, newPath) {
        return await this.request('/api/ssh/rename-file', {
            method: 'POST',
            body: JSON.stringify({ oldPath, newPath })
        });
    }

    async sshChmod(path, mode) {
        return await this.request('/api/ssh/chmod', {
            method: 'POST',
            body: JSON.stringify({ path, mode })
        });
    }

    async sshChown(path, owner, group) {
        return await this.request('/api/ssh/chown', {
            method: 'POST',
            body: JSON.stringify({ path, owner, group })
        });
    }

    async sshZipFile(targetPath, outputPath) {
        return await this.request('/api/ssh/zip-file', {
            method: 'POST',
            body: JSON.stringify({ targetPath, outputPath })
        });
    }

    async sshUnzipFile(archivePath, outputPath) {
        return await this.request('/api/ssh/unzip-file', {
            method: 'POST',
            body: JSON.stringify({ archivePath, outputPath })
        });
    }

    // System stats
    async sshGetStats() {
        return await this.request('/api/ssh/get-stats', {
            method: 'POST'
        });
    }

    async sshGetServices() {
        return await this.request('/api/ssh/get-services', {
            method: 'POST'
        });
    }

    // User management
    async sshGetSystemUsers() {
        return await this.request('/api/ssh/get-system-users', {
            method: 'POST'
        });
    }

    async sshCreateUser(username, password, sudoAccess) {
        return await this.request('/api/ssh/create-user', {
            method: 'POST',
            body: JSON.stringify({ username, password, sudoAccess })
        });
    }

    async sshDeleteUser(username) {
        return await this.request('/api/ssh/delete-user', {
            method: 'POST',
            body: JSON.stringify({ username })
        });
    }

    // Disk management
    async sshGetDisks() {
        return await this.request('/api/ssh/get-disks', {
            method: 'POST'
        });
    }

    async sshMountDisk(device, mountPoint) {
        return await this.request('/api/ssh/mount-disk', {
            method: 'POST',
            body: JSON.stringify({ device, mountPoint })
        });
    }

    // Package management
    async sshInstallPackage(packageName) {
        return await this.request('/api/ssh/install-package', {
            method: 'POST',
            body: JSON.stringify({ packageName })
        });
    }

    async sshRemovePackage(packageName) {
        return await this.request('/api/ssh/remove-package', {
            method: 'POST',
            body: JSON.stringify({ packageName })
        });
    }

    // Deployment
    async sshDeployApp(config) {
        return await this.request('/api/ssh/deploy-app', {
            method: 'POST',
            body: JSON.stringify(config)
        });
    }

    // Security settings
    async getSecuritySettings() {
        // Use local server endpoint (not backend)
        const response = await fetch('/api/security/settings');
        if (!response.ok) {
            throw new Error('Failed to get security settings');
        }
        return await response.json();
    }

    async setSecuritySettings(settings) {
        // Use local server endpoint (not backend)
        const response = await fetch('/api/security/settings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(settings)
        });
        if (!response.ok) {
            throw new Error('Failed to set security settings');
        }
        return await response.json();
    }

    // DevAI methods
    async devaiHistoryAppend(entry) {
        return await this.request('/api/devai/history', {
            method: 'POST',
            body: JSON.stringify(entry)
        });
    }

    async devaiAuditAppend(entry) {
        return await this.request('/api/devai/audit', {
            method: 'POST',
            body: JSON.stringify(entry)
        });
    }

    async devaiHistoryExport() {
        return await this.request('/api/devai/history');
    }

    async devaiAuditExport() {
        return await this.request('/api/devai/audit');
    }

    // Dialog methods (web-compatible)
    async showOpenDialog(options) {
        return new Promise((resolve) => {
            const input = document.createElement('input');
            input.type = 'file';
            input.multiple = options?.properties?.includes('multiSelections');
            
            if (options?.properties?.includes('openDirectory')) {
                input.webkitdirectory = true;
            }
            
            input.onchange = (e) => {
                const files = Array.from(e.target.files);
                if (files.length > 0) {
                    resolve({
                        canceled: false,
                        filePaths: files.map(f => f.name),
                        files: files
                    });
                } else {
                    resolve({ canceled: true });
                }
            };
            
            input.click();
        });
    }

    async showSaveDialog(options) {
        return new Promise((resolve) => {
            const filename = prompt('Enter filename:', options?.defaultPath || 'download.txt');
            if (filename) {
                resolve({
                    canceled: false,
                    filePath: filename
                });
            } else {
                resolve({ canceled: true });
            }
        });
    }

    // Shell methods (open external links)
    async openExternal(url) {
        window.open(url, '_blank');
        return { success: true };
    }

    // Agent enrollment
    async agentEnroll(config) {
        // Use local server proxy (not backend directly)
        const response = await fetch('/api/agent/enroll', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...(this.accessToken && { 'Authorization': `Bearer ${this.accessToken}` })
            },
            body: JSON.stringify(config)
        });
        
        if (!response.ok) {
            const error = await response.json().catch(() => ({ error: response.statusText }));
            throw new Error(error.error || error.message || 'Agent enrollment failed');
        }
        
        return await response.json();
    }
}

// Create global instance
window.webAPI = new WebAPIClient();

// Create compatibility layer for existing code that uses ipcRenderer
if (!window.require) {
    window.require = (module) => {
        if (module === 'electron') {
            return {
                ipcRenderer: {
                    invoke: async (channel, ...args) => {
                        // Map IPC channels to web API methods
                        const methodMap = {
                            'auth:set-token': () => window.webAPI.setToken(args[0]),
                            'auth:get-token': () => window.webAPI.getToken(),
                            'auth:store-session': () => window.webAPI.storeSession(args[0]),
                            'auth:get-session': () => window.webAPI.getSession(),
                            'backend:get-base-url': () => window.webAPI.getBackendBaseUrl(),
                            'ssh:connect': () => window.webAPI.sshConnect(args[0]),
                            'ssh:disconnect': () => window.webAPI.sshDisconnect(),
                            'ssh:exec': () => window.webAPI.sshExec(args[0]),
                            'ssh:read-file': () => window.webAPI.sshReadFile(args[0]),
                            'ssh:write-file': () => window.webAPI.sshWriteFile(args[0], args[1]),
                            'ssh:upload-file': () => window.webAPI.sshUploadFile(args[0], args[1], args[2]),
                            'ssh:download-file': () => window.webAPI.sshDownloadFile(args[0]),
                            'ssh:list-files': () => window.webAPI.sshListFiles(args[0]),
                            'ssh:delete-file': () => window.webAPI.sshDeleteFile(args[0]),
                            'ssh:rename-file': () => window.webAPI.sshRenameFile(args[0], args[1]),
                            'ssh:chmod': () => window.webAPI.sshChmod(args[0], args[1]),
                            'ssh:chown': () => window.webAPI.sshChown(args[0], args[1], args[2]),
                            'ssh:zip-file': () => window.webAPI.sshZipFile(args[0], args[1]),
                            'ssh:unzip-file': () => window.webAPI.sshUnzipFile(args[0], args[1]),
                            'ssh:get-stats': () => window.webAPI.sshGetStats(),
                            'ssh:get-services': () => window.webAPI.sshGetServices(),
                            'ssh:get-system-users': () => window.webAPI.sshGetSystemUsers(),
                            'ssh:create-user': () => window.webAPI.sshCreateUser(args[0], args[1], args[2]),
                            'ssh:delete-user': () => window.webAPI.sshDeleteUser(args[0]),
                            'ssh:get-disks': () => window.webAPI.sshGetDisks(),
                            'ssh:mount-disk': () => window.webAPI.sshMountDisk(args[0], args[1]),
                            'ssh:install-package': () => window.webAPI.sshInstallPackage(args[0]),
                            'ssh:remove-package': () => window.webAPI.sshRemovePackage(args[0]),
                            'ssh:deploy-app': () => window.webAPI.sshDeployApp(args[0]),
                            'security:get-settings': () => window.webAPI.getSecuritySettings(),
                            'security:set-settings': () => window.webAPI.setSecuritySettings(args[0]),
                            'devai:history-append': () => window.webAPI.devaiHistoryAppend(args[0]),
                            'devai:audit-append': () => window.webAPI.devaiAuditAppend(args[0]),
                            'devai:history-export': () => window.webAPI.devaiHistoryExport(),
                            'devai:audit-export': () => window.webAPI.devaiAuditExport(),
                            'dialog:show-open-dialog': () => window.webAPI.showOpenDialog(args[0]),
                            'dialog:show-save-dialog': () => window.webAPI.showSaveDialog(args[0]),
                            'agent:enroll': () => window.webAPI.agentEnroll(args[0]),
                        };

                        const method = methodMap[channel];
                        if (method) {
                            try {
                                return await method();
                            } catch (e) {
                                console.error(`[web-api] Error in ${channel}:`, e);
                                return { success: false, error: e.message };
                            }
                        }

                        console.warn(`[web-api] Unhandled IPC channel: ${channel}`);
                        return { success: false, error: 'Not implemented' };
                    },
                    on: (channel, callback) => {
                        console.log(`[web-api] Event listener registered for: ${channel}`);
                        // Store event listeners for WebSocket or polling implementation
                        if (!window._ipcEventListeners) {
                            window._ipcEventListeners = {};
                        }
                        if (!window._ipcEventListeners[channel]) {
                            window._ipcEventListeners[channel] = [];
                        }
                        window._ipcEventListeners[channel].push(callback);
                    },
                    send: (channel, ...args) => {
                        console.log(`[web-api] Send event: ${channel}`, args);
                    }
                },
                shell: {
                    openExternal: (url) => {
                        window.open(url, '_blank');
                        return Promise.resolve();
                    }
                }
            };
        }
        
        // Return empty object for other modules
        console.warn(`[web-api] Module not found: ${module}`);
        return {};
    };
}

console.log('[web-api] Web API client initialized and compatibility layer ready');
