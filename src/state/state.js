// Base State Objects
import { BASE_STATES } from '../constants/objects.js';

class BaseState {
    constructor(initialState = {}) {
        this.state = initialState;
    }

    saveState() {
        localStorage.setItem('appState', JSON.stringify(this.state));
    }
    
    loadState() {
        const savedState = localStorage.getItem('appState');
        if (savedState) {
            this.state = JSON.parse(savedState);
        }
        return this.state;
    }
    
    updateState(updates) {
        this.state = { ...this.state, ...updates };
    }
    
    getState() {
        return this.state;
    }
    
    resetState() {
        this.state = {};
    }
    
    addToArray(field, item) {
        if (item && !this.state[field].includes(item)) {
            this.state[field].push(item);
        }
    }
    
    removeFromArray(field, item) {
        this.state[field] = this.state[field].filter(i => i !== item);
    }
    
    countArray(field) {
        return this.state[field].length;
    }
}

class UserState extends BaseState {
    constructor() {
        super(BASE_STATES.USER);
    }
    
    login(user) {
        this.updateState({ user, isAuthenticated: true, is_online: true });
    }
    
    logout() {
        this.updateState({ user: null, isAuthenticated: false, is_online: false });
    }
    
    setInvisible() {
        this.state.is_online = false;
    }
    
    toggleTheme() {
        this.state.theme = this.state.theme === 'light' ? 'dark' : 'light';
    }
}

class MaterialState extends BaseState {
    constructor() {
        super(BASE_STATES.MATERIAL);
    }
    
    createMaterial(material) {
        this.updateState(material);
    }
    
    updateMaterial(updates) {
        this.updateState(updates);
    }
}

class StreamState extends BaseState {
    constructor() {
        super(BASE_STATES.STREAM);
    }
    
    startStream(stream) {
        this.updateState({ ...stream, is_live: true });
    }
    
    endStream() {
        this.state.is_live = false;
    }
    
    joinStream(stream_id) {
        this.updateState({ stream_id, is_live: true });
    }
    
    leaveStream() {
        this.updateState({ stream_id: null, is_live: false });
    }
    
    addTags(tag) {
        this.addToArray('tags', tag);
    }
    
    removeTag(tag) {
        this.removeFromArray('tags', tag);
    }
    
    categoryUpdate(category) {
        this.state.category = category;
    }
    
    subCategoryUpdate(sub_category) {
        this.state.sub_category = sub_category;
    }
    
    count_viewer(viewer_id) {
        this.addToArray('viewers', viewer_id);
        return this.countArray('viewers');
    }
    
    uncount_viewer(viewer_id) {
        this.removeFromArray('viewers', viewer_id);
        return this.countArray('viewers');
    }
}

class ResearchState extends BaseState {
    constructor() {
        super(BASE_STATES.RESEARCH);
    }
    
    startResearch(research) {
        this.updateState(research);
    }
    
    publishResearch(publish_details) {
        if (this.state.is_peer_reviewed) {
            this.updateState(publish_details);
        }
    }
    
    countCollaborator(collaborator_id) {
        this.addToArray('collaborators', collaborator_id);
        return this.countArray('collaborators');
    }
    
    uncountCollaborator(collaborator_id) {
        this.removeFromArray('collaborators', collaborator_id);
        return this.countArray('collaborators');
    }
}

class ArticleState extends BaseState {
    constructor() {
        super(BASE_STATES.ARTICLE);
    }
    
    count_views() {
        return ++this.state.views;
    }
    
    addComment(comment) {
        this.state.comments.push(comment);
    }
    
    likeArticle() {
        return ++this.state.likes;
    }
    
    shareArticle() {
        return ++this.state.shares;
    }
    
    addBookmark(user_id) {
        this.addToArray('bookmarks', user_id);
    }
    
    removeBookmark(user_id) {
        this.removeFromArray('bookmarks', user_id);
    }
    
    countBookmarks() {
        return this.countArray('bookmarks');
    }
    
    setCategory(category) {
        this.state.category = category;
    }
    
    setSubCategory(sub_category) {
        this.state.sub_category = sub_category;
    }
}

class ChatState extends BaseState {
    constructor() {
        super(BASE_STATES.CHAT);
    }
    
    addParticipant(user_id) {
        this.addToArray('participants', user_id);
    }
    
    removeParticipant(user_id) {
        this.removeFromArray('participants', user_id);
    }
    
    addMessage(message) {
        this.state.messages.push(message);
        this.state.last_message = message;
        this.state.last_active = new Date();
        this.state.unread_count++;
    }
    
    markAsRead() {
        this.state.unread_count = 0;
    }
    
    toggleMute() {
        this.state.is_muted = !this.state.is_muted;
    }
    
    toggleArchive() {
        this.state.is_archived = !this.state.is_archived;
    }
    
    addGroupAdmin(user_id) {
        if (this.state.is_group) {
            this.addToArray('group_admins', user_id);
        }
    }
    
    removeGroupAdmin(user_id) {
        if (this.state.is_group) {
            this.removeFromArray('group_admins', user_id);
        }
    }
}

class ToastState extends BaseState {
    constructor() {
        super(BASE_STATES.TOAST);
    }
    
    addToast(toast) {
        this.state.toasts.push(toast);
    }
    
    removeToast(toastId) {
        this.state.toasts = this.state.toasts.filter(toast => toast.id !== toastId);
    }
    
    clearToasts() {
        this.state.toasts = [];
    }
    
    getToasts() {
        return this.state.toasts;
    }
    
