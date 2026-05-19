/* ═══════════════════════════════════════════
   data.js — localStorage wrappers + defaults
═══════════════════════════════════════════ */

const uuid = () => 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
  const r = Math.random() * 16 | 0;
  return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
});

const Store = {
  get(key) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : null;
    } catch(e) { return null; }
  },

  set(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch(e) {
      console.warn('localStorage write failed:', e);
      return false;
    }
  },

  remove(key) {
    localStorage.removeItem(key);
  },

  getDefaults() {
    return {
      lup_savings: {
        novFund: 0,
        livingRoomFund: 0,
        lastUpdated: null
      },
      lup_paychecks: {
        check1: {
          label: 'Stability Check',
          income: 3000,
          allocations: [
            { id: 'rent',      label: 'Rent',      amount: 2100, locked: true },
            { id: 'car',       label: 'Car Note',  amount: 625,  locked: true },
            { id: 'groceries', label: 'Groceries', amount: 150,  locked: false },
            { id: 'misc',      label: 'Misc',      amount: 125,  locked: false }
          ]
        },
        check2: {
          label: 'Growth Check',
          income: 3000,
          allocations: [
            { id: 'nov_fund',    label: 'Nov Fund',       amount: 500,  locked: false },
            { id: 'living_room', label: 'Living Room',    amount: 400,  locked: false },
            { id: 'emergency',   label: 'Emergency Fund', amount: 400,  locked: false },
            { id: 'car2',        label: 'Car Note',       amount: 625,  locked: false }
          ]
        }
      },
      lup_purchases: [
        { id: uuid(), name: 'Cream / Oatmeal Rug',   estimatedCost: 350,  priority: 'High',   status: 'saving',    targetMonth: 'June 2025',     notes: '5x8 or 8x10, neutral tone to anchor the space', link: '', order: 0, createdAt: Date.now() },
        { id: uuid(), name: 'TV Mount',              estimatedCost: 80,   priority: 'High',   status: 'wishlist',  targetMonth: 'June 2025',     notes: 'Full-motion mount, up to 65"', link: '', order: 1, createdAt: Date.now() },
        { id: uuid(), name: 'Gallery Frames',        estimatedCost: 120,  priority: 'Medium', status: 'wishlist',  targetMonth: 'July 2025',     notes: 'Set of 8-10 matching frames, gallery wall above couch', link: '', order: 2, createdAt: Date.now() },
        { id: uuid(), name: 'Floor Lamp',            estimatedCost: 250,  priority: 'Medium', status: 'wishlist',  targetMonth: 'July 2025',     notes: 'Warm arc lamp, linen shade preferred', link: '', order: 3, createdAt: Date.now() },
        { id: uuid(), name: 'Ambient Lighting',      estimatedCost: 200,  priority: 'Medium', status: 'wishlist',  targetMonth: 'August 2025',   notes: 'LED strips or smart bulbs for warm ambiance', link: '', order: 4, createdAt: Date.now() },
        { id: uuid(), name: 'Fleur Coffee Table',    estimatedCost: 1800, priority: 'Low',    status: 'wishlist',  targetMonth: 'December 2025', notes: 'Organic modern style — this is the centerpiece', link: '', order: 5, createdAt: Date.now() }
      ],
      lup_vision: [],
      lup_weekly: {
        weekStart: Store._getMondayStr(),
        streak: 0,
        tasks: [
          { id: 'task-savings',    label: 'Update savings totals',       category: 'finance',      completed: false },
          { id: 'task-spending',   label: 'Review spending this week',   category: 'finance',      completed: false },
          { id: 'task-vision',     label: 'Add inspiration photos',      category: 'vision',       completed: false },
          { id: 'task-progress',   label: 'Check progress bars',         category: 'tracking',     completed: false },
          { id: 'task-purchase',   label: 'Plan next purchase',          category: 'purchases',    completed: false },
          { id: 'task-space',      label: 'Clean / reset living space',  category: 'lifestyle',    completed: false }
        ],
        history: []
      },
      lup_timeline: [
        {
          id: 'mile-june',
          label: 'End of June',
          subtitle: 'Foundation pieces in place',
          targetDate: '2025-06-30',
          milestones: [
            { id: 'm1a', label: 'TV mounted on wall', complete: false },
            { id: 'm1b', label: 'Rug purchased and placed', complete: false },
            { id: 'm1c', label: '$1,500+ saved toward November fund', complete: false }
          ]
        },
        {
          id: 'mile-aug',
          label: 'August',
          subtitle: 'Atmosphere comes alive',
          targetDate: '2025-08-31',
          milestones: [
            { id: 'm2a', label: 'Lighting setup completed', complete: false },
            { id: 'm2b', label: 'Gallery wall started', complete: false },
            { id: 'm2c', label: 'Coffee table fund growing', complete: false }
          ]
        },
        {
          id: 'mile-nov',
          label: 'November',
          subtitle: 'The big goal reached',
          targetDate: '2025-11-30',
          milestones: [
            { id: 'm3a', label: '$4,700 fully saved', complete: false },
            { id: 'm3b', label: 'Apartment mostly complete', complete: false },
            { id: 'm3c', label: 'November costs covered', complete: false }
          ]
        },
        {
          id: 'mile-dec',
          label: 'December',
          subtitle: 'The crown jewel',
          targetDate: '2025-12-31',
          milestones: [
            { id: 'm4a', label: 'Savings on track assessment', complete: false },
            { id: 'm4b', label: 'Fleur coffee table purchased', complete: false },
            { id: 'm4c', label: 'Living room fully complete', complete: false }
          ]
        }
      ],
      lup_settings: {
        darkMode: false,
        lastSection: 'dashboard',
        monthlySavingsTarget: 900
      },
      lup_meta: {
        version: '1.0.0',
        installedAt: null,
        lastBackup: null
      }
    };
  },

  _getMondayStr() {
    const d = new Date();
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(d.setDate(diff));
    return monday.toISOString().split('T')[0];
  },

  init() {
    const defaults = this.getDefaults();
    for (const [key, def] of Object.entries(defaults)) {
      if (!localStorage.getItem(key)) {
        this.set(key, def);
      }
    }
    const meta = this.get('lup_meta');
    if (meta && !meta.installedAt) {
      meta.installedAt = new Date().toISOString();
      this.set('lup_meta', meta);
    }
  },

  exportAll() {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith('lup_')) {
        data[k] = this.get(k);
      }
    }
    return JSON.stringify(data, null, 2);
  },

  importAll(json) {
    const data = JSON.parse(json);
    const valid = Object.keys(data).every(k => k.startsWith('lup_'));
    if (!valid) throw new Error('Invalid backup file — keys must start with lup_');
    for (const [key, val] of Object.entries(data)) {
      if (key.startsWith('lup_')) this.set(key, val);
    }
  },

  resetAll() {
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith('lup_')) keys.push(k);
    }
    keys.forEach(k => localStorage.removeItem(k));
  },

  storageUsed() {
    let bytes = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith('lup_')) {
        bytes += (localStorage.getItem(k) || '').length * 2;
      }
    }
    return bytes;
  },

  /* ── Image helpers ── */
  compressImage(file, callback) {
    const maxWidth = 800;
    const quality = 0.7;
    const img = new Image();
    const reader = new FileReader();
    reader.onload = e => {
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const scale = Math.min(maxWidth / img.width, 1);
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        callback(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  },

  saveImage(dataUrl, section, caption) {
    const images = this.get('lup_vision') || [];
    const MAX = 25;
    if (images.length >= MAX) {
      throw new Error(`Vision board is full (max ${MAX} images). Delete some to add more.`);
    }
    const entry = {
      id: uuid(),
      section,
      dataUrl,
      caption: caption || '',
      order: images.length,
      addedAt: Date.now()
    };
    images.push(entry);
    const saved = this.set('lup_vision', images);
    if (!saved) throw new Error('Storage full — delete some images to free space.');
    return entry;
  },

  getImages(section) {
    const images = this.get('lup_vision') || [];
    return section ? images.filter(i => i.section === section) : images;
  },

  deleteImage(id) {
    const images = (this.get('lup_vision') || []).filter(i => i.id !== id);
    this.set('lup_vision', images);
  }
};
