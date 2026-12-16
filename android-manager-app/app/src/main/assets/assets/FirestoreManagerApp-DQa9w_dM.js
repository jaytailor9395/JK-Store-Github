import { $t as Timestamp, Bt as signInWithEmail, Dn as Plus, En as RefreshCw, Fn as LogOut, G as saveStoreConfig, Gn as Download, Gt as getCountFromServer, Hn as FolderOpen, Ht as startNativeApkDownload, In as Lock, It as db, Jn as Copy, Jt as limit, Kn as Database, Kt as getDoc, Ln as LoaderCircle, Lt as isNativeAndroidApk, Qn as CircleCheck, Qt as updateDoc, Rn as Layers, Rt as resetPasswordByEmail, Sn as Search, T as usePreferences, Ut as triggerNativeHaptic, V as parseApiJson, Vt as signInWithGoogle, W as resolveApiUrl, Wn as ExternalLink, Wt as deleteDoc, Xt as setDoc, Yn as Clock, Yt as query, Zt as startAfter, _n as Smartphone, ar as Bell, cn as UserCheck, cr as createLucideIcon, dn as Trash2, dr as require_react, en as Ye, er as ChevronRight, fr as __toESM, in as X, lr as require_jsx_runtime, mn as Store, nn as deleteField, nr as Check, or as ArrowLeft, qt as getDocs, rn as serverTimestamp, tn as collection, un as TriangleAlert, v as ThemeToggle3D, wn as Rocket, yn as ShieldCheck, zn as KeyRound, zt as shareNativeText } from "./index-Dtv28Eh8.js";
import { n as SlidersVertical, r as Save, t as UserX } from "./user-x-_Y3_LxJS.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Braces = createLucideIcon("braces", [["path", {
	d: "M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1",
	key: "ezmyqa"
}], ["path", {
	d: "M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1",
	key: "e1hn23"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Hammer = createLucideIcon("hammer", [
	["path", {
		d: "m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9",
		key: "1hayfq"
	}],
	["path", {
		d: "m18 15 4-4",
		key: "16gjal"
	}],
	["path", {
		d: "m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5",
		key: "15ts47"
	}]
]);
// src/services/firestoreManagerApi.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var KNOWN_FIRESTORE_COLLECTIONS = [
	{
		id: "apps",
		label: "Apps Catalog",
		description: "Published & draft APK listings in JK Store",
		primaryField: "name",
		secondaryField: "packageName",
		toggleField: "published",
		toggleLabel: "Published",
		autoUpdatedAt: true,
		subcollection: {
			name: "reviews",
			label: "Reviews"
		}
	},
	{
		id: "users",
		label: "Users",
		description: "Registered user profiles & account active status",
		primaryField: "displayName",
		secondaryField: "email",
		toggleField: "disabled",
		toggleLabel: "Disabled",
		autoUpdatedAt: true
	},
	{
		id: "storeReleases",
		label: "Store Releases",
		description: "Self-update APK releases pushed to users",
		primaryField: "title",
		secondaryField: "version",
		toggleField: "published",
		toggleLabel: "Published",
		autoUpdatedAt: true
	},
	{
		id: "notifications",
		label: "Notifications",
		description: "Broadcast announcements & push alerts",
		primaryField: "title",
		secondaryField: "kind",
		toggleField: "active",
		toggleLabel: "Active",
		autoUpdatedAt: false
	},
	{
		id: "storeConfig",
		label: "Store Config",
		description: "Live maintenance mode, branding & server URL",
		primaryField: "storeName",
		secondaryField: "tagline",
		toggleField: "maintenanceEnabled",
		toggleLabel: "Maintenance",
		autoUpdatedAt: true
	},
	{
		id: "supportTickets",
		label: "Support Tickets",
		description: "User complaints, reopen tickets & chat approval",
		primaryField: "subject",
		secondaryField: "userEmail",
		autoUpdatedAt: true,
		subcollection: {
			name: "messages",
			label: "Messages"
		}
	},
	{
		id: "deviceSessions",
		label: "Device Sessions",
		description: "Active logins & remote session revocations",
		primaryField: "userEmail",
		secondaryField: "deviceName",
		toggleField: "active",
		toggleLabel: "Active",
		autoUpdatedAt: false
	},
	{
		id: "securityAlerts",
		label: "Security Alerts",
		description: "Bot, spam & device integrity alerts",
		primaryField: "category",
		secondaryField: "userEmail",
		toggleField: "resolved",
		toggleLabel: "Resolved",
		autoUpdatedAt: false
	},
	{
		id: "activityLogs",
		label: "Activity Logs",
		description: "Sign-in, sign-out & audit timeline records",
		primaryField: "eventType",
		secondaryField: "userEmail",
		autoUpdatedAt: false
	},
	{
		id: "admins",
		label: "Admin Roles",
		description: "Authorized admin UID grant records",
		primaryField: "uid",
		secondaryField: "grantedBy",
		autoUpdatedAt: false
	}
];
var CUSTOM_PATHS_STORAGE_KEY = "jk_firestore_manager_custom_paths_v1";
function loadSavedCustomCollectionPaths() {
	try {
		const raw = localStorage.getItem(CUSTOM_PATHS_STORAGE_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return parsed.filter((x) => typeof x === "string" && isValidCollectionPath(x)).slice(0, 16);
	} catch {
		return [];
	}
}
function saveCustomCollectionPath(rawPath) {
	const clean = normalizePath(rawPath);
	if (!isValidCollectionPath(clean)) return loadSavedCustomCollectionPaths();
	const next = [clean, ...loadSavedCustomCollectionPaths().filter((p) => p !== clean)].slice(0, 16);
	try {
		localStorage.setItem(CUSTOM_PATHS_STORAGE_KEY, JSON.stringify(next));
	} catch {}
	return next;
}
function normalizePath(rawPath) {
	return rawPath.trim().replace(/^\/+|\/+$/g, "").replace(/\/{2,}/g, "/");
}
function isValidCollectionPath(rawPath) {
	const clean = normalizePath(rawPath);
	if (!clean) return false;
	const parts = clean.split("/");
	if (parts.length % 2 === 0) return false;
	return parts.every((seg) => /^[a-zA-Z0-9._-]{1,128}$/.test(seg));
}
function getDescriptorForPath(collectionPath) {
	const clean = normalizePath(collectionPath);
	const exact = KNOWN_FIRESTORE_COLLECTIONS.find((c) => c.id === clean);
	if (exact) return exact;
	if (clean.endsWith("/reviews")) return {
		id: clean,
		label: "App Reviews",
		description: "Subcollection reviews for app",
		primaryField: "userName",
		secondaryField: "comment",
		toggleField: "visible",
		toggleLabel: "Visible",
		autoUpdatedAt: true
	};
	if (clean.endsWith("/messages")) return {
		id: clean,
		label: "Ticket Messages",
		description: "Support chat messages inside ticket",
		primaryField: "senderName",
		secondaryField: "text",
		autoUpdatedAt: false
	};
}
function isTimestampLike(val) {
	return typeof val === "object" && val !== null && typeof val.toDate === "function" && typeof val.seconds === "number";
}
function serializeValueToJsonSafe(val) {
	if (val === null || val === void 0) return null;
	if (isTimestampLike(val)) return val.toDate().toISOString();
	if (val instanceof Date) return val.toISOString();
	if (Array.isArray(val)) return val.map(serializeValueToJsonSafe);
	if (typeof val === "object") {
		const out = {};
		for (const [k, v] of Object.entries(val)) out[k] = serializeValueToJsonSafe(v);
		return out;
	}
	return val;
}
function classifyFirestoreValue(val) {
	if (val === null || val === void 0) return {
		type: "null",
		value: null
	};
	if (isTimestampLike(val)) return {
		type: "timestamp",
		value: val.toDate().toISOString()
	};
	if (val instanceof Date) return {
		type: "timestamp",
		value: val.toISOString()
	};
	if (typeof val === "boolean") return {
		type: "boolean",
		value: val
	};
	if (typeof val === "number") return {
		type: "number",
		value: val
	};
	if (typeof val === "string") return {
		type: "string",
		value: val
	};
	if (Array.isArray(val)) return {
		type: "array",
		value: serializeValueToJsonSafe(val)
	};
	if (typeof val === "object") return {
		type: "map",
		value: serializeValueToJsonSafe(val)
	};
	return {
		type: "string",
		value: String(val)
	};
}
function serializeDocFields(data) {
	const out = {};
	const keys = Object.keys(data).sort((a, b) => a.localeCompare(b));
	for (const key of keys) out[key] = classifyFirestoreValue(data[key]);
	return out;
}
function deserializeFieldValue(type, raw) {
	if (type === "null") return null;
	if (type === "boolean") return Boolean(raw);
	if (type === "number") {
		const n = typeof raw === "number" ? raw : Number(String(raw ?? "0").trim());
		return Number.isFinite(n) ? n : 0;
	}
	if (type === "timestamp") {
		if (raw === "__SERVER_TIMESTAMP__") return serverTimestamp();
		if (typeof raw === "string" && raw.trim()) {
			const ms = Date.parse(raw.trim());
			if (Number.isFinite(ms)) return Timestamp.fromDate(new Date(ms));
		}
		return serverTimestamp();
	}
	if (type === "array") {
		if (Array.isArray(raw)) return raw;
		if (typeof raw === "string") {
			const parsed = JSON.parse(raw || "[]");
			if (!Array.isArray(parsed)) throw new Error("Array field must be valid JSON array.");
			return parsed;
		}
		return [];
	}
	if (type === "map") {
		if (typeof raw === "object" && raw !== null && !Array.isArray(raw)) return raw;
		if (typeof raw === "string") {
			const parsed = JSON.parse(raw || "{}");
			if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error("Map field must be valid JSON object.");
			return parsed;
		}
		return {};
	}
	return String(raw ?? "");
}
function buildDocSummary(id, data, descriptor) {
	const titleCandidate = (descriptor?.primaryField ? data[descriptor.primaryField] : void 0) ?? data.name ?? data.title ?? data.subject ?? data.displayName ?? data.email ?? data.userEmail ?? data.storeName ?? id;
	const subCandidate = (descriptor?.secondaryField ? data[descriptor.secondaryField] : void 0) ?? data.email ?? data.userEmail ?? data.packageName ?? data.version ?? data.category ?? data.kind ?? "";
	const rawTs = data.updatedAt ?? data.createdAt ?? data.lastActiveAt ?? data.loginAt;
	let updatedIso = "";
	if (isTimestampLike(rawTs)) updatedIso = rawTs.toDate().toISOString();
	else if (typeof rawTs === "string") updatedIso = rawTs;
	return {
		title: typeof titleCandidate === "string" && titleCandidate.trim() ? titleCandidate.trim() : id,
		sub: typeof subCandidate === "string" ? subCandidate.trim() : "",
		updatedIso
	};
}
async function fetchCollectionCount(collectionPath) {
	const clean = normalizePath(collectionPath);
	if (!isValidCollectionPath(clean)) return 0;
	const colRef = collection(db, clean);
	return (await getCountFromServer(colRef)).data().count;
}
async function fetchCollectionDocsPage(collectionPath, pageSize = 25, cursor) {
	const clean = normalizePath(collectionPath);
	if (!isValidCollectionPath(clean)) throw new Error("Invalid Firestore collection path. Must have an odd number of segments (e.g. \"apps\" or \"apps/my-app/reviews\").");
	const colRef = collection(db, clean);
	const descriptor = getDescriptorForPath(clean);
	const safeLimit = Math.max(1, Math.min(50, pageSize));
	const q = cursor ? query(colRef, startAfter(cursor), limit(safeLimit + 1)) : query(colRef, limit(safeLimit + 1));
	const snap = await getDocs(q);
	const hasMore = snap.docs.length > safeLimit;
	const pageDocs = hasMore ? snap.docs.slice(0, safeLimit) : snap.docs;
	const lastCursor = pageDocs.length > 0 ? pageDocs[pageDocs.length - 1] : null;
	return {
		docs: pageDocs.map((d) => {
			const rawData = d.data() || {};
			const summary = buildDocSummary(d.id, rawData, descriptor);
			return {
				id: d.id,
				path: d.ref.path,
				data: rawData,
				fields: serializeDocFields(rawData),
				summaryTitle: summary.title,
				summarySub: summary.sub,
				updatedIso: summary.updatedIso,
				snapshot: d
			};
		}),
		lastCursor,
		hasMore
	};
}
async function fetchSingleFirestoreDoc(docPath) {
	const clean = normalizePath(docPath);
	if (clean.split("/").length % 2 !== 0) throw new Error("Document path must have an even number of segments (e.g. \"storeConfig/public\").");
	const ref = Ye(db, clean);
	const snap = await getDoc(ref);
	return snap.exists() ? snap.data() : null;
}
async function saveFirestoreDocFromFields(collectionPath, docId, fields, options) {
	const cleanCol = normalizePath(collectionPath);
	const cleanId = docId.trim();
	if (!isValidCollectionPath(cleanCol)) throw new Error("Invalid collection path.");
	if (!/^[a-zA-Z0-9._-]{1,128}$/.test(cleanId)) throw new Error("Document ID may only contain letters, numbers, \".\", \"_\", or \"-\".");
	const ref = Ye(db, cleanCol, cleanId);
	const payload = {};
	for (const [k, field] of Object.entries(fields)) {
		if (!k.trim()) continue;
		payload[k.trim()] = deserializeFieldValue(field.type, field.value);
	}
	if (options.isNew) {
		if ("id" in payload && !payload.id) payload.id = cleanId;
		if (!("createdAt" in payload) && (cleanCol === "apps" || cleanCol === "storeReleases" || cleanCol === "notifications" || cleanCol === "admins")) payload.createdAt = serverTimestamp();
		if (options.autoUpdatedAt || "updatedAt" in payload) payload.updatedAt = serverTimestamp();
		await setDoc(ref, payload);
	} else {
		if (options.autoUpdatedAt || "updatedAt" in payload) payload.updatedAt = serverTimestamp();
		if (options.deletedKeys && options.deletedKeys.length > 0) {
			for (const dk of options.deletedKeys) if (dk && !(dk in payload)) payload[dk] = deleteField();
		}
		await updateDoc(ref, payload);
	}
}
async function saveFirestoreDocFromRawJson(collectionPath, docId, jsonText, options) {
	const parsed = JSON.parse(jsonText);
	if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error("Document JSON must be a plain JSON object.");
	const fields = {};
	for (const [k, v] of Object.entries(parsed)) if (typeof v === "string" && (k === "createdAt" || k === "updatedAt" || k === "loginAt" || k === "lastActiveAt" || k === "logoutAt") && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(v)) fields[k] = {
		type: "timestamp",
		value: v
	};
	else fields[k] = classifyFirestoreValue(v);
	const deletedKeys = (options.originalKeys || []).filter((k) => !(k in fields));
	await saveFirestoreDocFromFields(collectionPath, docId, fields, {
		isNew: options.isNew,
		autoUpdatedAt: options.autoUpdatedAt,
		deletedKeys
	});
}
async function patchFirestoreField(docPath, fieldName, value, autoUpdatedAt = false) {
	const clean = normalizePath(docPath);
	const ref = Ye(db, clean);
	const updatePayload = { [fieldName]: value };
	if (autoUpdatedAt) updatePayload.updatedAt = serverTimestamp();
	await updateDoc(ref, updatePayload);
}
async function deleteFirestoreDocByPath(docPath) {
	const clean = normalizePath(docPath);
	if (clean.split("/").length % 2 !== 0) throw new Error("Cannot delete: path must point to a document.");
	await deleteDoc(Ye(db, clean));
}
function buildDocTemplate(collectionPath, docId, adminUid) {
	const clean = normalizePath(collectionPath);
	if (clean === "apps") return {
		id: {
			type: "string",
			value: docId
		},
		name: {
			type: "string",
			value: "New App"
		},
		packageName: {
			type: "string",
			value: `com.jkstore.${docId.replace(/[^a-zA-Z0-9._-]/g, "").toLowerCase() || "app"}`
		},
		developer: {
			type: "string",
			value: "JK Store Verified"
		},
		category: {
			type: "string",
			value: "Tools"
		},
		tagline: {
			type: "string",
			value: "Verified free Android app"
		},
		description: {
			type: "string",
			value: "App description."
		},
		iconUrl: {
			type: "string",
			value: "https://"
		},
		bannerUrl: {
			type: "string",
			value: ""
		},
		screenshots: {
			type: "array",
			value: []
		},
		downloadUrl: {
			type: "string",
			value: "https://"
		},
		githubRepo: {
			type: "string",
			value: ""
		},
		version: {
			type: "string",
			value: "1.0.0"
		},
		versionCode: {
			type: "number",
			value: 1
		},
		fileSize: {
			type: "string",
			value: "12 MB"
		},
		minAndroid: {
			type: "string",
			value: "Android 8.0+"
		},
		whatsNew: {
			type: "string",
			value: "Initial release."
		},
		versionHistory: {
			type: "array",
			value: []
		},
		featured: {
			type: "boolean",
			value: false
		},
		published: {
			type: "boolean",
			value: false
		},
		downloadsCount: {
			type: "number",
			value: 0
		},
		ratingSum: {
			type: "number",
			value: 0
		},
		ratingCount: {
			type: "number",
			value: 0
		},
		createdBy: {
			type: "string",
			value: adminUid
		},
		createdAt: {
			type: "timestamp",
			value: "__SERVER_TIMESTAMP__"
		},
		updatedAt: {
			type: "timestamp",
			value: "__SERVER_TIMESTAMP__"
		}
	};
	if (clean === "notifications") return {
		id: {
			type: "string",
			value: docId
		},
		title: {
			type: "string",
			value: ""
		},
		body: {
			type: "string",
			value: ""
		},
		kind: {
			type: "string",
			value: "announcement"
		},
		targetAppId: {
			type: "string",
			value: ""
		},
		actionUrl: {
			type: "string",
			value: ""
		},
		active: {
			type: "boolean",
			value: true
		},
		createdBy: {
			type: "string",
			value: adminUid
		},
		createdAt: {
			type: "timestamp",
			value: "__SERVER_TIMESTAMP__"
		}
	};
	if (clean === "storeReleases") return {
		id: {
			type: "string",
			value: docId
		},
		version: {
			type: "string",
			value: "1.0.0"
		},
		versionCode: {
			type: "number",
			value: 100
		},
		title: {
			type: "string",
			value: "JK Store Update"
		},
		changelog: {
			type: "string",
			value: "Improvements and bug fixes."
		},
		downloadUrl: {
			type: "string",
			value: "https://"
		},
		fileSize: {
			type: "string",
			value: "24 MB"
		},
		sha256: {
			type: "string",
			value: ""
		},
		mandatory: {
			type: "boolean",
			value: false
		},
		published: {
			type: "boolean",
			value: true
		},
		createdBy: {
			type: "string",
			value: adminUid
		},
		createdAt: {
			type: "timestamp",
			value: "__SERVER_TIMESTAMP__"
		},
		updatedAt: {
			type: "timestamp",
			value: "__SERVER_TIMESTAMP__"
		}
	};
	if (clean === "storeConfig") return {
		storeName: {
			type: "string",
			value: "JK Store"
		},
		tagline: {
			type: "string",
			value: "Verified free apps & instant updates"
		},
		githubOwner: {
			type: "string",
			value: "jaytailor9395"
		},
		githubRepo: {
			type: "string",
			value: "JK-Store-Github"
		},
		githubBranch: {
			type: "string",
			value: "main"
		},
		assetsPath: {
			type: "string",
			value: "assets"
		},
		maintenanceEnabled: {
			type: "boolean",
			value: false
		},
		maintenanceTitle: {
			type: "string",
			value: "We are upgrading JK Store"
		},
		maintenanceMessage: {
			type: "string",
			value: "Scheduled improvements are underway."
		},
		maintenanceEta: {
			type: "string",
			value: "Back online shortly"
		},
		maintenanceTheme: {
			type: "string",
			value: "emerald"
		},
		maintenanceProgress: {
			type: "number",
			value: 65
		},
		maintenanceShowProgress: {
			type: "boolean",
			value: true
		},
		maintenanceSupportEmail: {
			type: "string",
			value: ""
		},
		updatedAt: {
			type: "timestamp",
			value: "__SERVER_TIMESTAMP__"
		}
	};
	if (clean === "users") return {
		uid: {
			type: "string",
			value: docId
		},
		displayName: {
			type: "string",
			value: "Member"
		},
		email: {
			type: "string",
			value: "user@example.com"
		},
		photoURL: {
			type: "string",
			value: ""
		},
		disabled: {
			type: "boolean",
			value: false
		},
		createdAt: {
			type: "timestamp",
			value: "__SERVER_TIMESTAMP__"
		},
		updatedAt: {
			type: "timestamp",
			value: "__SERVER_TIMESTAMP__"
		}
	};
	if (clean === "supportTickets") return {
		id: {
			type: "string",
			value: docId
		},
		trackingCode: {
			type: "string",
			value: "JKS-00-1000"
		},
		userId: {
			type: "string",
			value: adminUid
		},
		userEmail: {
			type: "string",
			value: ""
		},
		userName: {
			type: "string",
			value: "Member"
		},
		category: {
			type: "string",
			value: "General"
		},
		subject: {
			type: "string",
			value: "Support Ticket"
		},
		description: {
			type: "string",
			value: "Ticket details."
		},
		priority: {
			type: "string",
			value: "normal"
		},
		status: {
			type: "string",
			value: "open"
		},
		chatStatus: {
			type: "string",
			value: "none"
		},
		deviceName: {
			type: "string",
			value: "Android Device"
		},
		adminNotes: {
			type: "string",
			value: ""
		},
		createdAt: {
			type: "timestamp",
			value: "__SERVER_TIMESTAMP__"
		},
		updatedAt: {
			type: "timestamp",
			value: "__SERVER_TIMESTAMP__"
		}
	};
	if (clean === "admins") return {
		uid: {
			type: "string",
			value: docId
		},
		grantedBy: {
			type: "string",
			value: adminUid
		},
		createdAt: {
			type: "timestamp",
			value: "__SERVER_TIMESTAMP__"
		}
	};
	return {
		id: {
			type: "string",
			value: docId
		},
		title: {
			type: "string",
			value: ""
		},
		createdAt: {
			type: "timestamp",
			value: "__SERVER_TIMESTAMP__"
		},
		updatedAt: {
			type: "timestamp",
			value: "__SERVER_TIMESTAMP__"
		}
	};
}
function formatFirestoreTime(iso) {
	if (!iso) return "—";
	const ms = Date.parse(iso);
	if (!Number.isFinite(ms)) return iso;
	return new Intl.DateTimeFormat("en-IN", {
		dateStyle: "medium",
		timeStyle: "short"
	}).format(new Date(ms));
}
// src/components/FirestoreManagerApp.tsx
var import_jsx_runtime = require_jsx_runtime();
var MANAGER_APK_LAST_BUILD_KEY = "jk_manager_apk_last_build_v1";
function formatBytesShort(bytes) {
	if (!bytes || bytes <= 0) return "—";
	return `${(bytes / 1048576).toFixed(2)} MB`;
}
function FirestoreManagerApp({ user, isAdmin, storeConfig, isStandaloneApk = false, onNotify, onSignOut, onOpenStorefront }) {
	const { theme, toggleTheme } = usePreferences();
	const [activeTab, setActiveTab] = (0, import_react.useState)("collections");
	const [loginEmail, setLoginEmail] = (0, import_react.useState)("jayinoxticwala@gmail.com");
	const [loginPassword, setLoginPassword] = (0, import_react.useState)("");
	const [authBusy, setAuthBusy] = (0, import_react.useState)(false);
	const [authError, setAuthError] = (0, import_react.useState)("");
	const [countsMap, setCountsMap] = (0, import_react.useState)({});
	const [loadingCounts, setLoadingCounts] = (0, import_react.useState)(false);
	const [customPathInput, setCustomPathInput] = (0, import_react.useState)("");
	const [savedCustomPaths, setSavedCustomPaths] = (0, import_react.useState)(() => loadSavedCustomCollectionPaths());
	const [selectedCollection, setSelectedCollection] = (0, import_react.useState)("apps");
	const [docs, setDocs] = (0, import_react.useState)([]);
	const [docsLoading, setDocsLoading] = (0, import_react.useState)(false);
	const [docsError, setDocsError] = (0, import_react.useState)("");
	const [lastCursor, setLastCursor] = (0, import_react.useState)(null);
	const [hasMoreDocs, setHasMoreDocs] = (0, import_react.useState)(false);
	const [docSearchQuery, setDocSearchQuery] = (0, import_react.useState)("");
	const [togglingDocId, setTogglingDocId] = (0, import_react.useState)(null);
	const [editingDoc, setEditingDoc] = (0, import_react.useState)(null);
	const [creatingNewDoc, setCreatingNewDoc] = (0, import_react.useState)(false);
	const [newDocIdInput, setNewDocIdInput] = (0, import_react.useState)("");
	const [editorMode, setEditorMode] = (0, import_react.useState)("visual");
	const [draftFields, setDraftFields] = (0, import_react.useState)({});
	const [originalFieldKeys, setOriginalFieldKeys] = (0, import_react.useState)([]);
	const [rawJsonText, setRawJsonText] = (0, import_react.useState)("{}");
	const [savingDoc, setSavingDoc] = (0, import_react.useState)(false);
	const [deletingDoc, setDeletingDoc] = (0, import_react.useState)(false);
	const [confirmDeleteOpen, setConfirmDeleteOpen] = (0, import_react.useState)(false);
	const [addFieldName, setAddFieldName] = (0, import_react.useState)("");
	const [addFieldType, setAddFieldType] = (0, import_react.useState)("string");
	const [cloneModalOpen, setCloneModalOpen] = (0, import_react.useState)(false);
	const [cloneDocId, setCloneDocId] = (0, import_react.useState)("");
	const [quickConfigLoading, setQuickConfigLoading] = (0, import_react.useState)(false);
	const [quickConfigSaving, setQuickConfigSaving] = (0, import_react.useState)(false);
	const [quickMaintenance, setQuickMaintenance] = (0, import_react.useState)(storeConfig.maintenanceEnabled);
	const [quickStoreName, setQuickStoreName] = (0, import_react.useState)(storeConfig.storeName);
	const [quickTagline, setQuickTagline] = (0, import_react.useState)(storeConfig.tagline);
	const [quickMaintMsg, setQuickMaintMsg] = (0, import_react.useState)(storeConfig.maintenanceMessage);
	const [quickBroadcastTitle, setQuickBroadcastTitle] = (0, import_react.useState)("");
	const [quickBroadcastBody, setQuickBroadcastBody] = (0, import_react.useState)("");
	const [quickBroadcastSaving, setQuickBroadcastSaving] = (0, import_react.useState)(false);
	const [managerAppName, setManagerAppName] = (0, import_react.useState)("JK Manager");
	const [managerVersion, setManagerVersion] = (0, import_react.useState)(() => {
		try {
			return JSON.parse(localStorage.getItem(MANAGER_APK_LAST_BUILD_KEY) || "{}").version || "1.0.0";
		} catch {
			return "1.0.0";
		}
	});
	const [managerCode, setManagerCode] = (0, import_react.useState)(() => {
		try {
			const saved = JSON.parse(localStorage.getItem(MANAGER_APK_LAST_BUILD_KEY) || "{}");
			return saved.versionCode && saved.versionCode >= 1 ? saved.versionCode : 100;
		} catch {
			return 100;
		}
	});
	const [buildingManagerApk, setBuildingManagerApk] = (0, import_react.useState)(false);
	const [pollingManagerApk, setPollingManagerApk] = (0, import_react.useState)(false);
	const [managerApkStatus, setManagerApkStatus] = (0, import_react.useState)(null);
	const expectedManagerCommitRef = (0, import_react.useRef)("");
	const descriptor = (0, import_react.useMemo)(() => getDescriptorForPath(selectedCollection), [selectedCollection]);
	const loadAllCollectionCounts = (0, import_react.useCallback)(async () => {
		if (!user || !isAdmin) return;
		setLoadingCounts(true);
		try {
			const entries = await Promise.all(KNOWN_FIRESTORE_COLLECTIONS.map(async (c) => {
				try {
					const count = await fetchCollectionCount(c.id);
					return [c.id, count];
				} catch {
					return [c.id, null];
				}
			}));
			const next = {};
			for (const [k, v] of entries) next[k] = v;
			setCountsMap(next);
		} finally {
			setLoadingCounts(false);
		}
	}, [user, isAdmin]);
	const loadCollectionDocs = (0, import_react.useCallback)(async (colPath, append = false, cursor) => {
		if (!user || !isAdmin) return;
		setDocsLoading(true);
		setDocsError("");
		try {
			const res = await fetchCollectionDocsPage(colPath, 25, append ? cursor : null);
			setDocs((prev) => append ? [...prev, ...res.docs] : res.docs);
			setLastCursor(res.lastCursor);
			setHasMoreDocs(res.hasMore);
		} catch (err) {
			setDocsError(err instanceof Error ? err.message : "Unable to load documents from Firestore.");
		} finally {
			setDocsLoading(false);
		}
	}, [user, isAdmin]);
	const loadQuickStoreConfig = (0, import_react.useCallback)(async () => {
		if (!user || !isAdmin) return;
		setQuickConfigLoading(true);
		try {
			const data = await fetchSingleFirestoreDoc("storeConfig/public");
			if (data) {
				setQuickMaintenance(Boolean(data.maintenanceEnabled));
				if (typeof data.storeName === "string") setQuickStoreName(data.storeName);
				if (typeof data.tagline === "string") setQuickTagline(data.tagline);
				if (typeof data.maintenanceMessage === "string") setQuickMaintMsg(data.maintenanceMessage);
			}
		} catch {} finally {
			setQuickConfigLoading(false);
		}
	}, [user, isAdmin]);
	(0, import_react.useEffect)(() => {
		if (!user || !isAdmin) return;
		loadAllCollectionCounts();
		loadQuickStoreConfig();
	}, [
		user,
		isAdmin,
		loadAllCollectionCounts,
		loadQuickStoreConfig
	]);
	(0, import_react.useEffect)(() => {
		if (!user || !isAdmin || activeTab !== "docs") return;
		loadCollectionDocs(selectedCollection, false, null);
	}, [
		user,
		isAdmin,
		activeTab,
		selectedCollection,
		loadCollectionDocs
	]);
	const openCollection = (colPath) => {
		const clean = normalizePath(colPath);
		if (!isValidCollectionPath(clean)) {
			onNotify("Invalid collection path. Use odd path segments like \"apps\" or \"apps/id/reviews\".", "error");
			return;
		}
		triggerNativeHaptic();
		if (!KNOWN_FIRESTORE_COLLECTIONS.some((c) => c.id === clean)) setSavedCustomPaths(saveCustomCollectionPath(clean));
		setSelectedCollection(clean);
		setDocSearchQuery("");
		setEditingDoc(null);
		setCreatingNewDoc(false);
		setActiveTab("docs");
	};
	const openDocEditor = (entry) => {
		triggerNativeHaptic();
		setCreatingNewDoc(false);
		setEditingDoc(entry);
		setDraftFields({ ...entry.fields });
		setOriginalFieldKeys(Object.keys(entry.fields));
		setRawJsonText(JSON.stringify(serializeValueToJsonSafe(entry.data), null, 2));
		setEditorMode("visual");
		setConfirmDeleteOpen(false);
		setCloneModalOpen(false);
		setAddFieldName("");
	};
	const openCreateDoc = () => {
		if (!user) return;
		triggerNativeHaptic();
		const generatedId = `doc_${Date.now().toString(36)}`;
		const template = buildDocTemplate(selectedCollection, generatedId, user.uid);
		const plain = {};
		for (const [k, f] of Object.entries(template)) plain[k] = f.value === "__SERVER_TIMESTAMP__" ? (/* @__PURE__ */ new Date()).toISOString() : f.value;
		setEditingDoc(null);
		setCreatingNewDoc(true);
		setNewDocIdInput(generatedId);
		setDraftFields(template);
		setOriginalFieldKeys([]);
		setRawJsonText(JSON.stringify(plain, null, 2));
		setEditorMode("visual");
		setConfirmDeleteOpen(false);
		setCloneModalOpen(false);
		setAddFieldName("");
	};
	const closeEditor = () => {
		setEditingDoc(null);
		setCreatingNewDoc(false);
		setConfirmDeleteOpen(false);
		setCloneModalOpen(false);
	};
	const handleSaveDoc = async () => {
		if (!user || !isAdmin) return;
		const targetId = creatingNewDoc ? newDocIdInput.trim() : editingDoc?.id || "";
		if (!targetId) {
			onNotify("Document ID is required.", "error");
			return;
		}
		setSavingDoc(true);
		try {
			if (editorMode === "json") await saveFirestoreDocFromRawJson(selectedCollection, targetId, rawJsonText, {
				isNew: creatingNewDoc,
				autoUpdatedAt: descriptor?.autoUpdatedAt,
				originalKeys: creatingNewDoc ? [] : originalFieldKeys
			});
			else await saveFirestoreDocFromFields(selectedCollection, targetId, draftFields, {
				isNew: creatingNewDoc,
				autoUpdatedAt: descriptor?.autoUpdatedAt,
				deletedKeys: creatingNewDoc ? [] : originalFieldKeys
			});
			triggerNativeHaptic();
			onNotify(creatingNewDoc ? `Created ${selectedCollection}/${targetId}` : `Saved ${selectedCollection}/${targetId}`, "success");
			closeEditor();
			await loadCollectionDocs(selectedCollection, false, null);
			loadAllCollectionCounts();
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Failed to save document.", "error");
		} finally {
			setSavingDoc(false);
		}
	};
	const handleCloneDoc = async () => {
		const cleanId = cloneDocId.trim();
		if (!/^[a-zA-Z0-9._-]{1,128}$/.test(cleanId)) {
			onNotify("Clone ID may only use letters, numbers, \".\", \"_\", or \"-\".", "error");
			return;
		}
		setSavingDoc(true);
		try {
			const clonedFields = { ...draftFields };
			if ("id" in clonedFields) clonedFields.id = {
				type: "string",
				value: cleanId
			};
			await saveFirestoreDocFromFields(selectedCollection, cleanId, clonedFields, {
				isNew: true,
				autoUpdatedAt: descriptor?.autoUpdatedAt
			});
			onNotify(`Cloned into ${selectedCollection}/${cleanId}`, "success");
			setCloneModalOpen(false);
			setCloneDocId("");
			closeEditor();
			await loadCollectionDocs(selectedCollection, false, null);
			loadAllCollectionCounts();
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Clone failed.", "error");
		} finally {
			setSavingDoc(false);
		}
	};
	const handleDeleteDoc = async () => {
		if (!editingDoc) return;
		setDeletingDoc(true);
		try {
			await deleteFirestoreDocByPath(editingDoc.path);
			triggerNativeHaptic();
			onNotify(`Deleted ${editingDoc.path}`, "success");
			closeEditor();
			await loadCollectionDocs(selectedCollection, false, null);
			loadAllCollectionCounts();
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Failed to delete document.", "error");
		} finally {
			setDeletingDoc(false);
		}
	};
	const handleQuickToggleField = async (entry) => {
		if (!descriptor?.toggleField) return;
		const fieldName = descriptor.toggleField;
		const current = Boolean(entry.data[fieldName]);
		setTogglingDocId(entry.id);
		try {
			await patchFirestoreField(entry.path, fieldName, !current, descriptor.autoUpdatedAt);
			triggerNativeHaptic();
			setDocs((prev) => prev.map((d) => d.id === entry.id ? {
				...d,
				data: {
					...d.data,
					[fieldName]: !current
				},
				fields: {
					...d.fields,
					[fieldName]: {
						type: "boolean",
						value: !current
					}
				}
			} : d));
			onNotify(`${entry.id}: ${fieldName} -> ${String(!current)}`, "success");
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Toggle update failed.", "error");
		} finally {
			setTogglingDocId(null);
		}
	};
	const handleAddField = () => {
		const cleanKey = addFieldName.trim();
		if (!cleanKey) {
			onNotify("Enter a field name.", "error");
			return;
		}
		if (cleanKey in draftFields) {
			onNotify(`Field "${cleanKey}" already exists.`, "error");
			return;
		}
		const defaultVal = addFieldType === "boolean" ? false : addFieldType === "number" ? 0 : addFieldType === "array" ? [] : addFieldType === "map" ? {} : addFieldType === "null" ? null : addFieldType === "timestamp" ? "__SERVER_TIMESTAMP__" : "";
		setDraftFields((prev) => ({
			...prev,
			[cleanKey]: {
				type: addFieldType,
				value: defaultVal
			}
		}));
		setAddFieldName("");
	};
	const handleExportCollection = async () => {
		const payload = docs.map((d) => ({
			_id: d.id,
			_path: d.path,
			...serializeValueToJsonSafe(d.data)
		}));
		const text = JSON.stringify(payload, null, 2);
		if (isNativeAndroidApk()) {
			await shareNativeText(`${selectedCollection} JSON`, text);
			return;
		}
		const blob = new Blob([text], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `jk-${selectedCollection.replace(/\//g, "_")}-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`;
		a.click();
		URL.revokeObjectURL(url);
		onNotify(`Exported ${docs.length} documents from ${selectedCollection}.`, "success");
	};
	const handleSaveQuickControls = async () => {
		if (!user || !isAdmin) return;
		setQuickConfigSaving(true);
		try {
			await saveStoreConfig({
				...storeConfig,
				maintenanceEnabled: quickMaintenance,
				storeName: quickStoreName.trim().slice(0, 60) || storeConfig.storeName,
				tagline: quickTagline.trim().slice(0, 140) || storeConfig.tagline,
				maintenanceMessage: quickMaintMsg.trim().slice(0, 500) || storeConfig.maintenanceMessage
			});
			triggerNativeHaptic();
			onNotify("Store Config updated directly in Firestore!", "success");
			loadAllCollectionCounts();
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Failed updating Store Config.", "error");
		} finally {
			setQuickConfigSaving(false);
		}
	};
	const handleQuickBroadcast = async () => {
		if (!user || !isAdmin) return;
		const title = quickBroadcastTitle.trim();
		const body = quickBroadcastBody.trim();
		if (!title || !body) {
			onNotify("Enter both title and message for the Firestore notification.", "error");
			return;
		}
		setQuickBroadcastSaving(true);
		try {
			const id = `mgr_${Date.now().toString(36)}`;
			const template = buildDocTemplate("notifications", id, user.uid);
			template.title = {
				type: "string",
				value: title.slice(0, 100)
			};
			template.body = {
				type: "string",
				value: body.slice(0, 500)
			};
			await saveFirestoreDocFromFields("notifications", id, template, { isNew: true });
			setQuickBroadcastTitle("");
			setQuickBroadcastBody("");
			onNotify("Broadcast notification written to Firestore!", "success");
			loadAllCollectionCounts();
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Failed creating notification.", "error");
		} finally {
			setQuickBroadcastSaving(false);
		}
	};
	const fetchManagerApkStatus = (0, import_react.useCallback)(async (silent = true) => {
		if (!user || !isAdmin) return;
		try {
			const token = await user.getIdToken();
			const params = new URLSearchParams({
				appFlavor: "manager",
				owner: storeConfig.githubOwner || "jaytailor9395",
				repo: storeConfig.githubRepo || "JK-Store-Github",
				branch: storeConfig.githubBranch || "main",
				versionName: managerVersion.trim() || "1.0.0",
				versionCode: String(managerCode || 100),
				...expectedManagerCommitRef.current ? { expectedCommitSha: expectedManagerCommitRef.current } : {}
			});
			const resp = await fetch(resolveApiUrl(`/api/admin/build-apk/status?${params.toString()}`), { headers: { Authorization: `Bearer ${token}` } });
			if (!resp.ok) return;
			const data = await parseApiJson(resp, "Could not check Manager APK status.");
			setManagerApkStatus((prev) => ({
				...data,
				needsWorkflowScope: prev?.needsWorkflowScope,
				oneClickGithubUrl: prev?.oneClickGithubUrl,
				workflowYaml: data.workflowYaml || prev?.workflowYaml,
				workflowEditUrl: data.workflowEditUrl || prev?.workflowEditUrl,
				message: prev?.message
			}));
			if (data.status === "completed" && (data.conclusion !== "success" || Boolean(data.apkDownloadUrl)) || data.apkDownloadUrl) {
				expectedManagerCommitRef.current = "";
				setPollingManagerApk(false);
				if (!silent && data.apkDownloadUrl) onNotify(`${data.apkName || "JK Manager APK"} is ready to install!`, "success");
			}
		} catch {}
	}, [
		user,
		isAdmin,
		storeConfig,
		managerVersion,
		managerCode,
		onNotify
	]);
	(0, import_react.useEffect)(() => {
		if (activeTab !== "apk" || !user || !isAdmin) return;
		fetchManagerApkStatus(true);
	}, [
		activeTab,
		user,
		isAdmin,
		fetchManagerApkStatus
	]);
	(0, import_react.useEffect)(() => {
		if (!pollingManagerApk) return;
		const t = window.setInterval(() => {
			fetchManagerApkStatus(false);
		}, 1e4);
		return () => window.clearInterval(t);
	}, [pollingManagerApk, fetchManagerApkStatus]);
	const handleBuildManagerApk = async () => {
		if (!user || !isAdmin || buildingManagerApk) return;
		const ver = managerVersion.trim() || "1.0.0";
		if (!/^[0-9]+(?:\.[0-9]+){1,2}$/.test(ver)) {
			onNotify("Use version format like 1.0.0 or 1.2.0.", "error");
			return;
		}
		setBuildingManagerApk(true);
		try {
			const token = await user.getIdToken();
			const resp = await fetch(resolveApiUrl("/api/admin/build-apk"), {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`
				},
				body: JSON.stringify({
					appFlavor: "manager",
					owner: storeConfig.githubOwner || "jaytailor9395",
					repo: storeConfig.githubRepo || "JK-Store-Github",
					branch: storeConfig.githubBranch || "main",
					appName: managerAppName.trim() || "JK Manager",
					versionName: ver,
					versionCode: Math.max(1, Math.floor(managerCode || 100)),
					apiBaseUrl: storeConfig.liveApiServerUrl || void 0
				})
			});
			const data = await parseApiJson(resp, "Failed starting Manager APK build.");
			if (data.needsWorkflowScope) {
				setManagerApkStatus({
					status: "needs_workflow_scope",
					conclusion: null,
					runUrl: data.actionsUrl || "",
					apkDownloadUrl: "",
					apkName: "",
					apkSize: 0,
					needsWorkflowScope: true,
					oneClickGithubUrl: data.oneClickGithubUrl,
					workflowEditUrl: data.workflowEditUrl,
					workflowYaml: data.workflowYaml,
					workflowOutdated: true,
					message: data.message || "Manager Android source pushed to android-manager-app/. Click once to add the Manager workflow on GitHub."
				});
				onNotify("Manager source pushed! Click the 1-click button to enable GitHub APK build.", "success");
				return;
			}
			expectedManagerCommitRef.current = data.buildCommitSha || "";
			try {
				localStorage.setItem(MANAGER_APK_LAST_BUILD_KEY, JSON.stringify({
					version: ver,
					versionCode: managerCode
				}));
			} catch {}
			setManagerApkStatus({
				status: "queued",
				conclusion: null,
				runUrl: data.actionsUrl || "",
				apkDownloadUrl: "",
				apkName: data.expectedApkName || `JK-Manager-v${ver}-b${managerCode}.apk`,
				apkSize: 0,
				releaseTag: data.expectedReleaseTag || `manager-v${ver}-b${managerCode}`,
				versionName: ver,
				versionCode: managerCode,
				workflowOutdated: data.workflowOutdated,
				workflowEditUrl: data.workflowEditUrl,
				workflowYaml: data.workflowYaml
			});
			setPollingManagerApk(true);
			onNotify(`JK Manager APK build started (${data.expectedApkName || ver})!`, "success");
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Manager APK build error.", "error");
		} finally {
			setBuildingManagerApk(false);
		}
	};
	const handleCopyText = async (text, label) => {
		try {
			await navigator.clipboard.writeText(text);
			onNotify(`${label} copied!`, "success");
		} catch {
			onNotify(`Could not copy ${label}.`, "error");
		}
	};
	const filteredDocs = (0, import_react.useMemo)(() => {
		const q = docSearchQuery.trim().toLowerCase();
		if (!q) return docs;
		return docs.filter((d) => {
			if (d.id.toLowerCase().includes(q)) return true;
			if (d.summaryTitle.toLowerCase().includes(q)) return true;
			if (d.summarySub.toLowerCase().includes(q)) return true;
			return JSON.stringify(d.data).toLowerCase().includes(q);
		});
	}, [docs, docSearchQuery]);
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 flex flex-col items-center justify-center p-4 sm:p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-11 h-11 rounded-2xl bg-emerald-700 text-white flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-lg font-bold tracking-tight text-slate-900 dark:text-white",
							children: "JK Manager"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: "Firestore Studio · Admin App"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle3D, {
						theme,
						onToggle: toggleTheme,
						size: "compact"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-slate-600 dark:text-slate-300 leading-relaxed",
					children: "Sign in with your verified Admin account to browse, edit, and manage Firestore collections directly from mobile or desktop."
				}),
				authError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300",
					children: authError
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "space-y-3.5",
					onSubmit: async (e) => {
						e.preventDefault();
						setAuthError("");
						setAuthBusy(true);
						try {
							await signInWithEmail(loginEmail, loginPassword);
						} catch (err) {
							setAuthError(err instanceof Error ? err.message : "Sign-in failed. Check email & password.");
						} finally {
							setAuthBusy(false);
						}
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5",
							children: "Admin Email"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "email",
							required: true,
							value: loginEmail,
							onChange: (e) => setLoginEmail(e.target.value),
							className: "w-full h-11 px-3.5 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:border-emerald-600",
							placeholder: "jayinoxticwala@gmail.com"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 dark:text-slate-300",
								children: "Password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: async () => {
									if (!loginEmail.trim()) return;
									try {
										await resetPasswordByEmail(loginEmail);
										onNotify("Password reset email sent.", "success");
									} catch (err) {
										setAuthError(err instanceof Error ? err.message : "Could not send reset email.");
									}
								},
								className: "text-xs font-medium text-emerald-700 hover:underline",
								children: "Forgot password?"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "password",
							required: true,
							value: loginPassword,
							onChange: (e) => setLoginPassword(e.target.value),
							className: "w-full h-11 px-3.5 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:border-emerald-600",
							placeholder: "Enter password"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: authBusy,
							className: "w-full h-12 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors",
							children: [authBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sign In to JK Manager" })]
						})
					]
				}),
				!isStandaloneApk && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: authBusy,
					onClick: async () => {
						setAuthError("");
						setAuthBusy(true);
						try {
							await signInWithGoogle();
						} catch (err) {
							setAuthError(err instanceof Error ? err.message : "Google Sign-In failed.");
						} finally {
							setAuthBusy(false);
						}
					},
					className: "w-full h-11 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium flex items-center justify-center gap-2 transition-colors",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Continue with Google" })
				}),
				onOpenStorefront && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onOpenStorefront,
					className: "w-full h-10 text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white flex items-center justify-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Return to JK Store" })]
				})
			]
		})
	});
	if (!isAdmin) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 flex flex-col items-center justify-center p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 text-center space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 mx-auto flex items-center justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-6 h-6" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-lg font-bold",
							children: "Admin Access Required"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 font-mono",
							children: user.email
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-slate-600 dark:text-slate-300",
							children: "JK Manager only permits verified store administrator accounts to inspect or modify Firestore data."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onSignOut,
						className: "flex-1 h-11 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold flex items-center justify-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sign Out" })]
					}), onOpenStorefront && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onOpenStorefront,
						className: "flex-1 h-11 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold flex items-center justify-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open JK Store" })]
					})]
				})
			]
		})
	});
	const navItems = [
		{
			id: "collections",
			label: "Collections",
			icon: Database
		},
		{
			id: "docs",
			label: "Docs",
			icon: FolderOpen
		},
		{
			id: "controls",
			label: "Controls",
			icon: SlidersVertical
		},
		{
			id: "apk",
			label: "Manager APK",
			icon: Smartphone
		}
	];
	const totalLiveDocs = Object.values(countsMap).reduce((acc, val) => acc + (typeof val === "number" ? val : 0), 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 flex",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-30",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-14 px-5 flex items-center justify-between border-b border-slate-200 dark:border-slate-800",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-8 h-8 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "w-4 h-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-sm tracking-tight truncate",
								children: "JK Manager"
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "flex-1 p-3 space-y-1",
						children: [navItems.map((item) => {
							const Icon = item.icon;
							const active = activeTab === item.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerNativeHaptic();
									setActiveTab(item.id);
								},
								className: `w-full min-h-[44px] px-3.5 rounded-xl flex items-center gap-3 text-sm font-medium transition-colors whitespace-nowrap ${active ? "bg-emerald-700 text-white" : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label })]
							}, item.id);
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-4 mt-4 border-t border-slate-200 dark:border-slate-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "px-3 pb-2 text-[11px] font-semibold text-slate-400",
								children: "Quick Jump"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-0.5 max-h-60 overflow-y-auto",
								children: KNOWN_FIRESTORE_COLLECTIONS.slice(0, 6).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openCollection(c.id),
									className: `w-full min-h-[38px] px-3 rounded-lg flex items-center justify-between text-xs transition-colors ${activeTab === "docs" && selectedCollection === c.id ? "bg-slate-100 dark:bg-slate-800 font-semibold text-emerald-700 dark:text-emerald-400" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono truncate",
										children: c.id
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular-nums text-[11px] text-slate-400",
										children: typeof countsMap[c.id] === "number" ? countsMap[c.id] : "—"
									})]
								}, c.id))
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 border-t border-slate-200 dark:border-slate-800 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-2 py-1 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold text-slate-900 dark:text-white truncate",
									children: user.displayName || "Store Admin"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-mono text-slate-500 truncate",
									children: user.email
								})]
							}),
							onOpenStorefront && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenStorefront,
								className: "w-full min-h-[40px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Switch to JK Store" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onSignOut,
								className: "w-full min-h-[40px] px-3 rounded-xl text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center justify-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sign Out" })]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 lg:pl-64 flex flex-col min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "sticky top-0 z-30 h-14 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 lg:px-6 flex items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "lg:hidden w-8 h-8 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "w-4 h-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-base font-bold tracking-tight whitespace-nowrap truncate",
							children: activeTab === "collections" ? "JK Manager" : activeTab === "docs" ? selectedCollection : activeTab === "controls" ? "Quick Controls" : "Manager APK"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 shrink-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle3D, {
								theme,
								onToggle: toggleTheme,
								size: "compact"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerNativeHaptic();
									if (activeTab === "docs") loadCollectionDocs(selectedCollection, false, null);
									else loadAllCollectionCounts();
								},
								"aria-label": "Refresh Firestore",
								className: "min-w-[44px] min-h-[40px] px-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${loadingCounts || docsLoading ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Refresh"
								})]
							}),
							onOpenStorefront && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenStorefront,
								className: "lg:hidden min-w-[44px] min-h-[40px] px-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold flex items-center justify-center gap-1 whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Store" })]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					className: "flex-1 p-4 lg:p-6 pb-24 lg:pb-8 max-w-6xl w-full mx-auto space-y-5",
					children: [
						activeTab === "collections" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap items-center justify-between gap-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-xl font-bold tracking-tight text-balance",
										children: "Firestore Collections"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-slate-500 mt-0.5 tabular-nums",
										children: [
											"jk-store-github · ",
											KNOWN_FIRESTORE_COLLECTIONS.length,
											" collections ·",
											" ",
											totalLiveDocs,
											" indexed records"
										]
									})] })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: (e) => {
										e.preventDefault();
										openCollection(customPathInput);
									},
									className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-xs font-semibold text-slate-700 dark:text-slate-300",
											children: "Open Any Collection or Subcollection Path"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col sm:flex-row gap-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: customPathInput,
												onChange: (e) => setCustomPathInput(e.target.value),
												placeholder: "e.g. apps/appId/reviews or supportTickets/ticketId/messages",
												className: "flex-1 h-11 px-3.5 text-sm font-mono bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:border-emerald-600"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "submit",
												className: "h-11 px-5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold whitespace-nowrap shrink-0",
												children: "Open Path"
											})]
										}),
										savedCustomPaths.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2 pt-1 text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-400",
												children: "Recent paths:"
											}), savedCustomPaths.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => openCollection(p),
												className: "font-mono text-emerald-700 dark:text-emerald-400 hover:underline min-h-[32px]",
												children: p
											}, p))]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5",
									children: KNOWN_FIRESTORE_COLLECTIONS.map((col) => {
										const cnt = countsMap[col.id];
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => openCollection(col.id),
											className: "text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 rounded-2xl p-4 space-y-2 transition-colors min-h-[96px] flex flex-col justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
														className: "text-sm font-bold text-slate-900 dark:text-white truncate",
														children: col.label
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs font-mono text-emerald-700 dark:text-emerald-400 truncate",
														children: ["/", col.id]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-slate-400 shrink-0 mt-0.5" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2 text-xs text-slate-500",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: col.description
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono tabular-nums font-semibold text-slate-700 dark:text-slate-300 shrink-0",
													children: typeof cnt === "number" ? `${cnt} docs` : "—"
												})]
											})]
										}, col.id);
									})
								})
							]
						}),
						activeTab === "docs" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setActiveTab("collections"),
											"aria-label": "Back to Collections",
											className: "min-w-[44px] min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
												className: "text-lg font-bold font-mono truncate",
												children: ["/", selectedCollection]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-slate-500 tabular-nums",
												children: [
													descriptor?.label || "Custom Path",
													" · ",
													filteredDocs.length,
													" loaded",
													typeof countsMap[selectedCollection] === "number" ? ` of ${countsMap[selectedCollection]} total` : ""
												]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => void handleExportCollection(),
											disabled: docs.length === 0,
											className: "min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold flex items-center gap-1.5 disabled:opacity-50 whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Export JSON" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: openCreateDoc,
											className: "min-h-[44px] px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "New Doc" })]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: docSearchQuery,
										onChange: (e) => setDocSearchQuery(e.target.value),
										placeholder: "Filter by Doc ID, email, name, or field value...",
										className: "w-full h-11 pl-10 pr-4 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:border-emerald-600"
									})]
								}),
								docsError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: docsError })]
								}),
								docsLoading && docs.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl divide-y divide-slate-100 dark:divide-slate-800",
									children: [
										1,
										2,
										3,
										4
									].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 animate-pulse flex items-center justify-between gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3.5 w-40 bg-slate-200 dark:bg-slate-800 rounded" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3 w-64 bg-slate-100 dark:bg-slate-800/60 rounded" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-7 w-14 bg-slate-200 dark:bg-slate-800 rounded-lg" })]
									}, n))
								}),
								!docsLoading && filteredDocs.length === 0 && !docsError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, { className: "w-8 h-8 text-slate-400 mx-auto" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-semibold",
												children: "No documents match"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-slate-500",
												children: docSearchQuery ? "Try clearing your search filter or load more pages." : `Create the first record inside /${selectedCollection}.`
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: openCreateDoc,
											className: "h-11 px-5 rounded-xl bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add Document" })]
										})
									]
								}),
								filteredDocs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden",
									children: filteredDocs.map((entry) => {
										const toggleField = descriptor?.toggleField;
										const toggleVal = toggleField ? Boolean(entry.data[toggleField]) : false;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3.5 sm:p-4 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors min-h-[64px]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => openDocEditor(entry),
												className: "flex-1 min-w-0 text-left space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-sm font-semibold text-slate-900 dark:text-white truncate",
														children: entry.summaryTitle
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[11px] font-mono text-slate-400 truncate",
														children: ["· ", entry.id]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 text-xs text-slate-500 truncate",
													children: [
														entry.summarySub && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "truncate",
															children: entry.summarySub
														}),
														entry.summarySub && entry.updatedIso && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															"aria-hidden": "true",
															children: "·"
														}),
														entry.updatedIso && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "tabular-nums shrink-0",
															children: formatFirestoreTime(entry.updatedIso)
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															"aria-hidden": "true",
															children: "·"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "tabular-nums shrink-0",
															children: [Object.keys(entry.fields).length, " fields"]
														})
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 shrink-0",
												children: [toggleField && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: togglingDocId === entry.id,
													onClick: () => void handleQuickToggleField(entry),
													"aria-label": `Toggle ${descriptor.toggleLabel || toggleField}`,
													className: `min-h-[36px] px-2.5 rounded-lg border text-[11px] font-semibold transition-colors whitespace-nowrap ${toggleVal ? "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300" : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500"}`,
													children: togglingDocId === entry.id ? "..." : `${descriptor.toggleLabel || toggleField}: ${toggleVal ? "ON" : "OFF"}`
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => openDocEditor(entry),
													"aria-label": `Edit ${entry.id}`,
													className: "min-w-[40px] min-h-[40px] rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-400",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })
												})]
											})]
										}, entry.id);
									})
								}),
								hasMoreDocs && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center pt-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: docsLoading,
										onClick: () => void loadCollectionDocs(selectedCollection, true, lastCursor),
										className: "h-11 px-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800",
										children: [docsLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Load Next 25 Documents" })]
									})
								})
							]
						}),
						activeTab === "controls" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 lg:grid-cols-2 gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-base font-bold",
										children: "Live Store Config"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-mono text-slate-500",
										children: "storeConfig/public"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => openCollection("storeConfig"),
										className: "text-xs font-semibold text-emerald-700 hover:underline",
										children: "Inspect Raw Doc"
									})]
								}), quickConfigLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-32 animate-pulse bg-slate-100 dark:bg-slate-800 rounded-xl" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-semibold",
												children: "Maintenance Mode"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-slate-500",
												children: quickMaintenance ? "Public storefront paused" : "Store live for all users"
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setQuickMaintenance((v) => !v),
												className: `min-h-[40px] px-4 rounded-xl text-xs font-semibold transition-colors ${quickMaintenance ? "bg-amber-600 text-white" : "bg-emerald-700 text-white"}`,
												children: quickMaintenance ? "ON (Paused)" : "OFF (Live)"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1",
											children: "Store Name"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: quickStoreName,
											onChange: (e) => setQuickStoreName(e.target.value),
											className: "w-full h-11 px-3.5 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1",
											children: "Tagline"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: quickTagline,
											onChange: (e) => setQuickTagline(e.target.value),
											className: "w-full h-11 px-3.5 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1",
											children: "Maintenance Message"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											rows: 2,
											value: quickMaintMsg,
											onChange: (e) => setQuickMaintMsg(e.target.value),
											className: "w-full p-3 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: quickConfigSaving,
											onClick: () => void handleSaveQuickControls(),
											className: "w-full h-11 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-semibold flex items-center justify-center gap-2",
											children: [quickConfigSaving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save Store Config to Firestore" })]
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "text-base font-bold",
												children: "Quick Firestore Broadcast"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-mono text-slate-500",
												children: ["notifications/", "{id}"]
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-4 h-4 text-emerald-700" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: quickBroadcastTitle,
											onChange: (e) => setQuickBroadcastTitle(e.target.value),
											placeholder: "Announcement title...",
											className: "w-full h-11 px-3.5 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											rows: 3,
											value: quickBroadcastBody,
											onChange: (e) => setQuickBroadcastBody(e.target.value),
											placeholder: "Write message to push immediately to JK Store...",
											className: "w-full p-3 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: quickBroadcastSaving,
											onClick: () => void handleQuickBroadcast(),
											className: "w-full h-11 rounded-xl bg-slate-900 dark:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-2",
											children: [quickBroadcastSaving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Create Active Notification Doc" })]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-sm font-bold",
										children: "Fast Admin Shortcuts"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => openCollection("users"),
												className: "min-h-[48px] px-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500 text-xs font-semibold flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-4 h-4 text-emerald-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: "Manage Users"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => openCollection("supportTickets"),
												className: "min-h-[48px] px-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500 text-xs font-semibold flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-4 h-4 text-emerald-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: "Support Tickets"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => openCollection("deviceSessions"),
												className: "min-h-[48px] px-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500 text-xs font-semibold flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-emerald-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: "Device Sessions"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => openCollection("securityAlerts"),
												className: "min-h-[48px] px-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500 text-xs font-semibold flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { className: "w-4 h-4 text-rose-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: "Security Alerts"
												})]
											})
										]
									})]
								})]
							})]
						}),
						activeTab === "apk" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-bold",
											children: "JK Store (Public User App)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-mono text-slate-500",
											children: "com.jkstore.app"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-500",
										children: "Main Storefront APK for end users. Builds from android-app/ on GitHub."
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white dark:bg-slate-900 border border-emerald-500/60 rounded-2xl p-4 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-bold text-emerald-700 dark:text-emerald-400",
											children: "JK Manager (This Firestore App)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-mono text-emerald-700 dark:text-emerald-400",
											children: "com.jkstore.manager"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-500",
										children: "Completely separate Admin APK. Installs side-by-side on your phone & opens straight into Firestore Studio."
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-base font-bold",
										children: "Build Separate JK Manager APK"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-slate-500 mt-0.5",
										children: [
											"Compiles a standalone Android APK (",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
												className: "font-mono",
												children: "com.jkstore.manager"
											}),
											") on GitHub Actions using ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
												className: "font-mono",
												children: "android-manager-app/"
											}),
											" without overwriting your main JK Store APK."
										]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1",
												children: "Manager App Name"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: managerAppName,
												onChange: (e) => setManagerAppName(e.target.value),
												className: "w-full h-11 px-3.5 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1",
												children: "Version Name"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: managerVersion,
												onChange: (e) => setManagerVersion(e.target.value),
												placeholder: "1.0.0",
												className: "w-full h-11 px-3.5 text-sm font-mono bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1",
												children: "Build Code"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												min: 1,
												value: managerCode,
												onChange: (e) => setManagerCode(Math.max(1, Number(e.target.value) || 1)),
												className: "w-full h-11 px-3.5 text-sm font-mono tabular-nums bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
											})] })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: buildingManagerApk,
											onClick: () => void handleBuildManagerApk(),
											className: "h-12 px-5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-semibold flex items-center gap-2 whitespace-nowrap",
											children: [buildingManagerApk ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hammer, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Build Separate JK Manager APK" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => void fetchManagerApkStatus(false),
											className: "h-12 px-4 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${pollingManagerApk ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Check Build Status" })]
										})]
									}),
									managerApkStatus && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center justify-between gap-2 text-xs",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold",
													children: managerApkStatus.apkDownloadUrl ? `Ready: ${managerApkStatus.apkName}` : managerApkStatus.needsWorkflowScope ? "Workflow File Needed on GitHub" : managerApkStatus.status === "in_progress" || managerApkStatus.status === "queued" ? `Building JK Manager APK (${managerApkStatus.status})...` : managerApkStatus.status === "completed" && managerApkStatus.conclusion !== "success" ? `Build ended (${managerApkStatus.conclusion || "check logs"})` : "Status checked"
												}), managerApkStatus.runUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: managerApkStatus.runUrl,
													target: "_blank",
													rel: "noopener noreferrer",
													className: "text-emerald-700 font-semibold hover:underline inline-flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "GitHub Logs" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3 h-3" })]
												})]
											}),
											managerApkStatus.needsWorkflowScope && managerApkStatus.oneClickGithubUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-amber-950 dark:text-amber-200",
													children: managerApkStatus.message
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
														href: managerApkStatus.oneClickGithubUrl,
														target: "_blank",
														rel: "noopener noreferrer",
														className: "h-9 px-3.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rocket, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1-Click: Create Manager Workflow on GitHub" })]
													}), managerApkStatus.workflowYaml && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => void handleCopyText(managerApkStatus.workflowYaml || "", "Manager Workflow YAML"),
														className: "h-9 px-3 rounded-lg border border-amber-300 text-xs font-semibold inline-flex items-center gap-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy YAML" })]
													})]
												})]
											}),
											!managerApkStatus.needsWorkflowScope && managerApkStatus.workflowOutdated && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-amber-950 dark:text-amber-200",
													children: [
														"Update ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
															className: "font-mono",
															children: ".github/workflows/build-jk-manager-apk.yml"
														}),
														" once so GitHub Actions builds the Manager APK automatically."
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-2",
													children: [managerApkStatus.workflowYaml && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => void handleCopyText(managerApkStatus.workflowYaml || "", "Manager Workflow YAML"),
														className: "h-9 px-3 rounded-lg bg-amber-700 text-white text-xs font-semibold inline-flex items-center gap-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy Manager Workflow YAML" })]
													}), managerApkStatus.workflowEditUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
														href: managerApkStatus.workflowEditUrl,
														target: "_blank",
														rel: "noopener noreferrer",
														className: "h-9 px-3 rounded-lg border border-amber-300 text-xs font-semibold inline-flex items-center gap-1.5",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open on GitHub" })
													})]
												})]
											}),
											managerApkStatus.apkDownloadUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center justify-between gap-3 pt-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-xs text-slate-600 dark:text-slate-300 tabular-nums",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-mono font-semibold",
															children: managerApkStatus.apkName
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: " · " }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatBytesShort(managerApkStatus.apkSize) }),
														managerApkStatus.apkUploadedAt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: " · " }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatFirestoreTime(managerApkStatus.apkUploadedAt) })] })
													]
												}), isNativeAndroidApk() ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														if (!startNativeApkDownload("manager_self", managerApkStatus.apkDownloadUrl, managerApkStatus.apkName || `JK-Manager-v${managerVersion}-b${managerCode}.apk`, `${managerAppName} v${managerVersion}`) && /^https:\/\//i.test(managerApkStatus.apkDownloadUrl)) window.location.href = managerApkStatus.apkDownloadUrl;
													},
													className: "h-10 px-4 rounded-xl bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Install JK Manager APK" })]
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: managerApkStatus.apkDownloadUrl,
													target: "_blank",
													rel: "noopener noreferrer",
													className: "h-10 px-4 rounded-xl bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Download ", managerApkStatus.apkName] })]
												})]
											})
										]
									})
								]
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				"aria-label": "JK Manager Navigation",
				className: "lg:hidden fixed bottom-0 inset-x-0 z-40 h-16 pb-safe bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 grid grid-cols-4 items-center",
				children: navItems.map((item) => {
					const Icon = item.icon;
					const active = activeTab === item.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							triggerNativeHaptic();
							setActiveTab(item.id);
						},
						className: `min-h-[48px] flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors ${active ? "text-emerald-700 dark:text-emerald-400 font-semibold" : "text-slate-500 dark:text-slate-400"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-5 h-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate max-w-full px-1",
							children: item.label
						})]
					}, item.id);
				})
			}),
			(editingDoc || creatingNewDoc) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end lg:items-center justify-center lg:p-6",
				role: "dialog",
				"aria-modal": "true",
				"aria-label": "Firestore Document Editor",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full lg:max-w-3xl max-h-[92vh] bg-white dark:bg-slate-900 border-t lg:border border-slate-200 dark:border-slate-800 rounded-t-3xl lg:rounded-3xl flex flex-col overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "lg:hidden w-10 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto mt-3 mb-1 shrink-0" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 sm:px-6 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-mono text-emerald-700 dark:text-emerald-400 truncate",
									children: [
										"/",
										selectedCollection,
										"/",
										creatingNewDoc ? newDocIdInput || "new_doc" : editingDoc?.id
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-base font-bold truncate",
									children: creatingNewDoc ? "Create Document" : editingDoc?.summaryTitle || editingDoc?.id
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 shrink-0",
								children: [!creatingNewDoc && editingDoc && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => void handleCopyText(editingDoc.id, "Document ID"),
									"aria-label": "Copy Document ID",
									className: "min-w-[40px] min-h-[40px] rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-500",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-4 h-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setConfirmDeleteOpen((v) => !v),
									"aria-label": "Delete Document",
									className: "min-w-[40px] min-h-[40px] rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center justify-center text-rose-600",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: closeEditor,
									"aria-label": "Close Editor",
									className: "min-w-[40px] min-h-[40px] rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-500",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 sm:px-6 py-2.5 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-xl",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setEditorMode("visual"),
									className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${editorMode === "visual" ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400"}`,
									children: "Visual Fields"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										const plain = {};
										for (const [k, f] of Object.entries(draftFields)) plain[k] = f.value === "__SERVER_TIMESTAMP__" ? (/* @__PURE__ */ new Date()).toISOString() : f.value;
										setRawJsonText(JSON.stringify(plain, null, 2));
										setEditorMode("json");
									},
									className: `px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition-colors ${editorMode === "json" ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Braces, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Raw JSON" })]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [!creatingNewDoc && editingDoc && descriptor?.subcollection && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openCollection(`${selectedCollection}/${editingDoc.id}/${descriptor.subcollection.name}`),
									className: "h-8 px-3 rounded-lg bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap",
									children: ["Open ", descriptor.subcollection.label]
								}), !creatingNewDoc && editingDoc && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setCloneDocId(`${editingDoc.id}_copy`);
										setCloneModalOpen((v) => !v);
									},
									className: "h-8 px-3 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold whitespace-nowrap",
									children: "Clone Doc"
								})]
							})]
						}),
						confirmDeleteOpen && editingDoc && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 sm:px-6 py-3 bg-rose-50 dark:bg-rose-950/50 border-b border-rose-200 dark:border-rose-800 flex flex-wrap items-center justify-between gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-semibold text-rose-800 dark:text-rose-200",
								children: [
									"Permanently delete ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono",
										children: editingDoc.id
									}),
									" from Firestore?"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setConfirmDeleteOpen(false),
									className: "h-8 px-3 rounded-lg border border-rose-200 dark:border-rose-800 text-xs font-semibold",
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: deletingDoc,
									onClick: () => void handleDeleteDoc(),
									className: "h-8 px-3 rounded-lg bg-rose-600 text-white text-xs font-semibold flex items-center gap-1.5",
									children: [deletingDoc ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Confirm Delete" })]
								})]
							})]
						}),
						cloneModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 sm:px-6 py-3 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex flex-wrap items-center gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: cloneDocId,
								onChange: (e) => setCloneDocId(e.target.value),
								placeholder: "New Document ID",
								className: "flex-1 min-w-[160px] h-9 px-3 text-xs font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: savingDoc,
								onClick: () => void handleCloneDoc(),
								className: "h-9 px-3.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold",
								children: "Save Clone"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 overflow-y-auto p-4 sm:p-6 space-y-4",
							children: [creatingNewDoc && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1",
								children: "Document ID"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: newDocIdInput,
								onChange: (e) => setNewDocIdInput(e.target.value),
								placeholder: "custom_doc_id",
								className: "w-full h-11 px-3.5 text-sm font-mono bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
							})] }), editorMode === "json" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-semibold text-slate-500",
										children: "Firestore Document JSON"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void handleCopyText(rawJsonText, "Document JSON"),
										className: "text-xs font-semibold text-emerald-700 hover:underline",
										children: "Copy JSON"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 14,
									value: rawJsonText,
									onChange: (e) => setRawJsonText(e.target.value),
									className: "w-full p-3.5 text-xs font-mono leading-relaxed bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:border-emerald-600"
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [Object.entries(draftFields).map(([fieldKey, field]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-mono font-semibold text-slate-900 dark:text-white truncate",
													children: fieldKey
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[11px] font-mono text-slate-400",
													children: ["· ", field.type]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setDraftFields((prev) => {
														const next = { ...prev };
														delete next[fieldKey];
														return next;
													});
												},
												"aria-label": `Remove field ${fieldKey}`,
												className: "min-w-[32px] min-h-[32px] rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 text-slate-400 hover:text-rose-600 flex items-center justify-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
											})]
										}),
										field.type === "boolean" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setDraftFields((prev) => ({
												...prev,
												[fieldKey]: {
													type: "boolean",
													value: !Boolean(field.value)
												}
											})),
											className: `h-10 px-4 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-colors ${Boolean(field.value) ? "bg-emerald-700 text-white" : "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"}`,
											children: [Boolean(field.value) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: Boolean(field.value) ? "true" : "false" })]
										}),
										field.type === "number" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											value: String(field.value ?? 0),
											onChange: (e) => setDraftFields((prev) => ({
												...prev,
												[fieldKey]: {
													type: "number",
													value: e.target.value
												}
											})),
											className: "w-full h-10 px-3 text-sm font-mono tabular-nums bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg"
										}),
										field.type === "string" && (String(field.value ?? "").length > 90 || fieldKey === "description" || fieldKey === "changelog" || fieldKey === "whatsNew" || fieldKey === "body" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											rows: 3,
											value: String(field.value ?? ""),
											onChange: (e) => setDraftFields((prev) => ({
												...prev,
												[fieldKey]: {
													type: "string",
													value: e.target.value
												}
											})),
											className: "w-full p-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: String(field.value ?? ""),
											onChange: (e) => setDraftFields((prev) => ({
												...prev,
												[fieldKey]: {
													type: "string",
													value: e.target.value
												}
											})),
											className: "w-full h-10 px-3 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg"
										})),
										field.type === "timestamp" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex-1 min-w-[200px] h-10 px-3 text-xs font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg flex items-center gap-2 text-slate-600 dark:text-slate-300",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-slate-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: field.value === "__SERVER_TIMESTAMP__" ? "Server Timestamp (on save)" : formatFirestoreTime(String(field.value || ""))
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setDraftFields((prev) => ({
													...prev,
													[fieldKey]: {
														type: "timestamp",
														value: "__SERVER_TIMESTAMP__"
													}
												})),
												className: "h-10 px-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800",
												children: "Set Now"
											})]
										}),
										(field.type === "array" || field.type === "map") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											rows: 4,
											value: typeof field.value === "string" ? field.value : JSON.stringify(field.value, null, 2),
											onChange: (e) => setDraftFields((prev) => ({
												...prev,
												[fieldKey]: {
													type: field.type,
													value: e.target.value
												}
											})),
											className: "w-full p-2.5 text-xs font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg"
										}),
										field.type === "null" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-mono text-slate-400",
											children: "null"
										})
									]
								}, fieldKey)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 space-y-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-slate-600 dark:text-slate-300",
										children: "Add New Field"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: addFieldName,
												onChange: (e) => setAddFieldName(e.target.value),
												placeholder: "fieldName",
												className: "flex-1 min-w-[140px] h-10 px-3 text-xs font-mono bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												value: addFieldType,
												onChange: (e) => setAddFieldType(e.target.value),
												className: "h-10 px-3 text-xs font-semibold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "string",
														children: "string"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "number",
														children: "number"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "boolean",
														children: "boolean"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "timestamp",
														children: "timestamp"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "array",
														children: "array"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "map",
														children: "map"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "null",
														children: "null"
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: handleAddField,
												className: "h-10 px-4 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add" })]
											})
										]
									})]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 sm:px-6 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-end gap-2.5 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: closeEditor,
								className: "h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: savingDoc,
								onClick: () => void handleSaveDoc(),
								className: "h-11 px-5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-semibold flex items-center gap-2",
								children: [savingDoc ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: creatingNewDoc ? "Create Document" : "Save to Firestore" })]
							})]
						})
					]
				})
			})
		]
	});
}
export { FirestoreManagerApp };