    countToasts() {
        return this.countArray('toasts');
    }
}

class NotificationState extends BaseState {
    constructor() {
        super(BASE_STATES.NOTIFICATION);
    }
    
    addNotification(notification) {
        this.addToArray('notifications', notification);
        this.state.unread_count++;
    }
    
    markAsRead(notificationId) {
        const notification = this.state.notifications.find(n => n.id === notificationId);
        if (notification && !notification.read) {
            notification.read = true;
            this.state.unread_count = Math.max(0, this.state.unread_count - 1);
        }
    }
    
    markAllAsRead() {
        this.state.notifications.forEach(notification => {
            notification.read = true;
        });
        this.state.unread_count = 0;
    }
    
    clearNotifications() {
        this.state.notifications = [];
        this.state.unread_count = 0;
    }
    
    getNotifications() {
        return this.state.notifications;
    }
    
    countNotifications() {
        return this.countArray('notifications');
    }
}

class SettingsState extends BaseState {
    constructor() {
        super(BASE_STATES.SETTINGS);
    }
    
    toggleTheme() {
        this.state.theme = this.state.theme === 'light' ? 'dark' : 'light';
        return this.state.theme;
    }
    
    toggleNotifications() {
        this.state.notifications_enabled = !this.state.notifications_enabled;
        return this.state.notifications_enabled;
    }
    
    setPrivacyMode(mode) {
        const validModes = ['public', 'private', 'friends_only'];
        if (validModes.includes(mode)) {
            this.state.privacy_mode = mode;
        }
        return this.state.privacy_mode;
    }
    
    setLanguage(language) {
        this.state.language = language;
        return this.state.language;
    }
    
    toggleAutoSave() {
        this.state.auto_save = !this.state.auto_save;
        return this.state.auto_save;
    }
    
    setFontSize(size) {
        const validSizes = ['small', 'medium', 'large'];
        if (validSizes.includes(size)) {
            this.state.font_size = size;
        }
        return this.state.font_size;
    }
}

class UserSettingsManager {
    constructor() {
        this.userState = new UserState();
        this.settingsState = new SettingsState();
    }
    
    login(user) {
        this.userState.login(user);
    }
    
    logout() {
        this.userState.logout();
    }
    
    setInvisible() {
        this.userState.setInvisible();
    }
    
    toggleTheme() {
        const newTheme = this.settingsState.toggleTheme();
        this.userState.state.theme = newTheme;
        return newTheme;
    }
    
    toggleNotifications() {
        return this.settingsState.toggleNotifications();
    }
    
    setPrivacyMode(mode) {
        return this.settingsState.setPrivacyMode(mode);
    }
    
    setLanguage(language) {
        return this.settingsState.setLanguage(language);
    }
    
    toggleAutoSave() {
        return this.settingsState.toggleAutoSave();
    }
    
    setFontSize(size) {
        return this.settingsState.setFontSize(size);
    }
    
    getUserState() {
        return this.userState.getState();
    }
    
    getSettingsState() {
        return this.settingsState.getState();
    }
    
    getAllState() {
        return {
            user: this.userState.getState(),
            settings: this.settingsState.getState()
        };
    }
}

class AppState {
    constructor() {
        if (!AppState.instance) {
            AppState.instance = this;
            this.initializeStates();
        }
        return AppState.instance;
    }
    
    initializeStates() {
        this.userState = new UserState();
        this.materialState = new MaterialState();
        this.streamState = new StreamState();
        this.researchState = new ResearchState();
        this.articleState = new ArticleState();
        this.chatState = new ChatState();
        this.toastState = new ToastState();
        this.notificationState = new NotificationState();
        this.settingsState = new SettingsState();
        this.userSettingsManager = new UserSettingsManager();
    }
    
    static getInstance() {
        if (!AppState.instance) {
            AppState.instance = new AppState();
        }
        return AppState.instance;
    }
    
    // Common state helpers
    errorState(message = "An error occurred. Please try again.") {
        return { error: true, message };
    }
    
    loadingState(message = "Loading, please wait...") {
        return { loading: true, message };
    }
    
    successState(message = "Operation completed successfully.") {
        return { success: true, message };
    }
    
    emptyState(message = "No data available.") {
        return { empty: true, message };
    }
    
    offlineState(message = "You are currently offline.") {
        return { offline: true, message };
    }
    
    unauthorizedState(message = "You do not have permission to perform this action.") {
        return { unauthorized: true, message };
    }
    
    notFoundState(message = "The requested resource was not found.") {
        return { notFound: true, message };
    }
    
    forbiddenState(message = "Access to this resource is forbidden.") {
        return { forbidden: true, message };
    }
    
    timeoutState(message = "The request timed out. Please try again.") {
        return { timeout: true, message };
    }
    
    // Reset all states
    resetAll() {
        Object.values(this).forEach(state => {
            if (state instanceof BaseState) {
                state.resetState();
            }
        });
    }
    
    // Get all states snapshot
    getAllStates() {
        return {
            user: this.userState.getState(),
            material: this.materialState.getState(),
            stream: this.streamState.getState(),
            research: this.researchState.getState(),
            article: this.articleState.getState(),
            chat: this.chatState.getState(),
            toast: this.toastState.getState(),
            notification: this.notificationState.getState(),
            settings: this.settingsState.getState()
        };
    }
}

export {
    BaseState,
    UserState,
    MaterialState,
    StreamState,
    ResearchState,
    ArticleState,
    ChatState,
    ToastState,
    NotificationState,
    SettingsState,
    UserSettingsManager,
    AppState
};