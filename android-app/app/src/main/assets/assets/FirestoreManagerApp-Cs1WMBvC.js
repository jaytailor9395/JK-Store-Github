import { $t as updateDoc, B as isPrivateAiStudioDevUrl, Bt as signInWithEmail, Cn as ShieldCheck, Dn as Search, En as Send, Fn as Package, G as saveStoreConfig, Gn as KeyRound, Gt as getCountFromServer, Hn as Lock, Ht as startNativeApkDownload, It as db, Jn as FolderOpen, Jt as limit, Kt as getDoc, Ln as MessageSquare, Lt as isNativeAndroidApk, Mn as Plus, Nn as Play, Qn as Database, Qt as startAfter, Rt as resetPasswordByEmail, T as usePreferences, Tn as Share2, Un as LoaderCircle, Ut as triggerNativeHaptic, V as parseApiJson, Vn as LogOut, Vt as signInWithGoogle, W as resolveApiUrl, Wt as deleteDoc, Xn as ExternalLink, Xt as query, Yt as orderBy, Zn as Download, Zt as setDoc, an as deleteField, ar as ChevronUp, cr as Check, dn as UserCheck, dr as Bell, en as where, er as Copy, fr as BellRing, gr as require_jsx_runtime, hn as Timer, hr as createLucideIcon, in as collection, ir as CircleCheck, jn as RefreshCw, kn as Rocket, mn as Trash2, nn as Timestamp, on as serverTimestamp, or as ChevronRight, pn as TriangleAlert, pr as ArrowLeft, qt as getDocs, rn as Ye, sn as X, sr as ChevronDown, tn as writeBatch, tr as Clock, v as ThemeToggle3D, vn as Store, vr as require_react, wn as ShieldAlert, xn as Smartphone, yr as __toESM, z as getAdminServerUrl, zt as shareNativeText } from "./index-Dm5gigvw.js";
import { i as FileCode2, n as SlidersVertical, r as Save, t as UserX } from "./user-x-BAqpug4J.js";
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
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Server = createLucideIcon("server", [
	["rect", {
		width: "20",
		height: "8",
		x: "2",
		y: "2",
		rx: "2",
		ry: "2",
		key: "ngkwjq"
	}],
	["rect", {
		width: "20",
		height: "8",
		x: "2",
		y: "14",
		rx: "2",
		ry: "2",
		key: "iecqi9"
	}],
	["line", {
		x1: "6",
		x2: "6.01",
		y1: "6",
		y2: "6",
		key: "16zg32"
	}],
	["line", {
		x1: "6",
		x2: "6.01",
		y1: "18",
		y2: "18",
		key: "nzw8ys"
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
	await patchFirestoreFields(docPath, { [fieldName]: value }, autoUpdatedAt);
}
async function patchFirestoreFields(docPath, fields, autoUpdatedAt = false) {
	const clean = normalizePath(docPath);
	const ref = Ye(db, clean);
	const updatePayload = { ...fields };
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
	if (clean.endsWith("/reviews")) return {
		appId: {
			type: "string",
			value: clean.split("/")[1] || "app_id"
		},
		userId: {
			type: "string",
			value: adminUid
		},
		userName: {
			type: "string",
			value: "Store Admin"
		},
		userPhoto: {
			type: "string",
			value: ""
		},
		rating: {
			type: "number",
			value: 5
		},
		comment: {
			type: "string",
			value: "Verified review."
		},
		appVersion: {
			type: "string",
			value: "1.0.0"
		},
		visible: {
			type: "boolean",
			value: true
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
	if (clean.endsWith("/messages")) return {
		id: {
			type: "string",
			value: docId
		},
		ticketId: {
			type: "string",
			value: clean.split("/")[1] || "ticket_id"
		},
		senderId: {
			type: "string",
			value: adminUid
		},
		senderName: {
			type: "string",
			value: "JK Store Support"
		},
		senderRole: {
			type: "string",
			value: "admin"
		},
		text: {
			type: "string",
			value: "Hello! We reviewed your ticket."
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
var FIELD_ENUM_OPTIONS = {
	category: [
		"Productivity",
		"Media",
		"Photography",
		"Tools",
		"Browsers",
		"Health",
		"Developer",
		"Education",
		"Games",
		"Utilities"
	],
	kind: [
		"announcement",
		"app_update",
		"store_update"
	],
	maintenanceTheme: [
		"emerald",
		"midnight",
		"amber",
		"minimal"
	],
	maintenanceProgressMode: ["auto", "custom"],
	priority: [
		"normal",
		"high",
		"urgent"
	],
	status: [
		"open",
		"in_review",
		"resolved",
		"closed"
	],
	chatStatus: [
		"none",
		"requested",
		"approved",
		"closed"
	],
	severity: [
		"info",
		"low",
		"medium",
		"high",
		"critical"
	],
	platform: ["android_apk", "web"],
	senderRole: ["user", "admin"]
};
var FIRESTORE_RULES_CATALOG = [
	{
		id: "apps",
		path: "/apps/{appId}",
		collectionJumpPath: "apps",
		label: "Apps Catalog",
		readAccess: "Public if published == true, otherwise Admin only",
		writeAccess: "Admin create/update/delete; Active verified users can +1 downloadsCount or sync ratings",
		requiredFields: [
			"id",
			"name",
			"packageName",
			"category",
			"iconUrl",
			"downloadUrl",
			"version",
			"versionCode",
			"published"
		],
		notes: "Optional: mirrorUrls (max 6 https URLs), minRamMb (int). id == appId."
	},
	{
		id: "reviews",
		path: "/apps/{appId}/reviews/{reviewId}",
		label: "App Reviews",
		readAccess: "Public if visible == true, or author, or Admin",
		writeAccess: "Verified active user creates/edits own review (reviewId == uid); Admin can moderate or delete",
		requiredFields: [
			"appId",
			"userId",
			"userName",
			"rating",
			"comment",
			"appVersion",
			"visible"
		],
		notes: "Parent app must exist and be published == true."
	},
	{
		id: "storeReleases",
		path: "/storeReleases/{releaseId}",
		collectionJumpPath: "storeReleases",
		label: "Store Releases",
		readAccess: "Public if published == true, otherwise Admin only",
		writeAccess: "Admin only (create, update, delete)",
		requiredFields: [
			"id",
			"version",
			"versionCode",
			"title",
			"changelog",
			"downloadUrl",
			"fileSize",
			"published"
		],
		notes: "Supports live JK Store APK push updates."
	},
	{
		id: "notifications",
		path: "/notifications/{notificationId}",
		collectionJumpPath: "notifications",
		label: "Push Notifications",
		readAccess: "Public if active == true, otherwise Admin only",
		writeAccess: "Admin only (create, update, delete)",
		requiredFields: [
			"id",
			"title",
			"body",
			"kind",
			"active",
			"createdBy",
			"createdAt"
		],
		notes: "updatedAt is optional; targetAppId and actionUrl may be empty string."
	},
	{
		id: "storeConfig",
		path: "/storeConfig/public",
		collectionJumpPath: "storeConfig",
		label: "Store Config",
		readAccess: "Public get on /public; Admin list allowed",
		writeAccess: "Admin create/update on /public only; delete disabled",
		requiredFields: [
			"storeName",
			"tagline",
			"maintenanceEnabled",
			"maintenanceTheme",
			"maintenanceProgress",
			"updatedAt"
		],
		notes: "Supports liveApiServerUrl, maintenanceProgressMode, start/end ISO & autoRestore."
	},
	{
		id: "admins",
		path: "/admins/{uid}",
		collectionJumpPath: "admins",
		label: "Admin Registry",
		readAccess: "Signed-in self get, or Admin get & list",
		writeAccess: "Admin only (create, update, delete)",
		requiredFields: [
			"uid",
			"grantedBy",
			"createdAt"
		],
		notes: "Supplements verified allowlisted admin emails."
	},
	{
		id: "users",
		path: "/users/{uid}",
		collectionJumpPath: "users",
		label: "User Profiles",
		readAccess: "Self get or Admin get/list",
		writeAccess: "Verified user create/edit displayName+photoURL; Admin full control & disable toggle",
		requiredFields: [
			"uid",
			"displayName",
			"email",
			"photoURL",
			"createdAt",
			"updatedAt"
		],
		notes: "PII isolated from public reads. Email & uid are immutable after creation."
	},
	{
		id: "deviceSessions",
		path: "/deviceSessions/{sessionId}",
		collectionJumpPath: "deviceSessions",
		label: "Device Sessions",
		readAccess: "Owner or Admin",
		writeAccess: "Signed-in owner creates/logs out own session; Admin full control",
		requiredFields: [
			"id",
			"userId",
			"deviceId",
			"deviceName",
			"platform",
			"active",
			"loginAt",
			"lastActiveAt"
		],
		notes: "platform must be android_apk or web."
	},
	{
		id: "activityLogs",
		path: "/activityLogs/{logId}",
		collectionJumpPath: "activityLogs",
		label: "Activity Logs",
		readAccess: "Owner or Admin",
		writeAccess: "Signed-in owner create; Admin update/delete",
		requiredFields: [
			"id",
			"userId",
			"eventType",
			"severity",
			"details",
			"platform",
			"createdAt"
		],
		notes: "severity must be info, low, medium, high, or critical."
	},
	{
		id: "securityAlerts",
		path: "/securityAlerts/{alertId}",
		collectionJumpPath: "securityAlerts",
		label: "Security Alerts",
		readAccess: "Admin only (get & list)",
		writeAccess: "Signed-in create with resolved == false only; Admin resolve/update/delete",
		requiredFields: [
			"id",
			"userId",
			"category",
			"severity",
			"reason",
			"resolved",
			"createdAt"
		],
		notes: "Blocks clients from pre-resolving forged alerts on create."
	},
	{
		id: "supportTickets",
		path: "/supportTickets/{ticketId}",
		collectionJumpPath: "supportTickets",
		label: "Support Tickets",
		readAccess: "Ticket owner or Admin",
		writeAccess: "Active user creates open ticket or requests chat; Admin approves chat, edits notes & closes",
		requiredFields: [
			"id",
			"trackingCode",
			"userId",
			"subject",
			"description",
			"priority",
			"status",
			"chatStatus"
		],
		notes: "Users cannot self-approve live chat or edit adminNotes."
	},
	{
		id: "supportMessages",
		path: "/supportTickets/{ticketId}/messages/{messageId}",
		label: "Ticket Chat Messages",
		readAccess: "Parent ticket owner or Admin",
		writeAccess: "Owner may message only when parent ticket chatStatus == approved; Admin anytime",
		requiredFields: [
			"id",
			"ticketId",
			"senderId",
			"senderName",
			"senderRole",
			"text",
			"createdAt"
		],
		notes: "senderRole must match admin vs user."
	}
];
async function probeFirestoreCollectionPermissions() {
	return Promise.all(KNOWN_FIRESTORE_COLLECTIONS.map(async (col) => {
		try {
			if (col.id === "storeConfig") {
				let listCount = (await getDoc(Ye(db, "storeConfig", "public"))).exists() ? 1 : 0;
				try {
					listCount = await fetchCollectionCount("storeConfig");
				} catch {
					return {
						id: col.id,
						label: col.label,
						allowed: false,
						count: listCount,
						error: "storeConfig list permission denied — publish updated rules."
					};
				}
				return {
					id: col.id,
					label: col.label,
					allowed: true,
					count: listCount
				};
			}
			const count = await fetchCollectionCount(col.id);
			return {
				id: col.id,
				label: col.label,
				allowed: true,
				count
			};
		} catch (err) {
			return {
				id: col.id,
				label: col.label,
				allowed: false,
				count: null,
				error: err instanceof Error ? err.message : "Permission denied"
			};
		}
	}));
}
async function exportAllCollectionsSnapshot() {
	const collections = {};
	await Promise.all(KNOWN_FIRESTORE_COLLECTIONS.map(async (col) => {
		try {
			const snap = await getDocs(query(collection(db, col.id), limit(100)));
			collections[col.id] = snap.docs.map((d) => ({
				_id: d.id,
				...serializeValueToJsonSafe(d.data())
			}));
		} catch (err) {
			collections[col.id] = [{ _error: err instanceof Error ? err.message : "Unable to export collection" }];
		}
	}));
	return {
		exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
		projectId: "jk-store-github",
		collections
	};
}
async function toggleAdminGrantRecord(targetUid, grantorUid, grant) {
	const cleanUid = targetUid.trim();
	if (!cleanUid) throw new Error("Target UID is required.");
	const ref = Ye(db, "admins", cleanUid);
	if (grant) await setDoc(ref, {
		uid: cleanUid,
		grantedBy: grantorUid,
		createdAt: serverTimestamp()
	});
	else await deleteDoc(ref);
}
async function revokeAllUserDeviceSessions(userId) {
	const q = query(collection(db, "deviceSessions"), where("userId", "==", userId), where("active", "==", true), limit(50));
	const snap = await getDocs(q);
	if (snap.empty) return 0;
	const batch = writeBatch(db);
	snap.docs.forEach((d) => {
		batch.update(d.ref, {
			active: false,
			revokedReason: "Revoked by Admin in JK Manager",
			logoutAt: serverTimestamp(),
			lastActiveAt: serverTimestamp()
		});
	});
	await batch.commit();
	return snap.size;
}
async function sendTicketAdminReply(ticketId, adminUid, adminName, text) {
	const cleanText = text.trim().slice(0, 1100);
	if (!cleanText) throw new Error("Reply text cannot be empty.");
	const msgId = `adm_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
	await setDoc(Ye(db, "supportTickets", ticketId, "messages", msgId), {
		id: msgId,
		ticketId,
		senderId: adminUid,
		senderName: adminName.trim().slice(0, 80) || "JK Store Admin",
		senderRole: "admin",
		text: cleanText,
		createdAt: serverTimestamp()
	});
}
async function fetchRecentCollectionDocs(collectionPath, orderField, maxCount = 30) {
	const clean = normalizePath(collectionPath);
	if (!isValidCollectionPath(clean)) return [];
	const descriptor = getDescriptorForPath(clean);
	const colRef = collection(db, clean);
	let snap;
	try {
		snap = await getDocs(query(colRef, orderBy(orderField, "desc"), limit(maxCount)));
	} catch {
		snap = await getDocs(query(colRef, limit(maxCount)));
	}
	return snap.docs.map((d) => {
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
	});
}
// firestore.rules?raw
var firestore_default = "rules_version = '2';\nservice cloud.firestore {\n  match /databases/{database}/documents {\n\n    // Pillar 0: Global Default-Deny Safety Net\n    match /{document=**} {\n      allow read, write: if false;\n    }\n\n    // -------------------------------------------------------------------------\n    // Global Hardened Primitives\n    // -------------------------------------------------------------------------\n    function incoming() {\n      return request.resource.data;\n    }\n\n    function existing() {\n      return resource.data;\n    }\n\n    function isSignedIn() {\n      return request.auth != null;\n    }\n\n    function isVerifiedUser() {\n      return isSignedIn() && request.auth.token.email_verified == true;\n    }\n\n    function isValidId(id) {\n      return id is string &&\n        id.size() >= 1 &&\n        id.size() <= 128 &&\n        id.matches('^[a-zA-Z0-9._\\\\-]+$') &&\n        !(id in ['.', '..']);\n    }\n\n    function isOptionalValidId(id) {\n      return id is string && (id == '' || isValidId(id));\n    }\n\n    function isAdmin() {\n      return isVerifiedUser() && (\n        (\n          request.auth.token.email is string &&\n          request.auth.token.email.lower() in [\n            'jayinoxticwala@gmail.com',\n            'inoxticjaytailor@gmail.com'\n          ]\n        ) ||\n        exists(/databases/$(database)/documents/admins/$(request.auth.uid))\n      );\n    }\n\n    function isAccountActive() {\n      return isVerifiedUser() && (\n        isAdmin() ||\n        !exists(/databases/$(database)/documents/users/$(request.auth.uid)) ||\n        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.get('disabled', false) == false\n      );\n    }\n\n    function isSafeUrl(url) {\n      return url is string &&\n        url.size() >= 1 &&\n        url.size() <= 600 &&\n        (url.matches('^https://.*') || url.matches('^/src/assets/images/.*'));\n    }\n\n    function isOptionalSafeUrl(url) {\n      return url is string &&\n        (url == '' || (url.size() <= 600 && (url.matches('^https://.*') || url.matches('^/src/assets/images/.*'))));\n    }\n\n    function isValidCategory(cat) {\n      return cat in [\n        'Productivity',\n        'Media',\n        'Photography',\n        'Tools',\n        'Browsers',\n        'Health',\n        'Developer',\n        'Education',\n        'Games',\n        'Utilities'\n      ];\n    }\n\n    function isValidNotificationKind(kind) {\n      return kind in ['announcement', 'app_update', 'store_update'];\n    }\n\n    function isValidMaintenanceTheme(theme) {\n      return theme in ['emerald', 'midnight', 'amber', 'minimal'];\n    }\n\n    function isValidSeverity(sev) {\n      return sev in ['info', 'low', 'medium', 'high', 'critical'];\n    }\n\n    function isValidPlatform(platform) {\n      return platform in ['android_apk', 'web'];\n    }\n\n    // -------------------------------------------------------------------------\n    // Entity Validation Blueprints\n    // -------------------------------------------------------------------------\n    function isValidAppListing(data) {\n      return data.keys().hasAll([\n          'id', 'name', 'packageName', 'developer', 'category', 'tagline',\n          'description', 'iconUrl', 'bannerUrl', 'screenshots', 'downloadUrl',\n          'githubRepo', 'version', 'versionCode', 'fileSize', 'minAndroid',\n          'whatsNew', 'versionHistory', 'featured', 'published',\n          'downloadsCount', 'ratingSum', 'ratingCount', 'createdBy',\n          'createdAt', 'updatedAt'\n        ]) &&\n        data.keys().hasOnly([\n          'id', 'name', 'packageName', 'developer', 'category', 'tagline',\n          'description', 'iconUrl', 'bannerUrl', 'screenshots', 'downloadUrl',\n          'mirrorUrls', 'githubRepo', 'version', 'versionCode', 'fileSize',\n          'minAndroid', 'minRamMb', 'whatsNew', 'versionHistory', 'featured',\n          'published', 'downloadsCount', 'ratingSum', 'ratingCount', 'createdBy',\n          'createdAt', 'updatedAt'\n        ]) &&\n        isValidId(data.id) &&\n        data.name is string && data.name.size() >= 1 && data.name.size() <= 80 &&\n        data.packageName is string && data.packageName.size() >= 3 && data.packageName.size() <= 120 && data.packageName.matches('^[a-zA-Z0-9._\\\\-]+$') &&\n        data.developer is string && data.developer.size() >= 1 && data.developer.size() <= 80 &&\n        isValidCategory(data.category) &&\n        data.tagline is string && data.tagline.size() >= 1 && data.tagline.size() <= 140 &&\n        data.description is string && data.description.size() >= 1 && data.description.size() <= 4000 &&\n        isSafeUrl(data.iconUrl) &&\n        isOptionalSafeUrl(data.bannerUrl) &&\n        data.screenshots is list && data.screenshots.size() <= 6 &&\n        (data.screenshots.size() == 0 || isSafeUrl(data.screenshots[0])) &&\n        isSafeUrl(data.downloadUrl) &&\n        (!('mirrorUrls' in data) || (\n          data.mirrorUrls is list &&\n          data.mirrorUrls.size() <= 6 &&\n          (data.mirrorUrls.size() == 0 || isSafeUrl(data.mirrorUrls[0]))\n        )) &&\n        data.githubRepo is string && data.githubRepo.size() <= 160 &&\n        data.version is string && data.version.size() >= 1 && data.version.size() <= 40 &&\n        data.versionCode is int && data.versionCode >= 1 && data.versionCode <= 999999 &&\n        data.fileSize is string && data.fileSize.size() >= 1 && data.fileSize.size() <= 30 &&\n        data.minAndroid is string && data.minAndroid.size() >= 1 && data.minAndroid.size() <= 30 &&\n        (!('minRamMb' in data) || (data.minRamMb is int && data.minRamMb >= 0 && data.minRamMb <= 131072)) &&\n        data.whatsNew is string && data.whatsNew.size() <= 1500 &&\n        data.versionHistory is list && data.versionHistory.size() <= 20 &&\n        (data.versionHistory.size() == 0 || data.versionHistory[0] is map) &&\n        data.featured is bool &&\n        data.published is bool &&\n        data.downloadsCount is int && data.downloadsCount >= 0 &&\n        data.ratingSum is int && data.ratingSum >= 0 &&\n        data.ratingCount is int && data.ratingCount >= 0 &&\n        data.createdBy is string && data.createdBy.size() >= 1 && data.createdBy.size() <= 128 &&\n        data.createdAt is timestamp &&\n        data.updatedAt is timestamp;\n    }\n\n    function isValidAppReview(data, appId) {\n      return data.keys().hasAll([\n          'appId', 'userId', 'userName', 'userPhoto', 'rating',\n          'comment', 'appVersion', 'visible', 'createdAt', 'updatedAt'\n        ]) &&\n        data.keys().hasOnly([\n          'appId', 'userId', 'userName', 'userPhoto', 'rating',\n          'comment', 'appVersion', 'visible', 'createdAt', 'updatedAt'\n        ]) &&\n        isValidId(data.appId) && data.appId == appId &&\n        data.userId is string && data.userId.size() >= 1 && data.userId.size() <= 128 &&\n        data.userName is string && data.userName.size() >= 1 && data.userName.size() <= 80 &&\n        isOptionalSafeUrl(data.userPhoto) &&\n        data.rating is int && data.rating >= 1 && data.rating <= 5 &&\n        data.comment is string && data.comment.size() >= 1 && data.comment.size() <= 1200 &&\n        data.appVersion is string && data.appVersion.size() >= 1 && data.appVersion.size() <= 40 &&\n        data.visible is bool &&\n        data.createdAt is timestamp &&\n        data.updatedAt is timestamp;\n    }\n\n    function isValidStoreRelease(data) {\n      return data.keys().hasAll([\n          'id', 'version', 'versionCode', 'title', 'changelog',\n          'downloadUrl', 'fileSize', 'sha256', 'mandatory', 'published',\n          'createdBy', 'createdAt', 'updatedAt'\n        ]) &&\n        data.keys().hasOnly([\n          'id', 'version', 'versionCode', 'title', 'changelog',\n          'downloadUrl', 'fileSize', 'sha256', 'mandatory', 'published',\n          'createdBy', 'createdAt', 'updatedAt'\n        ]) &&\n        isValidId(data.id) &&\n        data.version is string && data.version.size() >= 1 && data.version.size() <= 40 &&\n        data.versionCode is int && data.versionCode >= 1 && data.versionCode <= 999999 &&\n        data.title is string && data.title.size() >= 1 && data.title.size() <= 120 &&\n        data.changelog is string && data.changelog.size() >= 1 && data.changelog.size() <= 3000 &&\n        isSafeUrl(data.downloadUrl) &&\n        data.fileSize is string && data.fileSize.size() >= 1 && data.fileSize.size() <= 30 &&\n        data.sha256 is string && data.sha256.size() <= 128 &&\n        data.mandatory is bool &&\n        data.published is bool &&\n        data.createdBy is string && data.createdBy.size() >= 1 && data.createdBy.size() <= 128 &&\n        data.createdAt is timestamp &&\n        data.updatedAt is timestamp;\n    }\n\n    function isValidPushNotification(data) {\n      return data.keys().hasAll([\n          'id', 'title', 'body', 'kind', 'targetAppId',\n          'actionUrl', 'active', 'createdBy', 'createdAt'\n        ]) &&\n        data.keys().hasOnly([\n          'id', 'title', 'body', 'kind', 'targetAppId',\n          'actionUrl', 'active', 'createdBy', 'createdAt', 'updatedAt'\n        ]) &&\n        isValidId(data.id) &&\n        data.title is string && data.title.size() >= 1 && data.title.size() <= 100 &&\n        data.body is string && data.body.size() >= 1 && data.body.size() <= 500 &&\n        isValidNotificationKind(data.kind) &&\n        isOptionalValidId(data.targetAppId) &&\n        isOptionalSafeUrl(data.actionUrl) &&\n        data.active is bool &&\n        data.createdBy is string && data.createdBy.size() >= 1 && data.createdBy.size() <= 128 &&\n        data.createdAt is timestamp &&\n        (!('updatedAt' in data) || data.updatedAt is timestamp);\n    }\n\n    function isValidStoreConfig(data) {\n      return data.keys().hasAll([\n          'storeName', 'tagline', 'githubOwner', 'githubRepo',\n          'githubBranch', 'assetsPath', 'maintenanceEnabled',\n          'maintenanceTitle', 'maintenanceMessage', 'maintenanceEta',\n          'maintenanceTheme', 'maintenanceProgress', 'maintenanceShowProgress',\n          'maintenanceSupportEmail', 'updatedAt'\n        ]) &&\n        data.keys().hasOnly([\n          'storeName', 'tagline', 'githubOwner', 'githubRepo',\n          'githubBranch', 'assetsPath', 'maintenanceEnabled',\n          'maintenanceTitle', 'maintenanceMessage', 'maintenanceEta',\n          'maintenanceTheme', 'maintenanceProgress', 'maintenanceShowProgress',\n          'maintenanceSupportEmail', 'maintenanceProgressMode',\n          'maintenanceStartIso', 'maintenanceEndIso', 'maintenanceAutoRestore',\n          'liveApiServerUrl', 'updatedAt'\n        ]) &&\n        data.storeName is string && data.storeName.size() >= 1 && data.storeName.size() <= 60 &&\n        data.tagline is string && data.tagline.size() >= 1 && data.tagline.size() <= 140 &&\n        data.githubOwner is string && data.githubOwner.size() <= 100 &&\n        data.githubRepo is string && data.githubRepo.size() <= 100 &&\n        data.githubBranch is string && data.githubBranch.size() >= 1 && data.githubBranch.size() <= 60 &&\n        data.assetsPath is string && data.assetsPath.size() <= 120 &&\n        data.maintenanceEnabled is bool &&\n        data.maintenanceTitle is string && data.maintenanceTitle.size() >= 1 && data.maintenanceTitle.size() <= 100 &&\n        data.maintenanceMessage is string && data.maintenanceMessage.size() >= 1 && data.maintenanceMessage.size() <= 500 &&\n        data.maintenanceEta is string && data.maintenanceEta.size() <= 80 &&\n        isValidMaintenanceTheme(data.maintenanceTheme) &&\n        data.maintenanceProgress is int && data.maintenanceProgress >= 0 && data.maintenanceProgress <= 100 &&\n        data.maintenanceShowProgress is bool &&\n        data.maintenanceSupportEmail is string && data.maintenanceSupportEmail.size() <= 120 &&\n        (!('maintenanceProgressMode' in data) || (data.maintenanceProgressMode in ['auto', 'custom'])) &&\n        (!('maintenanceStartIso' in data) || (data.maintenanceStartIso is string && data.maintenanceStartIso.size() <= 48)) &&\n        (!('maintenanceEndIso' in data) || (data.maintenanceEndIso is string && data.maintenanceEndIso.size() <= 48)) &&\n        (!('maintenanceAutoRestore' in data) || data.maintenanceAutoRestore is bool) &&\n        (!('liveApiServerUrl' in data) || (isOptionalSafeUrl(data.liveApiServerUrl) && data.liveApiServerUrl.size() <= 240)) &&\n        data.updatedAt is timestamp;\n    }\n\n    function isValidAdminRecord(data, uid) {\n      return data.keys().hasAll(['uid', 'grantedBy', 'createdAt']) &&\n        data.keys().hasOnly(['uid', 'grantedBy', 'createdAt']) &&\n        data.uid is string && data.uid == uid && data.uid.size() >= 1 && data.uid.size() <= 128 &&\n        data.grantedBy is string && data.grantedBy.size() >= 1 && data.grantedBy.size() <= 128 &&\n        data.createdAt is timestamp;\n    }\n\n    function isValidUserProfile(data, uid) {\n      return data.keys().hasAll(['uid', 'displayName', 'email', 'photoURL', 'createdAt', 'updatedAt']) &&\n        data.keys().hasOnly(['uid', 'displayName', 'email', 'photoURL', 'disabled', 'createdAt', 'updatedAt']) &&\n        data.uid is string && data.uid == uid && data.uid.size() <= 128 &&\n        data.displayName is string && data.displayName.size() >= 1 && data.displayName.size() <= 80 &&\n        data.email is string && data.email.size() >= 3 && data.email.size() <= 160 &&\n        isOptionalSafeUrl(data.photoURL) &&\n        (!('disabled' in data) || data.disabled is bool) &&\n        data.createdAt is timestamp &&\n        data.updatedAt is timestamp;\n    }\n\n    function isValidDeviceSession(data, sessionId) {\n      return data.keys().hasAll([\n          'id', 'userId', 'deviceId', 'deviceName', 'platform',\n          'active', 'loginAt', 'lastActiveAt'\n        ]) &&\n        data.keys().hasOnly([\n          'id', 'userId', 'userEmail', 'userName', 'deviceId', 'deviceName',\n          'osInfo', 'platform', 'appVersion', 'timezone', 'screenSize',\n          'active', 'suspicious', 'suspiciousReason', 'revokedReason',\n          'loginAt', 'lastActiveAt', 'logoutAt'\n        ]) &&\n        data.id is string && data.id == sessionId &&\n        data.userId is string && data.userId.size() >= 1 && data.userId.size() <= 128 &&\n        (!('userEmail' in data) || (data.userEmail is string && data.userEmail.size() <= 160)) &&\n        (!('userName' in data) || (data.userName is string && data.userName.size() <= 80)) &&\n        data.deviceId is string && data.deviceId.size() <= 120 &&\n        data.deviceName is string && data.deviceName.size() <= 100 &&\n        (!('osInfo' in data) || (data.osInfo is string && data.osInfo.size() <= 80)) &&\n        isValidPlatform(data.platform) &&\n        (!('appVersion' in data) || (data.appVersion is string && data.appVersion.size() <= 40)) &&\n        (!('timezone' in data) || (data.timezone is string && data.timezone.size() <= 80)) &&\n        (!('screenSize' in data) || (data.screenSize is string && data.screenSize.size() <= 40)) &&\n        data.active is bool &&\n        (!('suspicious' in data) || data.suspicious is bool) &&\n        (!('suspiciousReason' in data) || (data.suspiciousReason is string && data.suspiciousReason.size() <= 300)) &&\n        (!('revokedReason' in data) || (data.revokedReason is string && data.revokedReason.size() <= 120)) &&\n        data.loginAt is timestamp &&\n        data.lastActiveAt is timestamp &&\n        (!('logoutAt' in data) || data.logoutAt == null || data.logoutAt is timestamp);\n    }\n\n    function isValidActivityLog(data, logId) {\n      return data.keys().hasAll([\n          'id', 'userId', 'eventType', 'severity', 'details', 'platform', 'createdAt'\n        ]) &&\n        data.keys().hasOnly([\n          'id', 'userId', 'userEmail', 'userName', 'eventType', 'severity',\n          'details', 'deviceId', 'deviceName', 'osInfo', 'platform', 'createdAt'\n        ]) &&\n        data.id is string && data.id == logId &&\n        data.userId is string && data.userId.size() >= 1 && data.userId.size() <= 128 &&\n        (!('userEmail' in data) || (data.userEmail is string && data.userEmail.size() <= 160)) &&\n        (!('userName' in data) || (data.userName is string && data.userName.size() <= 80)) &&\n        data.eventType is string && data.eventType.size() >= 1 && data.eventType.size() <= 40 &&\n        isValidSeverity(data.severity) &&\n        data.details is string && data.details.size() <= 350 &&\n        (!('deviceId' in data) || (data.deviceId is string && data.deviceId.size() <= 120)) &&\n        (!('deviceName' in data) || (data.deviceName is string && data.deviceName.size() <= 100)) &&\n        (!('osInfo' in data) || (data.osInfo is string && data.osInfo.size() <= 80)) &&\n        isValidPlatform(data.platform) &&\n        data.createdAt is timestamp;\n    }\n\n    function isValidSecurityAlert(data, alertId) {\n      return data.keys().hasAll([\n          'id', 'userId', 'category', 'severity', 'reason', 'resolved', 'createdAt'\n        ]) &&\n        data.keys().hasOnly([\n          'id', 'userId', 'userEmail', 'userName', 'category', 'severity',\n          'reason', 'deviceName', 'osInfo', 'resolved', 'actionTaken', 'createdAt'\n        ]) &&\n        data.id is string && data.id == alertId &&\n        data.userId is string && data.userId.size() >= 1 && data.userId.size() <= 128 &&\n        (!('userEmail' in data) || (data.userEmail is string && data.userEmail.size() <= 160)) &&\n        (!('userName' in data) || (data.userName is string && data.userName.size() <= 80)) &&\n        data.category is string && data.category.size() >= 1 && data.category.size() <= 40 &&\n        isValidSeverity(data.severity) &&\n        data.reason is string && data.reason.size() <= 350 &&\n        (!('deviceName' in data) || (data.deviceName is string && data.deviceName.size() <= 100)) &&\n        (!('osInfo' in data) || (data.osInfo is string && data.osInfo.size() <= 80)) &&\n        data.resolved is bool &&\n        (!('actionTaken' in data) || (data.actionTaken is string && data.actionTaken.size() <= 200)) &&\n        data.createdAt is timestamp;\n    }\n\n    function isValidSupportTicket(data, ticketId) {\n      return data.keys().hasAll([\n          'id', 'trackingCode', 'userId', 'subject', 'description',\n          'priority', 'status', 'chatStatus', 'adminNotes', 'createdAt', 'updatedAt'\n        ]) &&\n        data.keys().hasOnly([\n          'id', 'trackingCode', 'userId', 'userEmail', 'userName', 'category',\n          'subject', 'description', 'priority', 'status', 'chatStatus',\n          'deviceName', 'adminNotes', 'createdAt', 'updatedAt'\n        ]) &&\n        data.id is string && data.id == ticketId &&\n        data.trackingCode is string && data.trackingCode.size() >= 1 && data.trackingCode.size() <= 40 &&\n        data.userId is string && data.userId.size() >= 1 && data.userId.size() <= 128 &&\n        (!('userEmail' in data) || (data.userEmail is string && data.userEmail.size() <= 160)) &&\n        (!('userName' in data) || (data.userName is string && data.userName.size() <= 80)) &&\n        (!('category' in data) || (data.category is string && data.category.size() <= 80)) &&\n        data.subject is string && data.subject.size() >= 1 && data.subject.size() <= 140 &&\n        data.description is string && data.description.size() >= 1 && data.description.size() <= 2100 &&\n        data.priority in ['normal', 'high', 'urgent'] &&\n        data.status in ['open', 'in_review', 'resolved', 'closed'] &&\n        data.chatStatus in ['none', 'requested', 'approved', 'closed'] &&\n        (!('deviceName' in data) || (data.deviceName is string && data.deviceName.size() <= 100)) &&\n        data.adminNotes is string && data.adminNotes.size() <= 1000 &&\n        data.createdAt is timestamp &&\n        data.updatedAt is timestamp;\n    }\n\n    function isValidSupportMessage(data, ticketId, messageId) {\n      return data.keys().hasAll([\n          'id', 'ticketId', 'senderId', 'senderName', 'senderRole', 'text', 'createdAt'\n        ]) &&\n        data.keys().hasOnly([\n          'id', 'ticketId', 'senderId', 'senderName', 'senderRole', 'text', 'createdAt'\n        ]) &&\n        data.id is string && data.id == messageId &&\n        data.ticketId is string && data.ticketId == ticketId &&\n        data.senderId is string && data.senderId.size() >= 1 && data.senderId.size() <= 128 &&\n        data.senderName is string && data.senderName.size() >= 1 && data.senderName.size() <= 80 &&\n        data.senderRole in ['user', 'admin'] &&\n        data.text is string && data.text.size() >= 1 && data.text.size() <= 1100 &&\n        data.createdAt is timestamp;\n    }\n\n    // -------------------------------------------------------------------------\n    // Collection: /apps/{appId}\n    // -------------------------------------------------------------------------\n    match /apps/{appId} {\n      allow get: if isValidId(appId) && (existing().published == true || isAdmin());\n      allow list: if resource.data.published == true || isAdmin();\n\n      allow create: if isValidId(appId) &&\n        isValidAppListing(incoming()) &&\n        incoming().id == appId &&\n        incoming().createdBy == request.auth.uid &&\n        incoming().createdAt == request.time &&\n        incoming().updatedAt == request.time &&\n        isAdmin();\n\n      allow update: if isValidId(appId) &&\n        isValidAppListing(incoming()) &&\n        incoming().id == existing().id &&\n        incoming().createdBy == existing().createdBy &&\n        incoming().createdAt == existing().createdAt &&\n        incoming().updatedAt == request.time && (\n          // Tier 1: Admin full update\n          isAdmin() ||\n          // Tier 2 Action: Active verified user download increment (+1 only)\n          (\n            isAccountActive() &&\n            existing().published == true &&\n            incoming().diff(existing()).affectedKeys().hasOnly(['downloadsCount', 'updatedAt']) &&\n            incoming().downloadsCount == existing().downloadsCount + 1\n          ) ||\n          // Tier 2 Action: Atomic review creation sync\n          (\n            isAccountActive() &&\n            existing().published == true &&\n            incoming().diff(existing()).affectedKeys().hasOnly(['ratingSum', 'ratingCount', 'updatedAt']) &&\n            incoming().ratingCount == existing().ratingCount + 1 &&\n            !exists(/databases/$(database)/documents/apps/$(appId)/reviews/$(request.auth.uid)) &&\n            existsAfter(/databases/$(database)/documents/apps/$(appId)/reviews/$(request.auth.uid)) &&\n            incoming().ratingSum == existing().ratingSum + getAfter(/databases/$(database)/documents/apps/$(appId)/reviews/$(request.auth.uid)).data.rating\n          ) ||\n          // Tier 2 Action: Atomic review update sync\n          (\n            isAccountActive() &&\n            existing().published == true &&\n            incoming().diff(existing()).affectedKeys().hasOnly(['ratingSum', 'updatedAt']) &&\n            exists(/databases/$(database)/documents/apps/$(appId)/reviews/$(request.auth.uid)) &&\n            existsAfter(/databases/$(database)/documents/apps/$(appId)/reviews/$(request.auth.uid)) &&\n            incoming().ratingSum == existing().ratingSum + getAfter(/databases/$(database)/documents/apps/$(appId)/reviews/$(request.auth.uid)).data.rating - get(/databases/$(database)/documents/apps/$(appId)/reviews/$(request.auth.uid)).data.rating\n          ) ||\n          // Tier 2 Action: Atomic review deletion sync\n          (\n            isAccountActive() &&\n            existing().published == true &&\n            incoming().diff(existing()).affectedKeys().hasOnly(['ratingSum', 'ratingCount', 'updatedAt']) &&\n            incoming().ratingCount == existing().ratingCount - 1 &&\n            exists(/databases/$(database)/documents/apps/$(appId)/reviews/$(request.auth.uid)) &&\n            !existsAfter(/databases/$(database)/documents/apps/$(appId)/reviews/$(request.auth.uid)) &&\n            incoming().ratingSum == existing().ratingSum - get(/databases/$(database)/documents/apps/$(appId)/reviews/$(request.auth.uid)).data.rating\n          )\n        );\n\n      allow delete: if isValidId(appId) && isAdmin();\n\n      // -----------------------------------------------------------------------\n      // Subcollection: /apps/{appId}/reviews/{reviewId}\n      // -----------------------------------------------------------------------\n      match /reviews/{reviewId} {\n        allow get: if isValidId(appId) && isValidId(reviewId) && (existing().visible == true || isAdmin() || (isSignedIn() && existing().userId == request.auth.uid));\n        allow list: if resource.data.visible == true || isAdmin() || (isSignedIn() && resource.data.userId == request.auth.uid);\n\n        allow create: if isValidId(appId) &&\n          isValidId(reviewId) &&\n          isAccountActive() &&\n          isValidAppReview(incoming(), appId) &&\n          reviewId == request.auth.uid &&\n          incoming().userId == request.auth.uid &&\n          incoming().visible == true &&\n          incoming().createdAt == request.time &&\n          incoming().updatedAt == request.time &&\n          exists(/databases/$(database)/documents/apps/$(appId)) &&\n          get(/databases/$(database)/documents/apps/$(appId)).data.published == true;\n\n        allow update: if isValidId(appId) &&\n          isValidId(reviewId) &&\n          isValidAppReview(incoming(), appId) &&\n          incoming().appId == existing().appId &&\n          incoming().userId == existing().userId &&\n          incoming().createdAt == existing().createdAt &&\n          incoming().updatedAt == request.time && (\n            // Tier 1: Admin moderation & JK Manager edits\n            isAdmin() ||\n            // Tier 2: Active review author edits own rating/comment\n            (\n              isAccountActive() &&\n              reviewId == request.auth.uid &&\n              existing().userId == request.auth.uid &&\n              incoming().visible == existing().visible &&\n              incoming().diff(existing()).affectedKeys().hasOnly(['rating', 'comment', 'userName', 'userPhoto', 'appVersion', 'updatedAt'])\n            )\n          );\n\n        allow delete: if isValidId(appId) &&\n          isValidId(reviewId) &&\n          (isAdmin() || (isAccountActive() && reviewId == request.auth.uid && existing().userId == request.auth.uid));\n      }\n    }\n\n    // -------------------------------------------------------------------------\n    // Collection: /storeReleases/{releaseId} (Live Push Store Updater)\n    // -------------------------------------------------------------------------\n    match /storeReleases/{releaseId} {\n      allow get: if isValidId(releaseId) && (existing().published == true || isAdmin());\n      allow list: if resource.data.published == true || isAdmin();\n\n      allow create: if isValidId(releaseId) &&\n        isValidStoreRelease(incoming()) &&\n        incoming().id == releaseId &&\n        incoming().createdBy == request.auth.uid &&\n        incoming().createdAt == request.time &&\n        incoming().updatedAt == request.time &&\n        isAdmin();\n\n      allow update: if isValidId(releaseId) &&\n        isValidStoreRelease(incoming()) &&\n        incoming().id == existing().id &&\n        incoming().createdBy == existing().createdBy &&\n        incoming().createdAt == existing().createdAt &&\n        incoming().updatedAt == request.time &&\n        isAdmin();\n\n      allow delete: if isValidId(releaseId) && isAdmin();\n    }\n\n    // -------------------------------------------------------------------------\n    // Collection: /notifications/{notificationId} (Live Push Notifications)\n    // -------------------------------------------------------------------------\n    match /notifications/{notificationId} {\n      allow get: if isValidId(notificationId) && (existing().active == true || isAdmin());\n      allow list: if resource.data.active == true || isAdmin();\n\n      allow create: if isValidId(notificationId) &&\n        isValidPushNotification(incoming()) &&\n        incoming().id == notificationId &&\n        incoming().createdBy == request.auth.uid &&\n        incoming().createdAt == request.time &&\n        (!('updatedAt' in incoming()) || incoming().updatedAt == request.time) &&\n        isAdmin();\n\n      allow update: if isValidId(notificationId) &&\n        isValidPushNotification(incoming()) &&\n        incoming().id == existing().id &&\n        incoming().createdBy == existing().createdBy &&\n        incoming().createdAt == existing().createdAt &&\n        (!('updatedAt' in incoming()) || incoming().updatedAt == request.time) &&\n        isAdmin();\n\n      allow delete: if isValidId(notificationId) && isAdmin();\n    }\n\n    // -------------------------------------------------------------------------\n    // Collection: /storeConfig/{configId} (Live Store & Maintenance Settings)\n    // -------------------------------------------------------------------------\n    match /storeConfig/{configId} {\n      allow get: if isValidId(configId) && configId == 'public';\n      allow list: if isAdmin();\n\n      allow create, update: if isValidId(configId) &&\n        configId == 'public' &&\n        isValidStoreConfig(incoming()) &&\n        incoming().updatedAt == request.time &&\n        isAdmin();\n\n      allow delete: if false;\n    }\n\n    // -------------------------------------------------------------------------\n    // Collection: /admins/{uid} (Admin Role Registry)\n    // -------------------------------------------------------------------------\n    match /admins/{uid} {\n      allow get: if isValidId(uid) && isSignedIn() && (request.auth.uid == uid || isAdmin());\n      allow list: if isAdmin();\n\n      allow create: if isValidId(uid) &&\n        isValidAdminRecord(incoming(), uid) &&\n        incoming().grantedBy == request.auth.uid &&\n        incoming().createdAt == request.time &&\n        isAdmin();\n\n      allow update: if isValidId(uid) &&\n        isValidAdminRecord(incoming(), uid) &&\n        incoming().uid == existing().uid &&\n        incoming().createdAt == existing().createdAt &&\n        isAdmin();\n\n      allow delete: if isValidId(uid) && isAdmin();\n    }\n\n    // -------------------------------------------------------------------------\n    // Collection: /users/{uid} (PII Isolated + Real-Time Enable/Disable)\n    // -------------------------------------------------------------------------\n    match /users/{uid} {\n      allow get: if isValidId(uid) && isSignedIn() && (request.auth.uid == uid || isAdmin());\n      allow list: if isAdmin();\n\n      allow create: if isValidId(uid) &&\n        isValidUserProfile(incoming(), uid) &&\n        incoming().createdAt == request.time &&\n        incoming().updatedAt == request.time && (\n          isAdmin() || (\n            isVerifiedUser() &&\n            request.auth.uid == uid &&\n            incoming().email == request.auth.token.email &&\n            incoming().disabled == false\n          )\n        );\n\n      allow update: if isValidId(uid) &&\n        isValidUserProfile(incoming(), uid) &&\n        incoming().uid == existing().uid &&\n        incoming().email == existing().email &&\n        incoming().createdAt == existing().createdAt &&\n        incoming().updatedAt == request.time && (\n          isAdmin() || (\n            isAccountActive() &&\n            request.auth.uid == uid &&\n            incoming().diff(existing()).affectedKeys().hasOnly(['displayName', 'photoURL', 'updatedAt'])\n          )\n        );\n\n      allow delete: if isValidId(uid) && isAdmin();\n    }\n\n    // -------------------------------------------------------------------------\n    // Collection: /deviceSessions/{sessionId} (Active Device & Remote Logout)\n    // -------------------------------------------------------------------------\n    match /deviceSessions/{sessionId} {\n      allow get: if isValidId(sessionId) && isSignedIn() && (\n        existing().userId == request.auth.uid || isAdmin()\n      );\n      allow list: if isSignedIn() && (\n        resource.data.userId == request.auth.uid || isAdmin()\n      );\n\n      allow create: if isValidId(sessionId) &&\n        isSignedIn() &&\n        isValidDeviceSession(incoming(), sessionId) &&\n        (incoming().userId == request.auth.uid || isAdmin()) &&\n        incoming().loginAt == request.time &&\n        incoming().lastActiveAt == request.time;\n\n      allow update: if isValidId(sessionId) &&\n        isSignedIn() &&\n        isValidDeviceSession(incoming(), sessionId) &&\n        incoming().id == existing().id &&\n        incoming().userId == existing().userId &&\n        incoming().loginAt == existing().loginAt && (\n          isAdmin() || (\n            existing().userId == request.auth.uid &&\n            incoming().lastActiveAt == request.time &&\n            incoming().diff(existing()).affectedKeys().hasOnly(['active', 'revokedReason', 'logoutAt', 'lastActiveAt'])\n          )\n        );\n\n      allow delete: if isValidId(sessionId) && isAdmin();\n    }\n\n    // -------------------------------------------------------------------------\n    // Collection: /activityLogs/{logId} (Login / Logout / Direct Close Audit)\n    // -------------------------------------------------------------------------\n    match /activityLogs/{logId} {\n      allow get: if isValidId(logId) && isSignedIn() && (\n        existing().userId == request.auth.uid || isAdmin()\n      );\n      allow list: if isSignedIn() && (\n        resource.data.userId == request.auth.uid || isAdmin()\n      );\n\n      allow create: if isValidId(logId) &&\n        isSignedIn() &&\n        isValidActivityLog(incoming(), logId) &&\n        (incoming().userId == request.auth.uid || isAdmin()) &&\n        incoming().createdAt == request.time;\n\n      allow update: if isValidId(logId) &&\n        isAdmin() &&\n        isValidActivityLog(incoming(), logId) &&\n        incoming().id == existing().id &&\n        incoming().createdAt == existing().createdAt;\n\n      allow delete: if isValidId(logId) && isAdmin();\n    }\n\n    // -------------------------------------------------------------------------\n    // Collection: /securityAlerts/{alertId} (Anti-Spam / Scam / Bot Alerts)\n    // -------------------------------------------------------------------------\n    match /securityAlerts/{alertId} {\n      allow get: if isValidId(alertId) && isAdmin();\n      allow list: if isAdmin();\n\n      allow create: if isValidId(alertId) &&\n        isSignedIn() &&\n        isValidSecurityAlert(incoming(), alertId) &&\n        (incoming().userId == request.auth.uid || isAdmin()) &&\n        incoming().resolved == false &&\n        incoming().createdAt == request.time;\n\n      allow update: if isValidId(alertId) &&\n        isAdmin() &&\n        isValidSecurityAlert(incoming(), alertId) &&\n        incoming().id == existing().id &&\n        incoming().createdAt == existing().createdAt;\n\n      allow delete: if isValidId(alertId) && isAdmin();\n    }\n\n    // -------------------------------------------------------------------------\n    // Collection: /supportTickets/{ticketId} (Complaints & Admin-Approved Chat)\n    // -------------------------------------------------------------------------\n    match /supportTickets/{ticketId} {\n      allow get: if isValidId(ticketId) && isSignedIn() && (\n        existing().userId == request.auth.uid || isAdmin()\n      );\n      allow list: if isSignedIn() && (\n        resource.data.userId == request.auth.uid || isAdmin()\n      );\n\n      allow create: if isValidId(ticketId) &&\n        isValidSupportTicket(incoming(), ticketId) &&\n        incoming().status == 'open' &&\n        incoming().chatStatus in ['none', 'requested'] &&\n        incoming().adminNotes == '' &&\n        incoming().createdAt == request.time &&\n        incoming().updatedAt == request.time && (\n          isAdmin() || (\n            isAccountActive() &&\n            incoming().userId == request.auth.uid\n          )\n        );\n\n      allow update: if isValidId(ticketId) &&\n        isSignedIn() &&\n        isValidSupportTicket(incoming(), ticketId) &&\n        incoming().id == existing().id &&\n        incoming().userId == existing().userId &&\n        incoming().createdAt == existing().createdAt &&\n        incoming().updatedAt == request.time && (\n          isAdmin() || (\n            isAccountActive() &&\n            existing().userId == request.auth.uid &&\n            incoming().diff(existing()).affectedKeys().hasOnly(['chatStatus', 'updatedAt']) &&\n            existing().chatStatus == 'none' &&\n            incoming().chatStatus == 'requested'\n          )\n        );\n\n      allow delete: if isValidId(ticketId) && isAdmin();\n\n      match /messages/{messageId} {\n        allow get: if isValidId(ticketId) && isValidId(messageId) && isSignedIn() && (\n          isAdmin() || (\n            exists(/databases/$(database)/documents/supportTickets/$(ticketId)) &&\n            get(/databases/$(database)/documents/supportTickets/$(ticketId)).data.userId == request.auth.uid\n          )\n        );\n\n        allow list: if isValidId(ticketId) && isSignedIn() && (\n          isAdmin() || (\n            exists(/databases/$(database)/documents/supportTickets/$(ticketId)) &&\n            get(/databases/$(database)/documents/supportTickets/$(ticketId)).data.userId == request.auth.uid\n          )\n        );\n\n        allow create: if isValidId(ticketId) &&\n          isValidId(messageId) &&\n          isSignedIn() &&\n          isValidSupportMessage(incoming(), ticketId, messageId) &&\n          incoming().senderId == request.auth.uid &&\n          incoming().createdAt == request.time && (\n            (isAdmin() && incoming().senderRole == 'admin') || (\n              isAccountActive() &&\n              incoming().senderRole == 'user' &&\n              exists(/databases/$(database)/documents/supportTickets/$(ticketId)) &&\n              get(/databases/$(database)/documents/supportTickets/$(ticketId)).data.userId == request.auth.uid &&\n              get(/databases/$(database)/documents/supportTickets/$(ticketId)).data.chatStatus == 'approved'\n            )\n          );\n\n        allow update: if isValidId(ticketId) &&\n          isValidId(messageId) &&\n          isAdmin() &&\n          isValidSupportMessage(incoming(), ticketId, messageId) &&\n          incoming().id == existing().id &&\n          incoming().ticketId == existing().ticketId &&\n          incoming().createdAt == existing().createdAt;\n\n        allow delete: if isValidId(ticketId) && isValidId(messageId) && isAdmin();\n      }\n    }\n  }\n}\n";
// src/components/FirestoreRulesSection.tsx
var import_jsx_runtime = require_jsx_runtime();
var CONSOLE_RULES_URL = "https://console.firebase.google.com/project/jk-store-github/firestore/rules";
function FirestoreRulesSection({ onOpenCollection, onNotify }) {
	const [probing, setProbing] = (0, import_react.useState)(false);
	const [probeResults, setProbeResults] = (0, import_react.useState)(null);
	const [ruleSearch, setRuleSearch] = (0, import_react.useState)("");
	const [showFullCode, setShowFullCode] = (0, import_react.useState)(true);
	const [expandedRuleId, setExpandedRuleId] = (0, import_react.useState)("apps");
	const ruleLines = (0, import_react.useMemo)(() => firestore_default.split("\n"), []);
	const filteredRuleLines = (0, import_react.useMemo)(() => {
		const q = ruleSearch.trim().toLowerCase();
		if (!q) return ruleLines.map((line, index) => ({
			lineNumber: index + 1,
			text: line
		}));
		return ruleLines.map((line, index) => ({
			lineNumber: index + 1,
			text: line
		})).filter((item) => item.text.toLowerCase().includes(q));
	}, [ruleLines, ruleSearch]);
	const handleRunProbe = async () => {
		triggerNativeHaptic();
		setProbing(true);
		try {
			const results = await probeFirestoreCollectionPermissions();
			setProbeResults(results);
			const deniedCount = results.filter((r) => !r.allowed).length;
			if (deniedCount === 0) onNotify(`All ${results.length} collections passed live permission probe!`, "success");
			else onNotify(`${deniedCount} collection(s) denied — publish updated rules in Firebase Console.`, "error");
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Live rules test failed.", "error");
		} finally {
			setProbing(false);
		}
	};
	const handleCopyRules = async () => {
		triggerNativeHaptic();
		try {
			if (navigator.clipboard?.writeText) {
				await navigator.clipboard.writeText(firestore_default);
				onNotify("Complete A-to-Z firestore.rules copied!", "success");
				return;
			}
		} catch {}
		if (await shareNativeText("firestore.rules (A-to-Z)", "rules_version = '2';\nservice cloud.firestore {\n  match /databases/{database}/documents {\n\n    // Pillar 0: Global Default-Deny Safety Net\n    match /{document=**} {\n      allow read, write: if false;\n    }\n\n    // -------------------------------------------------------------------------\n    // Global Hardened Primitives\n    // -------------------------------------------------------------------------\n    function incoming() {\n      return request.resource.data;\n    }\n\n    function existing() {\n      return resource.data;\n    }\n\n    function isSignedIn() {\n      return request.auth != null;\n    }\n\n    function isVerifiedUser() {\n      return isSignedIn() && request.auth.token.email_verified == true;\n    }\n\n    function isValidId(id) {\n      return id is string &&\n        id.size() >= 1 &&\n        id.size() <= 128 &&\n        id.matches('^[a-zA-Z0-9._\\\\-]+$') &&\n        !(id in ['.', '..']);\n    }\n\n    function isOptionalValidId(id) {\n      return id is string && (id == '' || isValidId(id));\n    }\n\n    function isAdmin() {\n      return isVerifiedUser() && (\n        (\n          request.auth.token.email is string &&\n          request.auth.token.email.lower() in [\n            'jayinoxticwala@gmail.com',\n            'inoxticjaytailor@gmail.com'\n          ]\n        ) ||\n        exists(/databases/$(database)/documents/admins/$(request.auth.uid))\n      );\n    }\n\n    function isAccountActive() {\n      return isVerifiedUser() && (\n        isAdmin() ||\n        !exists(/databases/$(database)/documents/users/$(request.auth.uid)) ||\n        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.get('disabled', false) == false\n      );\n    }\n\n    function isSafeUrl(url) {\n      return url is string &&\n        url.size() >= 1 &&\n        url.size() <= 600 &&\n        (url.matches('^https://.*') || url.matches('^/src/assets/images/.*'));\n    }\n\n    function isOptionalSafeUrl(url) {\n      return url is string &&\n        (url == '' || (url.size() <= 600 && (url.matches('^https://.*') || url.matches('^/src/assets/images/.*'))));\n    }\n\n    function isValidCategory(cat) {\n      return cat in [\n        'Productivity',\n        'Media',\n        'Photography',\n        'Tools',\n        'Browsers',\n        'Health',\n        'Developer',\n        'Education',\n        'Games',\n        'Utilities'\n      ];\n    }\n\n    function isValidNotificationKind(kind) {\n      return kind in ['announcement', 'app_update', 'store_update'];\n    }\n\n    function isValidMaintenanceTheme(theme) {\n      return theme in ['emerald', 'midnight', 'amber', 'minimal'];\n    }\n\n    function isValidSeverity(sev) {\n      return sev in ['info', 'low', 'medium', 'high', 'critical'];\n    }\n\n    function isValidPlatform(platform) {\n      return platform in ['android_apk', 'web'];\n    }\n\n    // -------------------------------------------------------------------------\n    // Entity Validation Blueprints\n    // -------------------------------------------------------------------------\n    function isValidAppListing(data) {\n      return data.keys().hasAll([\n          'id', 'name', 'packageName', 'developer', 'category', 'tagline',\n          'description', 'iconUrl', 'bannerUrl', 'screenshots', 'downloadUrl',\n          'githubRepo', 'version', 'versionCode', 'fileSize', 'minAndroid',\n          'whatsNew', 'versionHistory', 'featured', 'published',\n          'downloadsCount', 'ratingSum', 'ratingCount', 'createdBy',\n          'createdAt', 'updatedAt'\n        ]) &&\n        data.keys().hasOnly([\n          'id', 'name', 'packageName', 'developer', 'category', 'tagline',\n          'description', 'iconUrl', 'bannerUrl', 'screenshots', 'downloadUrl',\n          'mirrorUrls', 'githubRepo', 'version', 'versionCode', 'fileSize',\n          'minAndroid', 'minRamMb', 'whatsNew', 'versionHistory', 'featured',\n          'published', 'downloadsCount', 'ratingSum', 'ratingCount', 'createdBy',\n          'createdAt', 'updatedAt'\n        ]) &&\n        isValidId(data.id) &&\n        data.name is string && data.name.size() >= 1 && data.name.size() <= 80 &&\n        data.packageName is string && data.packageName.size() >= 3 && data.packageName.size() <= 120 && data.packageName.matches('^[a-zA-Z0-9._\\\\-]+$') &&\n        data.developer is string && data.developer.size() >= 1 && data.developer.size() <= 80 &&\n        isValidCategory(data.category) &&\n        data.tagline is string && data.tagline.size() >= 1 && data.tagline.size() <= 140 &&\n        data.description is string && data.description.size() >= 1 && data.description.size() <= 4000 &&\n        isSafeUrl(data.iconUrl) &&\n        isOptionalSafeUrl(data.bannerUrl) &&\n        data.screenshots is list && data.screenshots.size() <= 6 &&\n        (data.screenshots.size() == 0 || isSafeUrl(data.screenshots[0])) &&\n        isSafeUrl(data.downloadUrl) &&\n        (!('mirrorUrls' in data) || (\n          data.mirrorUrls is list &&\n          data.mirrorUrls.size() <= 6 &&\n          (data.mirrorUrls.size() == 0 || isSafeUrl(data.mirrorUrls[0]))\n        )) &&\n        data.githubRepo is string && data.githubRepo.size() <= 160 &&\n        data.version is string && data.version.size() >= 1 && data.version.size() <= 40 &&\n        data.versionCode is int && data.versionCode >= 1 && data.versionCode <= 999999 &&\n        data.fileSize is string && data.fileSize.size() >= 1 && data.fileSize.size() <= 30 &&\n        data.minAndroid is string && data.minAndroid.size() >= 1 && data.minAndroid.size() <= 30 &&\n        (!('minRamMb' in data) || (data.minRamMb is int && data.minRamMb >= 0 && data.minRamMb <= 131072)) &&\n        data.whatsNew is string && data.whatsNew.size() <= 1500 &&\n        data.versionHistory is list && data.versionHistory.size() <= 20 &&\n        (data.versionHistory.size() == 0 || data.versionHistory[0] is map) &&\n        data.featured is bool &&\n        data.published is bool &&\n        data.downloadsCount is int && data.downloadsCount >= 0 &&\n        data.ratingSum is int && data.ratingSum >= 0 &&\n        data.ratingCount is int && data.ratingCount >= 0 &&\n        data.createdBy is string && data.createdBy.size() >= 1 && data.createdBy.size() <= 128 &&\n        data.createdAt is timestamp &&\n        data.updatedAt is timestamp;\n    }\n\n    function isValidAppReview(data, appId) {\n      return data.keys().hasAll([\n          'appId', 'userId', 'userName', 'userPhoto', 'rating',\n          'comment', 'appVersion', 'visible', 'createdAt', 'updatedAt'\n        ]) &&\n        data.keys().hasOnly([\n          'appId', 'userId', 'userName', 'userPhoto', 'rating',\n          'comment', 'appVersion', 'visible', 'createdAt', 'updatedAt'\n        ]) &&\n        isValidId(data.appId) && data.appId == appId &&\n        data.userId is string && data.userId.size() >= 1 && data.userId.size() <= 128 &&\n        data.userName is string && data.userName.size() >= 1 && data.userName.size() <= 80 &&\n        isOptionalSafeUrl(data.userPhoto) &&\n        data.rating is int && data.rating >= 1 && data.rating <= 5 &&\n        data.comment is string && data.comment.size() >= 1 && data.comment.size() <= 1200 &&\n        data.appVersion is string && data.appVersion.size() >= 1 && data.appVersion.size() <= 40 &&\n        data.visible is bool &&\n        data.createdAt is timestamp &&\n        data.updatedAt is timestamp;\n    }\n\n    function isValidStoreRelease(data) {\n      return data.keys().hasAll([\n          'id', 'version', 'versionCode', 'title', 'changelog',\n          'downloadUrl', 'fileSize', 'sha256', 'mandatory', 'published',\n          'createdBy', 'createdAt', 'updatedAt'\n        ]) &&\n        data.keys().hasOnly([\n          'id', 'version', 'versionCode', 'title', 'changelog',\n          'downloadUrl', 'fileSize', 'sha256', 'mandatory', 'published',\n          'createdBy', 'createdAt', 'updatedAt'\n        ]) &&\n        isValidId(data.id) &&\n        data.version is string && data.version.size() >= 1 && data.version.size() <= 40 &&\n        data.versionCode is int && data.versionCode >= 1 && data.versionCode <= 999999 &&\n        data.title is string && data.title.size() >= 1 && data.title.size() <= 120 &&\n        data.changelog is string && data.changelog.size() >= 1 && data.changelog.size() <= 3000 &&\n        isSafeUrl(data.downloadUrl) &&\n        data.fileSize is string && data.fileSize.size() >= 1 && data.fileSize.size() <= 30 &&\n        data.sha256 is string && data.sha256.size() <= 128 &&\n        data.mandatory is bool &&\n        data.published is bool &&\n        data.createdBy is string && data.createdBy.size() >= 1 && data.createdBy.size() <= 128 &&\n        data.createdAt is timestamp &&\n        data.updatedAt is timestamp;\n    }\n\n    function isValidPushNotification(data) {\n      return data.keys().hasAll([\n          'id', 'title', 'body', 'kind', 'targetAppId',\n          'actionUrl', 'active', 'createdBy', 'createdAt'\n        ]) &&\n        data.keys().hasOnly([\n          'id', 'title', 'body', 'kind', 'targetAppId',\n          'actionUrl', 'active', 'createdBy', 'createdAt', 'updatedAt'\n        ]) &&\n        isValidId(data.id) &&\n        data.title is string && data.title.size() >= 1 && data.title.size() <= 100 &&\n        data.body is string && data.body.size() >= 1 && data.body.size() <= 500 &&\n        isValidNotificationKind(data.kind) &&\n        isOptionalValidId(data.targetAppId) &&\n        isOptionalSafeUrl(data.actionUrl) &&\n        data.active is bool &&\n        data.createdBy is string && data.createdBy.size() >= 1 && data.createdBy.size() <= 128 &&\n        data.createdAt is timestamp &&\n        (!('updatedAt' in data) || data.updatedAt is timestamp);\n    }\n\n    function isValidStoreConfig(data) {\n      return data.keys().hasAll([\n          'storeName', 'tagline', 'githubOwner', 'githubRepo',\n          'githubBranch', 'assetsPath', 'maintenanceEnabled',\n          'maintenanceTitle', 'maintenanceMessage', 'maintenanceEta',\n          'maintenanceTheme', 'maintenanceProgress', 'maintenanceShowProgress',\n          'maintenanceSupportEmail', 'updatedAt'\n        ]) &&\n        data.keys().hasOnly([\n          'storeName', 'tagline', 'githubOwner', 'githubRepo',\n          'githubBranch', 'assetsPath', 'maintenanceEnabled',\n          'maintenanceTitle', 'maintenanceMessage', 'maintenanceEta',\n          'maintenanceTheme', 'maintenanceProgress', 'maintenanceShowProgress',\n          'maintenanceSupportEmail', 'maintenanceProgressMode',\n          'maintenanceStartIso', 'maintenanceEndIso', 'maintenanceAutoRestore',\n          'liveApiServerUrl', 'updatedAt'\n        ]) &&\n        data.storeName is string && data.storeName.size() >= 1 && data.storeName.size() <= 60 &&\n        data.tagline is string && data.tagline.size() >= 1 && data.tagline.size() <= 140 &&\n        data.githubOwner is string && data.githubOwner.size() <= 100 &&\n        data.githubRepo is string && data.githubRepo.size() <= 100 &&\n        data.githubBranch is string && data.githubBranch.size() >= 1 && data.githubBranch.size() <= 60 &&\n        data.assetsPath is string && data.assetsPath.size() <= 120 &&\n        data.maintenanceEnabled is bool &&\n        data.maintenanceTitle is string && data.maintenanceTitle.size() >= 1 && data.maintenanceTitle.size() <= 100 &&\n        data.maintenanceMessage is string && data.maintenanceMessage.size() >= 1 && data.maintenanceMessage.size() <= 500 &&\n        data.maintenanceEta is string && data.maintenanceEta.size() <= 80 &&\n        isValidMaintenanceTheme(data.maintenanceTheme) &&\n        data.maintenanceProgress is int && data.maintenanceProgress >= 0 && data.maintenanceProgress <= 100 &&\n        data.maintenanceShowProgress is bool &&\n        data.maintenanceSupportEmail is string && data.maintenanceSupportEmail.size() <= 120 &&\n        (!('maintenanceProgressMode' in data) || (data.maintenanceProgressMode in ['auto', 'custom'])) &&\n        (!('maintenanceStartIso' in data) || (data.maintenanceStartIso is string && data.maintenanceStartIso.size() <= 48)) &&\n        (!('maintenanceEndIso' in data) || (data.maintenanceEndIso is string && data.maintenanceEndIso.size() <= 48)) &&\n        (!('maintenanceAutoRestore' in data) || data.maintenanceAutoRestore is bool) &&\n        (!('liveApiServerUrl' in data) || (isOptionalSafeUrl(data.liveApiServerUrl) && data.liveApiServerUrl.size() <= 240)) &&\n        data.updatedAt is timestamp;\n    }\n\n    function isValidAdminRecord(data, uid) {\n      return data.keys().hasAll(['uid', 'grantedBy', 'createdAt']) &&\n        data.keys().hasOnly(['uid', 'grantedBy', 'createdAt']) &&\n        data.uid is string && data.uid == uid && data.uid.size() >= 1 && data.uid.size() <= 128 &&\n        data.grantedBy is string && data.grantedBy.size() >= 1 && data.grantedBy.size() <= 128 &&\n        data.createdAt is timestamp;\n    }\n\n    function isValidUserProfile(data, uid) {\n      return data.keys().hasAll(['uid', 'displayName', 'email', 'photoURL', 'createdAt', 'updatedAt']) &&\n        data.keys().hasOnly(['uid', 'displayName', 'email', 'photoURL', 'disabled', 'createdAt', 'updatedAt']) &&\n        data.uid is string && data.uid == uid && data.uid.size() <= 128 &&\n        data.displayName is string && data.displayName.size() >= 1 && data.displayName.size() <= 80 &&\n        data.email is string && data.email.size() >= 3 && data.email.size() <= 160 &&\n        isOptionalSafeUrl(data.photoURL) &&\n        (!('disabled' in data) || data.disabled is bool) &&\n        data.createdAt is timestamp &&\n        data.updatedAt is timestamp;\n    }\n\n    function isValidDeviceSession(data, sessionId) {\n      return data.keys().hasAll([\n          'id', 'userId', 'deviceId', 'deviceName', 'platform',\n          'active', 'loginAt', 'lastActiveAt'\n        ]) &&\n        data.keys().hasOnly([\n          'id', 'userId', 'userEmail', 'userName', 'deviceId', 'deviceName',\n          'osInfo', 'platform', 'appVersion', 'timezone', 'screenSize',\n          'active', 'suspicious', 'suspiciousReason', 'revokedReason',\n          'loginAt', 'lastActiveAt', 'logoutAt'\n        ]) &&\n        data.id is string && data.id == sessionId &&\n        data.userId is string && data.userId.size() >= 1 && data.userId.size() <= 128 &&\n        (!('userEmail' in data) || (data.userEmail is string && data.userEmail.size() <= 160)) &&\n        (!('userName' in data) || (data.userName is string && data.userName.size() <= 80)) &&\n        data.deviceId is string && data.deviceId.size() <= 120 &&\n        data.deviceName is string && data.deviceName.size() <= 100 &&\n        (!('osInfo' in data) || (data.osInfo is string && data.osInfo.size() <= 80)) &&\n        isValidPlatform(data.platform) &&\n        (!('appVersion' in data) || (data.appVersion is string && data.appVersion.size() <= 40)) &&\n        (!('timezone' in data) || (data.timezone is string && data.timezone.size() <= 80)) &&\n        (!('screenSize' in data) || (data.screenSize is string && data.screenSize.size() <= 40)) &&\n        data.active is bool &&\n        (!('suspicious' in data) || data.suspicious is bool) &&\n        (!('suspiciousReason' in data) || (data.suspiciousReason is string && data.suspiciousReason.size() <= 300)) &&\n        (!('revokedReason' in data) || (data.revokedReason is string && data.revokedReason.size() <= 120)) &&\n        data.loginAt is timestamp &&\n        data.lastActiveAt is timestamp &&\n        (!('logoutAt' in data) || data.logoutAt == null || data.logoutAt is timestamp);\n    }\n\n    function isValidActivityLog(data, logId) {\n      return data.keys().hasAll([\n          'id', 'userId', 'eventType', 'severity', 'details', 'platform', 'createdAt'\n        ]) &&\n        data.keys().hasOnly([\n          'id', 'userId', 'userEmail', 'userName', 'eventType', 'severity',\n          'details', 'deviceId', 'deviceName', 'osInfo', 'platform', 'createdAt'\n        ]) &&\n        data.id is string && data.id == logId &&\n        data.userId is string && data.userId.size() >= 1 && data.userId.size() <= 128 &&\n        (!('userEmail' in data) || (data.userEmail is string && data.userEmail.size() <= 160)) &&\n        (!('userName' in data) || (data.userName is string && data.userName.size() <= 80)) &&\n        data.eventType is string && data.eventType.size() >= 1 && data.eventType.size() <= 40 &&\n        isValidSeverity(data.severity) &&\n        data.details is string && data.details.size() <= 350 &&\n        (!('deviceId' in data) || (data.deviceId is string && data.deviceId.size() <= 120)) &&\n        (!('deviceName' in data) || (data.deviceName is string && data.deviceName.size() <= 100)) &&\n        (!('osInfo' in data) || (data.osInfo is string && data.osInfo.size() <= 80)) &&\n        isValidPlatform(data.platform) &&\n        data.createdAt is timestamp;\n    }\n\n    function isValidSecurityAlert(data, alertId) {\n      return data.keys().hasAll([\n          'id', 'userId', 'category', 'severity', 'reason', 'resolved', 'createdAt'\n        ]) &&\n        data.keys().hasOnly([\n          'id', 'userId', 'userEmail', 'userName', 'category', 'severity',\n          'reason', 'deviceName', 'osInfo', 'resolved', 'actionTaken', 'createdAt'\n        ]) &&\n        data.id is string && data.id == alertId &&\n        data.userId is string && data.userId.size() >= 1 && data.userId.size() <= 128 &&\n        (!('userEmail' in data) || (data.userEmail is string && data.userEmail.size() <= 160)) &&\n        (!('userName' in data) || (data.userName is string && data.userName.size() <= 80)) &&\n        data.category is string && data.category.size() >= 1 && data.category.size() <= 40 &&\n        isValidSeverity(data.severity) &&\n        data.reason is string && data.reason.size() <= 350 &&\n        (!('deviceName' in data) || (data.deviceName is string && data.deviceName.size() <= 100)) &&\n        (!('osInfo' in data) || (data.osInfo is string && data.osInfo.size() <= 80)) &&\n        data.resolved is bool &&\n        (!('actionTaken' in data) || (data.actionTaken is string && data.actionTaken.size() <= 200)) &&\n        data.createdAt is timestamp;\n    }\n\n    function isValidSupportTicket(data, ticketId) {\n      return data.keys().hasAll([\n          'id', 'trackingCode', 'userId', 'subject', 'description',\n          'priority', 'status', 'chatStatus', 'adminNotes', 'createdAt', 'updatedAt'\n        ]) &&\n        data.keys().hasOnly([\n          'id', 'trackingCode', 'userId', 'userEmail', 'userName', 'category',\n          'subject', 'description', 'priority', 'status', 'chatStatus',\n          'deviceName', 'adminNotes', 'createdAt', 'updatedAt'\n        ]) &&\n        data.id is string && data.id == ticketId &&\n        data.trackingCode is string && data.trackingCode.size() >= 1 && data.trackingCode.size() <= 40 &&\n        data.userId is string && data.userId.size() >= 1 && data.userId.size() <= 128 &&\n        (!('userEmail' in data) || (data.userEmail is string && data.userEmail.size() <= 160)) &&\n        (!('userName' in data) || (data.userName is string && data.userName.size() <= 80)) &&\n        (!('category' in data) || (data.category is string && data.category.size() <= 80)) &&\n        data.subject is string && data.subject.size() >= 1 && data.subject.size() <= 140 &&\n        data.description is string && data.description.size() >= 1 && data.description.size() <= 2100 &&\n        data.priority in ['normal', 'high', 'urgent'] &&\n        data.status in ['open', 'in_review', 'resolved', 'closed'] &&\n        data.chatStatus in ['none', 'requested', 'approved', 'closed'] &&\n        (!('deviceName' in data) || (data.deviceName is string && data.deviceName.size() <= 100)) &&\n        data.adminNotes is string && data.adminNotes.size() <= 1000 &&\n        data.createdAt is timestamp &&\n        data.updatedAt is timestamp;\n    }\n\n    function isValidSupportMessage(data, ticketId, messageId) {\n      return data.keys().hasAll([\n          'id', 'ticketId', 'senderId', 'senderName', 'senderRole', 'text', 'createdAt'\n        ]) &&\n        data.keys().hasOnly([\n          'id', 'ticketId', 'senderId', 'senderName', 'senderRole', 'text', 'createdAt'\n        ]) &&\n        data.id is string && data.id == messageId &&\n        data.ticketId is string && data.ticketId == ticketId &&\n        data.senderId is string && data.senderId.size() >= 1 && data.senderId.size() <= 128 &&\n        data.senderName is string && data.senderName.size() >= 1 && data.senderName.size() <= 80 &&\n        data.senderRole in ['user', 'admin'] &&\n        data.text is string && data.text.size() >= 1 && data.text.size() <= 1100 &&\n        data.createdAt is timestamp;\n    }\n\n    // -------------------------------------------------------------------------\n    // Collection: /apps/{appId}\n    // -------------------------------------------------------------------------\n    match /apps/{appId} {\n      allow get: if isValidId(appId) && (existing().published == true || isAdmin());\n      allow list: if resource.data.published == true || isAdmin();\n\n      allow create: if isValidId(appId) &&\n        isValidAppListing(incoming()) &&\n        incoming().id == appId &&\n        incoming().createdBy == request.auth.uid &&\n        incoming().createdAt == request.time &&\n        incoming().updatedAt == request.time &&\n        isAdmin();\n\n      allow update: if isValidId(appId) &&\n        isValidAppListing(incoming()) &&\n        incoming().id == existing().id &&\n        incoming().createdBy == existing().createdBy &&\n        incoming().createdAt == existing().createdAt &&\n        incoming().updatedAt == request.time && (\n          // Tier 1: Admin full update\n          isAdmin() ||\n          // Tier 2 Action: Active verified user download increment (+1 only)\n          (\n            isAccountActive() &&\n            existing().published == true &&\n            incoming().diff(existing()).affectedKeys().hasOnly(['downloadsCount', 'updatedAt']) &&\n            incoming().downloadsCount == existing().downloadsCount + 1\n          ) ||\n          // Tier 2 Action: Atomic review creation sync\n          (\n            isAccountActive() &&\n            existing().published == true &&\n            incoming().diff(existing()).affectedKeys().hasOnly(['ratingSum', 'ratingCount', 'updatedAt']) &&\n            incoming().ratingCount == existing().ratingCount + 1 &&\n            !exists(/databases/$(database)/documents/apps/$(appId)/reviews/$(request.auth.uid)) &&\n            existsAfter(/databases/$(database)/documents/apps/$(appId)/reviews/$(request.auth.uid)) &&\n            incoming().ratingSum == existing().ratingSum + getAfter(/databases/$(database)/documents/apps/$(appId)/reviews/$(request.auth.uid)).data.rating\n          ) ||\n          // Tier 2 Action: Atomic review update sync\n          (\n            isAccountActive() &&\n            existing().published == true &&\n            incoming().diff(existing()).affectedKeys().hasOnly(['ratingSum', 'updatedAt']) &&\n            exists(/databases/$(database)/documents/apps/$(appId)/reviews/$(request.auth.uid)) &&\n            existsAfter(/databases/$(database)/documents/apps/$(appId)/reviews/$(request.auth.uid)) &&\n            incoming().ratingSum == existing().ratingSum + getAfter(/databases/$(database)/documents/apps/$(appId)/reviews/$(request.auth.uid)).data.rating - get(/databases/$(database)/documents/apps/$(appId)/reviews/$(request.auth.uid)).data.rating\n          ) ||\n          // Tier 2 Action: Atomic review deletion sync\n          (\n            isAccountActive() &&\n            existing().published == true &&\n            incoming().diff(existing()).affectedKeys().hasOnly(['ratingSum', 'ratingCount', 'updatedAt']) &&\n            incoming().ratingCount == existing().ratingCount - 1 &&\n            exists(/databases/$(database)/documents/apps/$(appId)/reviews/$(request.auth.uid)) &&\n            !existsAfter(/databases/$(database)/documents/apps/$(appId)/reviews/$(request.auth.uid)) &&\n            incoming().ratingSum == existing().ratingSum - get(/databases/$(database)/documents/apps/$(appId)/reviews/$(request.auth.uid)).data.rating\n          )\n        );\n\n      allow delete: if isValidId(appId) && isAdmin();\n\n      // -----------------------------------------------------------------------\n      // Subcollection: /apps/{appId}/reviews/{reviewId}\n      // -----------------------------------------------------------------------\n      match /reviews/{reviewId} {\n        allow get: if isValidId(appId) && isValidId(reviewId) && (existing().visible == true || isAdmin() || (isSignedIn() && existing().userId == request.auth.uid));\n        allow list: if resource.data.visible == true || isAdmin() || (isSignedIn() && resource.data.userId == request.auth.uid);\n\n        allow create: if isValidId(appId) &&\n          isValidId(reviewId) &&\n          isAccountActive() &&\n          isValidAppReview(incoming(), appId) &&\n          reviewId == request.auth.uid &&\n          incoming().userId == request.auth.uid &&\n          incoming().visible == true &&\n          incoming().createdAt == request.time &&\n          incoming().updatedAt == request.time &&\n          exists(/databases/$(database)/documents/apps/$(appId)) &&\n          get(/databases/$(database)/documents/apps/$(appId)).data.published == true;\n\n        allow update: if isValidId(appId) &&\n          isValidId(reviewId) &&\n          isValidAppReview(incoming(), appId) &&\n          incoming().appId == existing().appId &&\n          incoming().userId == existing().userId &&\n          incoming().createdAt == existing().createdAt &&\n          incoming().updatedAt == request.time && (\n            // Tier 1: Admin moderation & JK Manager edits\n            isAdmin() ||\n            // Tier 2: Active review author edits own rating/comment\n            (\n              isAccountActive() &&\n              reviewId == request.auth.uid &&\n              existing().userId == request.auth.uid &&\n              incoming().visible == existing().visible &&\n              incoming().diff(existing()).affectedKeys().hasOnly(['rating', 'comment', 'userName', 'userPhoto', 'appVersion', 'updatedAt'])\n            )\n          );\n\n        allow delete: if isValidId(appId) &&\n          isValidId(reviewId) &&\n          (isAdmin() || (isAccountActive() && reviewId == request.auth.uid && existing().userId == request.auth.uid));\n      }\n    }\n\n    // -------------------------------------------------------------------------\n    // Collection: /storeReleases/{releaseId} (Live Push Store Updater)\n    // -------------------------------------------------------------------------\n    match /storeReleases/{releaseId} {\n      allow get: if isValidId(releaseId) && (existing().published == true || isAdmin());\n      allow list: if resource.data.published == true || isAdmin();\n\n      allow create: if isValidId(releaseId) &&\n        isValidStoreRelease(incoming()) &&\n        incoming().id == releaseId &&\n        incoming().createdBy == request.auth.uid &&\n        incoming().createdAt == request.time &&\n        incoming().updatedAt == request.time &&\n        isAdmin();\n\n      allow update: if isValidId(releaseId) &&\n        isValidStoreRelease(incoming()) &&\n        incoming().id == existing().id &&\n        incoming().createdBy == existing().createdBy &&\n        incoming().createdAt == existing().createdAt &&\n        incoming().updatedAt == request.time &&\n        isAdmin();\n\n      allow delete: if isValidId(releaseId) && isAdmin();\n    }\n\n    // -------------------------------------------------------------------------\n    // Collection: /notifications/{notificationId} (Live Push Notifications)\n    // -------------------------------------------------------------------------\n    match /notifications/{notificationId} {\n      allow get: if isValidId(notificationId) && (existing().active == true || isAdmin());\n      allow list: if resource.data.active == true || isAdmin();\n\n      allow create: if isValidId(notificationId) &&\n        isValidPushNotification(incoming()) &&\n        incoming().id == notificationId &&\n        incoming().createdBy == request.auth.uid &&\n        incoming().createdAt == request.time &&\n        (!('updatedAt' in incoming()) || incoming().updatedAt == request.time) &&\n        isAdmin();\n\n      allow update: if isValidId(notificationId) &&\n        isValidPushNotification(incoming()) &&\n        incoming().id == existing().id &&\n        incoming().createdBy == existing().createdBy &&\n        incoming().createdAt == existing().createdAt &&\n        (!('updatedAt' in incoming()) || incoming().updatedAt == request.time) &&\n        isAdmin();\n\n      allow delete: if isValidId(notificationId) && isAdmin();\n    }\n\n    // -------------------------------------------------------------------------\n    // Collection: /storeConfig/{configId} (Live Store & Maintenance Settings)\n    // -------------------------------------------------------------------------\n    match /storeConfig/{configId} {\n      allow get: if isValidId(configId) && configId == 'public';\n      allow list: if isAdmin();\n\n      allow create, update: if isValidId(configId) &&\n        configId == 'public' &&\n        isValidStoreConfig(incoming()) &&\n        incoming().updatedAt == request.time &&\n        isAdmin();\n\n      allow delete: if false;\n    }\n\n    // -------------------------------------------------------------------------\n    // Collection: /admins/{uid} (Admin Role Registry)\n    // -------------------------------------------------------------------------\n    match /admins/{uid} {\n      allow get: if isValidId(uid) && isSignedIn() && (request.auth.uid == uid || isAdmin());\n      allow list: if isAdmin();\n\n      allow create: if isValidId(uid) &&\n        isValidAdminRecord(incoming(), uid) &&\n        incoming().grantedBy == request.auth.uid &&\n        incoming().createdAt == request.time &&\n        isAdmin();\n\n      allow update: if isValidId(uid) &&\n        isValidAdminRecord(incoming(), uid) &&\n        incoming().uid == existing().uid &&\n        incoming().createdAt == existing().createdAt &&\n        isAdmin();\n\n      allow delete: if isValidId(uid) && isAdmin();\n    }\n\n    // -------------------------------------------------------------------------\n    // Collection: /users/{uid} (PII Isolated + Real-Time Enable/Disable)\n    // -------------------------------------------------------------------------\n    match /users/{uid} {\n      allow get: if isValidId(uid) && isSignedIn() && (request.auth.uid == uid || isAdmin());\n      allow list: if isAdmin();\n\n      allow create: if isValidId(uid) &&\n        isValidUserProfile(incoming(), uid) &&\n        incoming().createdAt == request.time &&\n        incoming().updatedAt == request.time && (\n          isAdmin() || (\n            isVerifiedUser() &&\n            request.auth.uid == uid &&\n            incoming().email == request.auth.token.email &&\n            incoming().disabled == false\n          )\n        );\n\n      allow update: if isValidId(uid) &&\n        isValidUserProfile(incoming(), uid) &&\n        incoming().uid == existing().uid &&\n        incoming().email == existing().email &&\n        incoming().createdAt == existing().createdAt &&\n        incoming().updatedAt == request.time && (\n          isAdmin() || (\n            isAccountActive() &&\n            request.auth.uid == uid &&\n            incoming().diff(existing()).affectedKeys().hasOnly(['displayName', 'photoURL', 'updatedAt'])\n          )\n        );\n\n      allow delete: if isValidId(uid) && isAdmin();\n    }\n\n    // -------------------------------------------------------------------------\n    // Collection: /deviceSessions/{sessionId} (Active Device & Remote Logout)\n    // -------------------------------------------------------------------------\n    match /deviceSessions/{sessionId} {\n      allow get: if isValidId(sessionId) && isSignedIn() && (\n        existing().userId == request.auth.uid || isAdmin()\n      );\n      allow list: if isSignedIn() && (\n        resource.data.userId == request.auth.uid || isAdmin()\n      );\n\n      allow create: if isValidId(sessionId) &&\n        isSignedIn() &&\n        isValidDeviceSession(incoming(), sessionId) &&\n        (incoming().userId == request.auth.uid || isAdmin()) &&\n        incoming().loginAt == request.time &&\n        incoming().lastActiveAt == request.time;\n\n      allow update: if isValidId(sessionId) &&\n        isSignedIn() &&\n        isValidDeviceSession(incoming(), sessionId) &&\n        incoming().id == existing().id &&\n        incoming().userId == existing().userId &&\n        incoming().loginAt == existing().loginAt && (\n          isAdmin() || (\n            existing().userId == request.auth.uid &&\n            incoming().lastActiveAt == request.time &&\n            incoming().diff(existing()).affectedKeys().hasOnly(['active', 'revokedReason', 'logoutAt', 'lastActiveAt'])\n          )\n        );\n\n      allow delete: if isValidId(sessionId) && isAdmin();\n    }\n\n    // -------------------------------------------------------------------------\n    // Collection: /activityLogs/{logId} (Login / Logout / Direct Close Audit)\n    // -------------------------------------------------------------------------\n    match /activityLogs/{logId} {\n      allow get: if isValidId(logId) && isSignedIn() && (\n        existing().userId == request.auth.uid || isAdmin()\n      );\n      allow list: if isSignedIn() && (\n        resource.data.userId == request.auth.uid || isAdmin()\n      );\n\n      allow create: if isValidId(logId) &&\n        isSignedIn() &&\n        isValidActivityLog(incoming(), logId) &&\n        (incoming().userId == request.auth.uid || isAdmin()) &&\n        incoming().createdAt == request.time;\n\n      allow update: if isValidId(logId) &&\n        isAdmin() &&\n        isValidActivityLog(incoming(), logId) &&\n        incoming().id == existing().id &&\n        incoming().createdAt == existing().createdAt;\n\n      allow delete: if isValidId(logId) && isAdmin();\n    }\n\n    // -------------------------------------------------------------------------\n    // Collection: /securityAlerts/{alertId} (Anti-Spam / Scam / Bot Alerts)\n    // -------------------------------------------------------------------------\n    match /securityAlerts/{alertId} {\n      allow get: if isValidId(alertId) && isAdmin();\n      allow list: if isAdmin();\n\n      allow create: if isValidId(alertId) &&\n        isSignedIn() &&\n        isValidSecurityAlert(incoming(), alertId) &&\n        (incoming().userId == request.auth.uid || isAdmin()) &&\n        incoming().resolved == false &&\n        incoming().createdAt == request.time;\n\n      allow update: if isValidId(alertId) &&\n        isAdmin() &&\n        isValidSecurityAlert(incoming(), alertId) &&\n        incoming().id == existing().id &&\n        incoming().createdAt == existing().createdAt;\n\n      allow delete: if isValidId(alertId) && isAdmin();\n    }\n\n    // -------------------------------------------------------------------------\n    // Collection: /supportTickets/{ticketId} (Complaints & Admin-Approved Chat)\n    // -------------------------------------------------------------------------\n    match /supportTickets/{ticketId} {\n      allow get: if isValidId(ticketId) && isSignedIn() && (\n        existing().userId == request.auth.uid || isAdmin()\n      );\n      allow list: if isSignedIn() && (\n        resource.data.userId == request.auth.uid || isAdmin()\n      );\n\n      allow create: if isValidId(ticketId) &&\n        isValidSupportTicket(incoming(), ticketId) &&\n        incoming().status == 'open' &&\n        incoming().chatStatus in ['none', 'requested'] &&\n        incoming().adminNotes == '' &&\n        incoming().createdAt == request.time &&\n        incoming().updatedAt == request.time && (\n          isAdmin() || (\n            isAccountActive() &&\n            incoming().userId == request.auth.uid\n          )\n        );\n\n      allow update: if isValidId(ticketId) &&\n        isSignedIn() &&\n        isValidSupportTicket(incoming(), ticketId) &&\n        incoming().id == existing().id &&\n        incoming().userId == existing().userId &&\n        incoming().createdAt == existing().createdAt &&\n        incoming().updatedAt == request.time && (\n          isAdmin() || (\n            isAccountActive() &&\n            existing().userId == request.auth.uid &&\n            incoming().diff(existing()).affectedKeys().hasOnly(['chatStatus', 'updatedAt']) &&\n            existing().chatStatus == 'none' &&\n            incoming().chatStatus == 'requested'\n          )\n        );\n\n      allow delete: if isValidId(ticketId) && isAdmin();\n\n      match /messages/{messageId} {\n        allow get: if isValidId(ticketId) && isValidId(messageId) && isSignedIn() && (\n          isAdmin() || (\n            exists(/databases/$(database)/documents/supportTickets/$(ticketId)) &&\n            get(/databases/$(database)/documents/supportTickets/$(ticketId)).data.userId == request.auth.uid\n          )\n        );\n\n        allow list: if isValidId(ticketId) && isSignedIn() && (\n          isAdmin() || (\n            exists(/databases/$(database)/documents/supportTickets/$(ticketId)) &&\n            get(/databases/$(database)/documents/supportTickets/$(ticketId)).data.userId == request.auth.uid\n          )\n        );\n\n        allow create: if isValidId(ticketId) &&\n          isValidId(messageId) &&\n          isSignedIn() &&\n          isValidSupportMessage(incoming(), ticketId, messageId) &&\n          incoming().senderId == request.auth.uid &&\n          incoming().createdAt == request.time && (\n            (isAdmin() && incoming().senderRole == 'admin') || (\n              isAccountActive() &&\n              incoming().senderRole == 'user' &&\n              exists(/databases/$(database)/documents/supportTickets/$(ticketId)) &&\n              get(/databases/$(database)/documents/supportTickets/$(ticketId)).data.userId == request.auth.uid &&\n              get(/databases/$(database)/documents/supportTickets/$(ticketId)).data.chatStatus == 'approved'\n            )\n          );\n\n        allow update: if isValidId(ticketId) &&\n          isValidId(messageId) &&\n          isAdmin() &&\n          isValidSupportMessage(incoming(), ticketId, messageId) &&\n          incoming().id == existing().id &&\n          incoming().ticketId == existing().ticketId &&\n          incoming().createdAt == existing().createdAt;\n\n        allow delete: if isValidId(ticketId) && isValidId(messageId) && isAdmin();\n      }\n    }\n  }\n}\n") !== "failed") onNotify("Complete firestore.rules copied/shared!", "success");
		else onNotify("Could not copy automatically. Select from viewer below.", "error");
	};
	const handleDownloadOrShareRules = async () => {
		triggerNativeHaptic();
		if (isNativeAndroidApk()) {
			await shareNativeText("JK Store firestore.rules", firestore_default);
			return;
		}
		const blob = new Blob([firestore_default], { type: "text/plain;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = "firestore.rules";
		a.click();
		URL.revokeObjectURL(url);
		onNotify("Downloaded firestore.rules", "success");
	};
	const passedCount = probeResults ? probeResults.filter((r) => r.allowed).length : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl font-bold tracking-tight text-balance",
					children: "Firestore Rules & Permissions"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-slate-500 mt-0.5 tabular-nums",
					children: [
						"jk-store-github · ",
						ruleLines.length,
						" lines · ",
						FIRESTORE_RULES_CATALOG.length,
						" ",
						"collection specs"
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: probing,
						onClick: () => void handleRunProbe(),
						className: "h-10 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0",
						children: [probing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Test Live Permissions" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: CONSOLE_RULES_URL,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "h-10 px-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Firebase Rules Console" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3.5 h-3.5" })]
					})]
				})]
			}),
			probeResults && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [passedCount === probeResults.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-amber-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-bold tabular-nums",
							children: [
								"Live Probe: ",
								passedCount,
								"/",
								probeResults.length,
								" Collections Allowed"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-slate-500",
						children: passedCount === probeResults.length ? "Published rules match Manager access" : "Copy A-to-Z rules below & Publish in Firebase Console"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5",
					children: probeResults.map((res) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `p-3 rounded-xl border text-xs flex items-center justify-between gap-2 ${res.allowed ? "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/60" : "bg-rose-50/60 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900/60"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-mono font-semibold truncate text-slate-900 dark:text-white",
								children: ["/", res.id]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `text-[11px] truncate ${res.allowed ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300"}`,
								children: res.allowed ? `Allowed · ${res.count ?? 0} docs` : "Denied"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onOpenCollection(res.id),
							className: "px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold shrink-0 hover:border-emerald-500",
							children: "Open"
						})]
					}, res.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode2, { className: "w-5 h-5 text-emerald-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-bold truncate",
								children: "Complete firestore.rules (A-to-Z)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500",
								children: "Ready to paste directly into Firebase Console -> Firestore Database -> Rules"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void handleCopyRules(),
								className: "h-10 px-4 rounded-xl bg-slate-900 dark:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy All Rules" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void handleDownloadOrShareRules(),
								className: "h-10 px-3.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
								children: [isNativeAndroidApk() ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isNativeAndroidApk() ? "Share" : "Download" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowFullCode((v) => !v),
								className: "h-10 px-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold inline-flex items-center gap-1 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
								children: [showFullCode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: showFullCode ? "Hide Code" : "Show Code" })]
							})
						]
					})]
				}), showFullCode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: ruleSearch,
								onChange: (e) => setRuleSearch(e.target.value),
								placeholder: "Search inside rules (e.g. storeConfig, isAdmin, supportTickets, allow list)...",
								className: "w-full h-10 pl-9 pr-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:border-emerald-600"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap items-center gap-1.5",
							children: [
								"isAdmin",
								"apps",
								"storeConfig",
								"users",
								"supportTickets"
							].map((jump) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setRuleSearch((prev) => prev === jump ? "" : jump),
								className: `h-10 px-3 rounded-xl border text-xs font-mono font-medium transition-colors whitespace-nowrap ${ruleSearch === jump ? "bg-emerald-700 border-emerald-700 text-white" : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"}`,
								children: jump
							}, jump))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "max-h-[420px] overflow-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-slate-100 p-3 font-mono text-[11px] leading-relaxed",
						children: filteredRuleLines.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-slate-400 py-4 text-center",
							children: "No matching rule lines found."
						}) : filteredRuleLines.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-3 hover:bg-slate-900/70 px-1 rounded",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-8 text-right text-slate-500 select-none tabular-nums shrink-0",
								children: item.lineNumber
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "whitespace-pre",
								children: item.text || " "
							})]
						}, item.lineNumber))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-5 h-5 text-emerald-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-bold",
						children: "Collection Permissions & Schema Matrix"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500",
						children: "Tap any collection rule to inspect required fields & access guards"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden",
					children: FIRESTORE_RULES_CATALOG.map((spec) => {
						const expanded = expandedRuleId === spec.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white dark:bg-slate-900",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setExpandedRuleId(expanded ? null : spec.id),
								className: "w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-semibold text-slate-900 dark:text-white truncate",
										children: spec.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-mono text-emerald-700 dark:text-emerald-400 truncate",
										children: spec.path
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 shrink-0",
									children: [spec.collectionJumpPath && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										role: "button",
										tabIndex: 0,
										onClick: (e) => {
											e.stopPropagation();
											onOpenCollection(spec.collectionJumpPath);
										},
										onKeyDown: (e) => {
											if (e.key === "Enter" || e.key === " ") {
												e.preventDefault();
												e.stopPropagation();
												onOpenCollection(spec.collectionJumpPath);
											}
										},
										className: "px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-semibold hover:border-emerald-500",
										children: "Browse"
									}), expanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-4 h-4 text-slate-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-4 h-4 text-slate-400" })]
								})]
							}), expanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-4 pb-4 pt-1 bg-slate-50 dark:bg-slate-950/60 space-y-2 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-semibold text-slate-500 mb-0.5",
												children: "Read / List Access"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-slate-900 dark:text-slate-100",
												children: spec.readAccess
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-semibold text-slate-500 mb-0.5",
												children: "Create / Update / Delete"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-slate-900 dark:text-slate-100",
												children: spec.writeAccess
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-slate-600 dark:text-slate-300",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold",
											children: "Required fields: "
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono",
											children: spec.requiredFields.join(", ")
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-slate-500",
										children: spec.notes
									})
								]
							})]
						}, spec.id);
					})
				})]
			})
		]
	});
}
// src/components/FirestoreQuickOpsPanel.tsx
var CONSOLE_LINKS = [
	{
		label: "Firestore Data",
		url: "https://console.firebase.google.com/project/jk-store-github/firestore/data"
	},
	{
		label: "Rules Editor",
		url: "https://console.firebase.google.com/project/jk-store-github/firestore/rules"
	},
	{
		label: "Indexes",
		url: "https://console.firebase.google.com/project/jk-store-github/firestore/indexes"
	},
	{
		label: "Auth Users",
		url: "https://console.firebase.google.com/project/jk-store-github/authentication/users"
	}
];
function FirestoreQuickOpsPanel({ user, storeConfig, onOpenCollection, onRefreshCounts, onNotify }) {
	const [subTab, setSubTab] = (0, import_react.useState)("store");
	const [configLoading, setConfigLoading] = (0, import_react.useState)(false);
	const [configSaving, setConfigSaving] = (0, import_react.useState)(false);
	const [maintEnabled, setMaintEnabled] = (0, import_react.useState)(storeConfig.maintenanceEnabled);
	const [storeName, setStoreName] = (0, import_react.useState)(storeConfig.storeName);
	const [tagline, setTagline] = (0, import_react.useState)(storeConfig.tagline);
	const [liveApiUrl, setLiveApiUrl] = (0, import_react.useState)(storeConfig.liveApiServerUrl || "");
	const [maintTitle, setMaintTitle] = (0, import_react.useState)(storeConfig.maintenanceTitle);
	const [maintMsg, setMaintMsg] = (0, import_react.useState)(storeConfig.maintenanceMessage);
	const [maintEta, setMaintEta] = (0, import_react.useState)(storeConfig.maintenanceEta);
	const [maintTheme, setMaintTheme] = (0, import_react.useState)(storeConfig.maintenanceTheme);
	const [maintProgress, setMaintProgress] = (0, import_react.useState)(storeConfig.maintenanceProgress);
	const [maintShowProgress, setMaintShowProgress] = (0, import_react.useState)(storeConfig.maintenanceShowProgress);
	const [bTitle, setBTitle] = (0, import_react.useState)("");
	const [bKind, setBKind] = (0, import_react.useState)("announcement");
	const [bBody, setBBody] = (0, import_react.useState)("");
	const [bUrl, setBUrl] = (0, import_react.useState)("");
	const [bSaving, setBSaving] = (0, import_react.useState)(false);
	const [relVer, setRelVer] = (0, import_react.useState)("1.0.0");
	const [relCode, setRelCode] = (0, import_react.useState)(101);
	const [relTitle, setRelTitle] = (0, import_react.useState)("JK Store Update");
	const [relUrl, setRelUrl] = (0, import_react.useState)("https://");
	const [relSize, setRelSize] = (0, import_react.useState)("18 MB");
	const [relNotes, setRelNotes] = (0, import_react.useState)("Performance improvements and bug fixes.");
	const [relMandatory, setRelMandatory] = (0, import_react.useState)(false);
	const [relSaving, setRelSaving] = (0, import_react.useState)(false);
	const [quickApps, setQuickApps] = (0, import_react.useState)([]);
	const [loadingApps, setLoadingApps] = (0, import_react.useState)(false);
	const [busyId, setBusyId] = (0, import_react.useState)(null);
	const [userDocs, setUserDocs] = (0, import_react.useState)([]);
	const [adminIds, setAdminIds] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [loadingUsers, setLoadingUsers] = (0, import_react.useState)(false);
	const [userQuery, setUserQuery] = (0, import_react.useState)("");
	const [grantUidInput, setGrantUidInput] = (0, import_react.useState)("");
	const [ticketDocs, setTicketDocs] = (0, import_react.useState)([]);
	const [loadingTickets, setLoadingTickets] = (0, import_react.useState)(false);
	const [ticketFilter, setTicketFilter] = (0, import_react.useState)("all");
	const [replyDrafts, setReplyDrafts] = (0, import_react.useState)({});
	const [alertDocs, setAlertDocs] = (0, import_react.useState)([]);
	const [sessionDocs, setSessionDocs] = (0, import_react.useState)([]);
	const [loadingSecurity, setLoadingSecurity] = (0, import_react.useState)(false);
	const [exportingBackup, setExportingBackup] = (0, import_react.useState)(false);
	const loadConfigAndApps = (0, import_react.useCallback)(async () => {
		setConfigLoading(true);
		setLoadingApps(true);
		try {
			const [cfg, appsRes] = await Promise.all([fetchSingleFirestoreDoc("storeConfig/public").catch(() => null), fetchCollectionDocsPage("apps", 20, null).catch(() => ({ docs: [] }))]);
			if (cfg) {
				setMaintEnabled(Boolean(cfg.maintenanceEnabled));
				if (typeof cfg.storeName === "string") setStoreName(cfg.storeName);
				if (typeof cfg.tagline === "string") setTagline(cfg.tagline);
				if (typeof cfg.liveApiServerUrl === "string") setLiveApiUrl(cfg.liveApiServerUrl);
				if (typeof cfg.maintenanceTitle === "string") setMaintTitle(cfg.maintenanceTitle);
				if (typeof cfg.maintenanceMessage === "string") setMaintMsg(cfg.maintenanceMessage);
				if (typeof cfg.maintenanceEta === "string") setMaintEta(cfg.maintenanceEta);
				if (cfg.maintenanceTheme === "emerald" || cfg.maintenanceTheme === "midnight" || cfg.maintenanceTheme === "amber" || cfg.maintenanceTheme === "minimal") setMaintTheme(cfg.maintenanceTheme);
				if (typeof cfg.maintenanceProgress === "number") setMaintProgress(cfg.maintenanceProgress);
				if (typeof cfg.maintenanceShowProgress === "boolean") setMaintShowProgress(cfg.maintenanceShowProgress);
			}
			setQuickApps(appsRes.docs);
		} finally {
			setConfigLoading(false);
			setLoadingApps(false);
		}
	}, []);
	const loadUsersAndAdmins = (0, import_react.useCallback)(async () => {
		setLoadingUsers(true);
		try {
			const [usersList, adminsPage] = await Promise.all([fetchRecentCollectionDocs("users", "updatedAt", 40), fetchCollectionDocsPage("admins", 40, null).catch(() => ({ docs: [] }))]);
			setUserDocs(usersList);
			setAdminIds(new Set(adminsPage.docs.map((a) => a.id)));
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Unable to load users.", "error");
		} finally {
			setLoadingUsers(false);
		}
	}, [onNotify]);
	const loadTickets = (0, import_react.useCallback)(async () => {
		setLoadingTickets(true);
		try {
			const list = await fetchRecentCollectionDocs("supportTickets", "updatedAt", 40);
			setTicketDocs(list);
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Unable to load support tickets.", "error");
		} finally {
			setLoadingTickets(false);
		}
	}, [onNotify]);
	const loadSecurityAndSessions = (0, import_react.useCallback)(async () => {
		setLoadingSecurity(true);
		try {
			const [alerts, sessions] = await Promise.all([fetchRecentCollectionDocs("securityAlerts", "createdAt", 30), fetchRecentCollectionDocs("deviceSessions", "lastActiveAt", 30)]);
			setAlertDocs(alerts);
			setSessionDocs(sessions);
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Unable to load security alerts or sessions.", "error");
		} finally {
			setLoadingSecurity(false);
		}
	}, [onNotify]);
	(0, import_react.useEffect)(() => {
		if (subTab === "store") loadConfigAndApps();
		if (subTab === "users") loadUsersAndAdmins();
		if (subTab === "support") loadTickets();
		if (subTab === "security") loadSecurityAndSessions();
	}, [
		subTab,
		loadConfigAndApps,
		loadUsersAndAdmins,
		loadTickets,
		loadSecurityAndSessions
	]);
	const handleSaveConfig = async () => {
		setConfigSaving(true);
		try {
			await saveStoreConfig({
				...storeConfig,
				storeName: storeName.trim().slice(0, 60) || storeConfig.storeName,
				tagline: tagline.trim().slice(0, 140) || storeConfig.tagline,
				liveApiServerUrl: liveApiUrl.trim(),
				maintenanceEnabled: maintEnabled,
				maintenanceTitle: maintTitle.trim().slice(0, 100) || storeConfig.maintenanceTitle,
				maintenanceMessage: maintMsg.trim().slice(0, 500) || storeConfig.maintenanceMessage,
				maintenanceEta: maintEta.trim().slice(0, 80),
				maintenanceTheme: maintTheme,
				maintenanceProgress: Math.max(0, Math.min(100, Math.round(maintProgress || 0))),
				maintenanceShowProgress: maintShowProgress
			});
			triggerNativeHaptic();
			onNotify("Store Config saved directly to Firestore!", "success");
			onRefreshCounts();
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Failed saving Store Config.", "error");
		} finally {
			setConfigSaving(false);
		}
	};
	const handleSendBroadcast = async () => {
		if (!bTitle.trim() || !bBody.trim()) {
			onNotify("Enter notification title and message.", "error");
			return;
		}
		setBSaving(true);
		try {
			const id = `mgr_${Date.now().toString(36)}`;
			const template = buildDocTemplate("notifications", id, user.uid);
			template.title = {
				type: "string",
				value: bTitle.trim().slice(0, 100)
			};
			template.body = {
				type: "string",
				value: bBody.trim().slice(0, 500)
			};
			template.kind = {
				type: "string",
				value: bKind
			};
			if (bUrl.trim().startsWith("https://")) template.actionUrl = {
				type: "string",
				value: bUrl.trim().slice(0, 600)
			};
			await saveFirestoreDocFromFields("notifications", id, template, { isNew: true });
			setBTitle("");
			setBBody("");
			setBUrl("");
			triggerNativeHaptic();
			onNotify("Push notification published to Firestore!", "success");
			onRefreshCounts();
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Failed creating notification.", "error");
		} finally {
			setBSaving(false);
		}
	};
	const handlePushStoreRelease = async () => {
		const cleanUrl = relUrl.trim();
		if (!/^https:\/\/.+/.test(cleanUrl)) {
			onNotify("Enter a valid https:// APK download URL.", "error");
			return;
		}
		setRelSaving(true);
		try {
			const id = `rel_v${relVer.trim().replace(/[^a-zA-Z0-9._-]/g, "_") || Date.now().toString(36)}_b${relCode}`;
			const template = buildDocTemplate("storeReleases", id, user.uid);
			template.version = {
				type: "string",
				value: relVer.trim().slice(0, 40) || "1.0.0"
			};
			template.versionCode = {
				type: "number",
				value: Math.max(1, Math.floor(relCode || 1))
			};
			template.title = {
				type: "string",
				value: relTitle.trim().slice(0, 120) || "JK Store Update"
			};
			template.changelog = {
				type: "string",
				value: relNotes.trim().slice(0, 3e3) || "Improvements and fixes."
			};
			template.downloadUrl = {
				type: "string",
				value: cleanUrl.slice(0, 600)
			};
			template.fileSize = {
				type: "string",
				value: relSize.trim().slice(0, 30) || "18 MB"
			};
			template.mandatory = {
				type: "boolean",
				value: relMandatory
			};
			template.published = {
				type: "boolean",
				value: true
			};
			await saveFirestoreDocFromFields("storeReleases", id, template, { isNew: true });
			triggerNativeHaptic();
			onNotify(`Published Store Release ${relVer} (b${relCode})!`, "success");
			onRefreshCounts();
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Failed pushing Store Release.", "error");
		} finally {
			setRelSaving(false);
		}
	};
	const handleQuickAppToggle = async (entry, field) => {
		setBusyId(`${entry.id}_${field}`);
		try {
			const nextVal = !Boolean(entry.data[field]);
			await patchFirestoreField(entry.path, field, nextVal, true);
			triggerNativeHaptic();
			setQuickApps((prev) => prev.map((a) => a.id === entry.id ? {
				...a,
				data: {
					...a.data,
					[field]: nextVal
				}
			} : a));
			onNotify(`${entry.summaryTitle}: ${field} -> ${String(nextVal)}`, "success");
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Update failed.", "error");
		} finally {
			setBusyId(null);
		}
	};
	const handleToggleUserDisabled = async (entry) => {
		const nextDisabled = !Boolean(entry.data.disabled);
		setBusyId(`dis_${entry.id}`);
		try {
			await patchFirestoreField(entry.path, "disabled", nextDisabled, true);
			triggerNativeHaptic();
			setUserDocs((prev) => prev.map((u) => u.id === entry.id ? {
				...u,
				data: {
					...u.data,
					disabled: nextDisabled
				}
			} : u));
			onNotify(`${String(entry.data.email || entry.id)}: ${nextDisabled ? "Disabled" : "Enabled"}`, "success");
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Failed updating user status.", "error");
		} finally {
			setBusyId(null);
		}
	};
	const handleToggleUserAdmin = async (uid, makeAdmin) => {
		setBusyId(`adm_${uid}`);
		try {
			await toggleAdminGrantRecord(uid, user.uid, makeAdmin);
			triggerNativeHaptic();
			setAdminIds((prev) => {
				const next = new Set(prev);
				if (makeAdmin) next.add(uid);
				else next.delete(uid);
				return next;
			});
			onNotify(makeAdmin ? `Granted Admin to ${uid}` : `Revoked Admin for ${uid}`, "success");
			onRefreshCounts();
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Failed updating Admin role.", "error");
		} finally {
			setBusyId(null);
		}
	};
	const handleForceLogoutUser = async (uid) => {
		setBusyId(`rev_${uid}`);
		try {
			const revoked = await revokeAllUserDeviceSessions(uid);
			triggerNativeHaptic();
			onNotify(revoked > 0 ? `Revoked ${revoked} active device session(s).` : "User has no active sessions.", "success");
			onRefreshCounts();
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Failed revoking sessions.", "error");
		} finally {
			setBusyId(null);
		}
	};
	const handleTicketPatch = async (ticket, field, value) => {
		setBusyId(`tkt_${ticket.id}_${field}`);
		try {
			await patchFirestoreField(ticket.path, field, value, true);
			triggerNativeHaptic();
			setTicketDocs((prev) => prev.map((t) => t.id === ticket.id ? {
				...t,
				data: {
					...t.data,
					[field]: value
				}
			} : t));
			onNotify(`Ticket ${ticket.id}: ${field} -> ${value}`, "success");
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Ticket update failed.", "error");
		} finally {
			setBusyId(null);
		}
	};
	const handleSendAdminReply = async (ticket) => {
		const text = (replyDrafts[ticket.id] || "").trim();
		if (!text) return;
		setBusyId(`reply_${ticket.id}`);
		try {
			await sendTicketAdminReply(ticket.id, user.uid, user.displayName || "JK Store Admin", text);
			setReplyDrafts((prev) => ({
				...prev,
				[ticket.id]: ""
			}));
			triggerNativeHaptic();
			onNotify("Reply sent to ticket chat!", "success");
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Failed sending reply.", "error");
		} finally {
			setBusyId(null);
		}
	};
	const handleResolveAlert = async (alert) => {
		setBusyId(`al_${alert.id}`);
		try {
			await patchFirestoreFields(alert.path, {
				resolved: true,
				actionTaken: "Resolved in JK Manager"
			}, false);
			setAlertDocs((prev) => prev.map((a) => a.id === alert.id ? {
				...a,
				data: {
					...a.data,
					resolved: true,
					actionTaken: "Resolved in JK Manager"
				}
			} : a));
			triggerNativeHaptic();
			onNotify("Security alert marked resolved.", "success");
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Failed resolving alert.", "error");
		} finally {
			setBusyId(null);
		}
	};
	const handleRevokeSession = async (session) => {
		setBusyId(`sess_${session.id}`);
		try {
			await patchFirestoreFields(session.path, {
				active: false,
				revokedReason: "Revoked in JK Manager",
				logoutAt: serverTimestamp(),
				lastActiveAt: serverTimestamp()
			}, false);
			setSessionDocs((prev) => prev.map((s) => s.id === session.id ? {
				...s,
				data: {
					...s.data,
					active: false,
					revokedReason: "Revoked in JK Manager"
				}
			} : s));
			triggerNativeHaptic();
			onNotify("Device session terminated.", "success");
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Failed terminating session.", "error");
		} finally {
			setBusyId(null);
		}
	};
	const handleFullBackup = async () => {
		setExportingBackup(true);
		try {
			const snapshot = await exportAllCollectionsSnapshot();
			const text = JSON.stringify(snapshot, null, 2);
			if (isNativeAndroidApk()) await shareNativeText("JK Store Firestore Backup", text);
			else {
				const blob = new Blob([text], { type: "application/json" });
				const url = URL.createObjectURL(blob);
				const a = document.createElement("a");
				a.href = url;
				a.download = `jk-firestore-backup-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`;
				a.click();
				URL.revokeObjectURL(url);
			}
			onNotify("Full 10-collection Firestore backup exported!", "success");
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Backup export failed.", "error");
		} finally {
			setExportingBackup(false);
		}
	};
	const filteredUsers = (0, import_react.useMemo)(() => {
		const q = userQuery.trim().toLowerCase();
		if (!q) return userDocs;
		return userDocs.filter((u) => {
			const email = String(u.data.email || "").toLowerCase();
			const name = String(u.data.displayName || "").toLowerCase();
			return u.id.toLowerCase().includes(q) || email.includes(q) || name.includes(q);
		});
	}, [userDocs, userQuery]);
	const filteredTickets = (0, import_react.useMemo)(() => {
		if (ticketFilter === "open") return ticketDocs.filter((t) => t.data.status === "open" || t.data.status === "in_review");
		if (ticketFilter === "chat_requested") return ticketDocs.filter((t) => t.data.chatStatus === "requested");
		return ticketDocs;
	}, [ticketDocs, ticketFilter]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-xl",
					children: [
						{
							id: "store",
							label: "Store & Push"
						},
						{
							id: "users",
							label: "Users & Admins"
						},
						{
							id: "support",
							label: "Support & Chat"
						},
						{
							id: "security",
							label: "Security & Backup"
						}
					].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							triggerNativeHaptic();
							setSubTab(t.id);
						},
						className: `px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${subTab === t.id ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"}`,
						children: t.label
					}, t.id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						if (subTab === "store") loadConfigAndApps();
						if (subTab === "users") loadUsersAndAdmins();
						if (subTab === "support") loadTickets();
						if (subTab === "security") loadSecurityAndSessions();
					},
					className: "h-10 px-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sync" })]
				})]
			}),
			subTab === "store" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-2 gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3.5",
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
							onClick: () => onOpenCollection("storeConfig"),
							className: "text-xs font-semibold text-emerald-700 hover:underline",
							children: "Inspect Raw Doc"
						})]
					}), configLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-44 animate-pulse bg-slate-100 dark:bg-slate-800 rounded-xl" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold",
									children: "Maintenance Mode"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500",
									children: maintEnabled ? "Public storefront paused" : "Store live for all users"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setMaintEnabled((v) => !v),
									className: `min-h-[40px] px-4 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${maintEnabled ? "bg-amber-600 text-white" : "bg-emerald-700 text-white"}`,
									children: maintEnabled ? "ON (Paused)" : "OFF (Live)"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1",
									children: "Store Name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: storeName,
									onChange: (e) => setStoreName(e.target.value),
									className: "w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1",
									children: "Maintenance Theme"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: maintTheme,
									onChange: (e) => setMaintTheme(e.target.value),
									className: "w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "emerald",
											children: "emerald"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "midnight",
											children: "midnight"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "amber",
											children: "amber"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "minimal",
											children: "minimal"
										})
									]
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1",
								children: "Tagline"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: tagline,
								onChange: (e) => setTagline(e.target.value),
								className: "w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1",
								children: "Live API Server URL (for APKs)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "url",
								value: liveApiUrl,
								onChange: (e) => setLiveApiUrl(e.target.value),
								placeholder: "https://your-server-url.run.app",
								className: "w-full h-10 px-3 text-xs font-mono bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1",
									children: "Maintenance ETA"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: maintEta,
									onChange: (e) => setMaintEta(e.target.value),
									className: "w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1",
									children: [
										"Progress (",
										maintProgress,
										"%)"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 h-10",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 0,
										max: 100,
										value: maintProgress,
										onChange: (e) => setMaintProgress(Number(e.target.value)),
										className: "flex-1 accent-emerald-700"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setMaintShowProgress((v) => !v),
										className: "px-2.5 h-8 rounded-lg border border-slate-200 dark:border-slate-800 text-[11px] font-semibold",
										children: maintShowProgress ? "Shown" : "Hidden"
									})]
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1",
									children: "Maintenance Title & Message"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: maintTitle,
									onChange: (e) => setMaintTitle(e.target.value),
									className: "w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl mb-2"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 2,
									value: maintMsg,
									onChange: (e) => setMaintMsg(e.target.value),
									className: "w-full p-2.5 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: configSaving,
								onClick: () => void handleSaveConfig(),
								className: "w-full h-11 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-semibold flex items-center justify-center gap-2",
								children: [configSaving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save Store Config" })]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-base font-bold",
										children: "Quick Push Notification"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-mono text-slate-500",
										children: ["notifications/", "{id}"]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-4 h-4 text-emerald-700" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: bTitle,
										onChange: (e) => setBTitle(e.target.value),
										placeholder: "Title...",
										className: "sm:col-span-2 h-10 px-3 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: bKind,
										onChange: (e) => setBKind(e.target.value),
										className: "h-10 px-3 text-xs font-semibold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "announcement",
												children: "announcement"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "app_update",
												children: "app_update"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "store_update",
												children: "store_update"
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 2,
									value: bBody,
									onChange: (e) => setBBody(e.target.value),
									placeholder: "Write message to push live to users...",
									className: "w-full p-2.5 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "url",
									value: bUrl,
									onChange: (e) => setBUrl(e.target.value),
									placeholder: "Optional https:// action URL",
									className: "w-full h-10 px-3 text-xs font-mono bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: bSaving,
									onClick: () => void handleSendBroadcast(),
									className: "w-full h-10 rounded-xl bg-slate-900 dark:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-2",
									children: [bSaving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Publish Notification" })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-base font-bold",
										children: "Push Store APK Release"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-mono text-slate-500",
										children: ["storeReleases/", "{id}"]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rocket, { className: "w-4 h-4 text-emerald-700" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-3 gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: relVer,
											onChange: (e) => setRelVer(e.target.value),
											placeholder: "1.0.1",
											className: "h-10 px-3 text-xs font-mono bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											min: 1,
											value: relCode,
											onChange: (e) => setRelCode(Math.max(1, Number(e.target.value) || 1)),
											placeholder: "101",
											className: "h-10 px-3 text-xs font-mono tabular-nums bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: relSize,
											onChange: (e) => setRelSize(e.target.value),
											placeholder: "18 MB",
											className: "h-10 px-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: relTitle,
									onChange: (e) => setRelTitle(e.target.value),
									placeholder: "Release title...",
									className: "w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "url",
									value: relUrl,
									onChange: (e) => setRelUrl(e.target.value),
									placeholder: "https://github.com/.../JK-Store.apk",
									className: "w-full h-10 px-3 text-xs font-mono bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setRelMandatory((v) => !v),
										className: `h-9 px-3 rounded-lg border text-xs font-semibold ${relMandatory ? "bg-amber-50 dark:bg-amber-950/40 border-amber-300 text-amber-800 dark:text-amber-300" : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"}`,
										children: ["Mandatory: ", relMandatory ? "YES" : "NO"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: relSaving,
										onClick: () => void handlePushStoreRelease(),
										className: "h-10 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold inline-flex items-center gap-1.5",
										children: [relSaving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rocket, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Publish Release" })]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "w-4 h-4 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-sm font-bold",
										children: "Quick App Toggles"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onOpenCollection("apps"),
									className: "text-xs font-semibold text-emerald-700 hover:underline",
									children: "Open /apps"
								})]
							}), loadingApps ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 animate-pulse bg-slate-100 dark:bg-slate-800 rounded-xl" }) : quickApps.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500",
								children: "No apps found in /apps."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-slate-100 dark:divide-slate-800 max-h-60 overflow-y-auto",
								children: quickApps.map((appDoc) => {
									const pub = Boolean(appDoc.data.published);
									const feat = Boolean(appDoc.data.featured);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-2.5 flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold truncate",
												children: appDoc.summaryTitle
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] font-mono text-slate-500 truncate",
												children: [
													"v",
													String(appDoc.data.version || "1.0"),
													" · ",
													appDoc.id
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: busyId === `${appDoc.id}_published`,
												onClick: () => void handleQuickAppToggle(appDoc, "published"),
												className: `h-8 px-2.5 rounded-lg border text-[11px] font-semibold ${pub ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300" : "border-slate-200 dark:border-slate-800 text-slate-500"}`,
												children: pub ? "Pub" : "Draft"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: busyId === `${appDoc.id}_featured`,
												onClick: () => void handleQuickAppToggle(appDoc, "featured"),
												className: `h-8 px-2.5 rounded-lg border text-[11px] font-semibold ${feat ? "bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300" : "border-slate-200 dark:border-slate-800 text-slate-500"}`,
												children: feat ? "Feat" : "Std"
											})]
										})]
									}, appDoc.id);
								})
							})]
						})
					]
				})]
			}),
			subTab === "users" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-3 gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-2 relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: userQuery,
							onChange: (e) => setUserQuery(e.target.value),
							placeholder: "Search user by email, display name, or UID...",
							className: "w-full h-11 pl-10 pr-4 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => {
							e.preventDefault();
							if (!grantUidInput.trim()) return;
							handleToggleUserAdmin(grantUidInput.trim(), true).then(() => setGrantUidInput(""));
						},
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: grantUidInput,
							onChange: (e) => setGrantUidInput(e.target.value),
							placeholder: "Grant admin to UID...",
							className: "flex-1 h-11 px-3 text-xs font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "h-11 px-4 rounded-xl bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap",
							children: "Grant Admin"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden",
					children: loadingUsers ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-6 text-center text-xs text-slate-500",
						children: "Loading users..."
					}) : filteredUsers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-8 text-center text-xs text-slate-500",
						children: "No users matched."
					}) : filteredUsers.map((u) => {
						const isDisabled = Boolean(u.data.disabled);
						const hasAdminDoc = adminIds.has(u.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 space-y-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm font-bold truncate",
									children: [String(u.data.displayName || "Member"), hasAdminDoc ? " · Admin Role" : ""]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-mono text-slate-500 truncate",
									children: [
										String(u.data.email || "—"),
										" · ",
										u.id
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2 shrink-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: busyId === `dis_${u.id}`,
										onClick: () => void handleToggleUserDisabled(u),
										className: `h-9 px-3 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 ${isDisabled ? "bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300" : "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300"}`,
										children: [isDisabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isDisabled ? "Disabled" : "Active" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: busyId === `adm_${u.id}`,
										onClick: () => void handleToggleUserAdmin(u.id, !hasAdminDoc),
										className: "h-9 px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold",
										children: hasAdminDoc ? "Revoke Admin" : "Make Admin"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: busyId === `rev_${u.id}`,
										onClick: () => void handleForceLogoutUser(u.id),
										className: "h-9 px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:border-rose-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Revoke Sessions" })]
									})
								]
							})]
						}, u.id);
					})
				})]
			}),
			subTab === "support" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "inline-flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-xl",
						children: [
							"all",
							"open",
							"chat_requested"
						].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setTicketFilter(f),
							className: `px-3 py-1.5 rounded-lg text-xs font-semibold ${ticketFilter === f ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400"}`,
							children: f === "all" ? "All Tickets" : f === "open" ? "Open / Review" : "Chat Requests"
						}, f))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onOpenCollection("supportTickets"),
						className: "text-xs font-semibold text-emerald-700 hover:underline",
						children: "Browse Raw Tickets"
					})]
				}), loadingTickets ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-8 text-center text-xs text-slate-500",
					children: "Loading support tickets..."
				}) : filteredTickets.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center text-xs text-slate-500",
					children: "No support tickets match this filter."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					children: filteredTickets.map((t) => {
						const status = String(t.data.status || "open");
						const chatStatus = String(t.data.chatStatus || "none");
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-bold truncate",
											children: String(t.data.subject || t.id)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-slate-500",
											children: [
												String(t.data.userEmail || t.data.userId || "—"),
												" ·",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono",
													children: String(t.data.trackingCode || t.id)
												}),
												" ·",
												" ",
												"Status: ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold",
													children: status
												}),
												" · Chat:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold",
													children: chatStatus
												})
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onOpenCollection(`supportTickets/${t.id}/messages`),
										className: "h-8 px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-semibold inline-flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open Messages" })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 p-3 rounded-xl",
									children: String(t.data.description || "")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [chatStatus !== "approved" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: busyId === `tkt_${t.id}_chatStatus`,
										onClick: () => void handleTicketPatch(t, "chatStatus", "approved"),
										className: "h-9 px-3 rounded-xl bg-emerald-700 text-white text-xs font-semibold",
										children: "Approve Live Chat"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: busyId === `tkt_${t.id}_chatStatus`,
										onClick: () => void handleTicketPatch(t, "chatStatus", "closed"),
										className: "h-9 px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold",
										children: "Close Chat"
									}), status !== "resolved" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: busyId === `tkt_${t.id}_status`,
										onClick: () => void handleTicketPatch(t, "status", "resolved"),
										className: "h-9 px-3 rounded-xl border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-semibold",
										children: "Mark Resolved"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: busyId === `tkt_${t.id}_status`,
										onClick: () => void handleTicketPatch(t, "status", "open"),
										className: "h-9 px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold",
										children: "Reopen Ticket"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: (e) => {
										e.preventDefault();
										handleSendAdminReply(t);
									},
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: replyDrafts[t.id] || "",
										onChange: (e) => setReplyDrafts((prev) => ({
											...prev,
											[t.id]: e.target.value
										})),
										placeholder: "Send instant admin reply into ticket chat...",
										className: "flex-1 h-10 px-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "submit",
										disabled: busyId === `reply_${t.id}`,
										className: "h-10 px-4 rounded-xl bg-slate-900 dark:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reply" })]
									})]
								})
							]
						}, t.id);
					})
				})]
			}),
			subTab === "security" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-bold",
								children: "Database Backup & Firebase Console"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500",
								children: "Export all 10 root collections in 1 JSON snapshot or open Firebase Console directly"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: exportingBackup,
								onClick: () => void handleFullBackup(),
								className: "h-10 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap",
								children: [exportingBackup ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Export Full Backup JSON" })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5",
							children: CONSOLE_LINKS.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: link.url,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500 text-xs font-semibold flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: link.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3.5 h-3.5 text-slate-400 shrink-0" })]
							}, link.url))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 lg:grid-cols-2 gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-4 h-4 text-rose-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-bold",
										children: "Security Alerts"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onOpenCollection("securityAlerts"),
									className: "text-xs font-semibold text-emerald-700 hover:underline",
									children: "Open All"
								})]
							}), loadingSecurity ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 animate-pulse bg-slate-100 dark:bg-slate-800 rounded-xl" }) : alertDocs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500",
								children: "No security alerts recorded."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-slate-100 dark:divide-slate-800 max-h-72 overflow-y-auto",
								children: alertDocs.map((al) => {
									const resolved = Boolean(al.data.resolved);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-2.5 flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-semibold truncate",
												children: [
													String(al.data.category || "Alert"),
													" ·",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono",
														children: String(al.data.severity || "medium")
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-slate-500 truncate",
												children: String(al.data.reason || al.data.userEmail || al.id)
											})]
										}), resolved ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-semibold text-emerald-600 inline-flex items-center gap-1 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Resolved" })]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: busyId === `al_${al.id}`,
											onClick: () => void handleResolveAlert(al),
											className: "h-8 px-3 rounded-lg bg-emerald-700 text-white text-[11px] font-semibold shrink-0",
											children: "Resolve"
										})]
									}, al.id);
								})
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "w-4 h-4 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-bold",
										children: "Device Sessions"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onOpenCollection("deviceSessions"),
									className: "text-xs font-semibold text-emerald-700 hover:underline",
									children: "Open All"
								})]
							}), loadingSecurity ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 animate-pulse bg-slate-100 dark:bg-slate-800 rounded-xl" }) : sessionDocs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500",
								children: "No device sessions found."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-slate-100 dark:divide-slate-800 max-h-72 overflow-y-auto",
								children: sessionDocs.map((sess) => {
									const active = Boolean(sess.data.active);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-2.5 flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold truncate",
												children: String(sess.data.deviceName || sess.data.platform || "Device")
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-slate-500 truncate",
												children: [
													String(sess.data.userEmail || sess.data.userId || "—"),
													" ·",
													" ",
													sess.updatedIso ? formatFirestoreTime(sess.updatedIso) : "—"
												]
											})]
										}), active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: busyId === `sess_${sess.id}`,
											onClick: () => void handleRevokeSession(sess),
											className: "h-8 px-3 rounded-lg border border-rose-200 dark:border-rose-800 text-rose-600 text-[11px] font-semibold shrink-0 hover:bg-rose-50 dark:hover:bg-rose-950/30",
											children: "Revoke"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] text-slate-400 shrink-0 inline-flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ended" })]
										})]
									}, sess.id);
								})
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-xs text-slate-500",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-3.5 h-3.5 text-amber-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tip: If any collection shows Permission Denied, open the Rules tab to copy & publish updated rules." })]
					})
				]
			})
		]
	});
}
// src/components/FirestoreManagerApp.tsx
var MANAGER_APK_LAST_BUILD_KEY = "jk_manager_apk_last_build_v1";
function formatBytesShort(bytes) {
	if (!bytes || bytes <= 0) return "—";
	return `${(bytes / 1048576).toFixed(2)} MB`;
}
function bumpManagerPatchVersion(raw) {
	const parts = raw.trim().split(".");
	if (parts.length === 3 && /^\d+$/.test(parts[2])) return `${parts[0]}.${parts[1]}.${Number(parts[2]) + 1}`;
	if (parts.length === 2 && /^\d+$/.test(parts[1])) return `${parts[0]}.${Number(parts[1]) + 1}.0`;
	return "1.0.1";
}
function FirestoreManagerApp({ user, isAdmin, storeConfig, isStandaloneApk = false, initialTab, activeApkDownload = null, onCancelApkDownload, onRegisterBackHandler, onNotify, onSignOut, onOpenStorefront }) {
	const { theme, toggleTheme } = usePreferences();
	const [activeTab, setActiveTab] = (0, import_react.useState)(initialTab || "collections");
	const [loginEmail, setLoginEmail] = (0, import_react.useState)("jayinoxticwala@gmail.com");
	const [loginPassword, setLoginPassword] = (0, import_react.useState)("");
	const [authBusy, setAuthBusy] = (0, import_react.useState)(false);
	const [authError, setAuthError] = (0, import_react.useState)("");
	const [totpSession, setTotpSession] = (0, import_react.useState)(null);
	const [totpChallenge, setTotpChallenge] = (0, import_react.useState)(null);
	const [totpInput, setTotpInput] = (0, import_react.useState)("");
	const [totpRequesting, setTotpRequesting] = (0, import_react.useState)(false);
	const [totpVerifying, setTotpVerifying] = (0, import_react.useState)(false);
	const [totpError, setTotpError] = (0, import_react.useState)("");
	const [totpLockedUntil, setTotpLockedUntil] = (0, import_react.useState)(null);
	const [totpCooldownUntil, setTotpCooldownUntil] = (0, import_react.useState)(null);
	const [totpNowMs, setTotpNowMs] = (0, import_react.useState)(() => Date.now());
	const autoRequestedUidRef = (0, import_react.useRef)(null);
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
	const [docSortMode, setDocSortMode] = (0, import_react.useState)("default");
	const [togglingDocId, setTogglingDocId] = (0, import_react.useState)(null);
	const [exportingAllBackup, setExportingAllBackup] = (0, import_react.useState)(false);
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
	const expectedManagerCommitRef = (0, import_react.useRef)((() => {
		try {
			return JSON.parse(localStorage.getItem(MANAGER_APK_LAST_BUILD_KEY) || "{}").expectedCommitSha || "";
		} catch {
			return "";
		}
	})());
	const isTotpUnlocked = Boolean(user && isAdmin && totpSession && totpNowMs < totpSession.expiresAt);
	(0, import_react.useEffect)(() => {
		if (!user || !isAdmin) return;
		if (!totpChallenge && !totpLockedUntil && !totpCooldownUntil && !totpSession) return;
		const t = window.setInterval(() => {
			const now = Date.now();
			setTotpNowMs(now);
			if (totpSession && now >= totpSession.expiresAt) setTotpSession(null);
		}, 500);
		return () => window.clearInterval(t);
	}, [
		user,
		isAdmin,
		totpChallenge,
		totpLockedUntil,
		totpCooldownUntil,
		totpSession
	]);
	(0, import_react.useEffect)(() => {
		if (!user || !isAdmin) {
			setTotpSession(null);
			setTotpChallenge(null);
			setTotpInput("");
			setTotpError("");
			setTotpLockedUntil(null);
			setTotpCooldownUntil(null);
			autoRequestedUidRef.current = null;
		}
	}, [user, isAdmin]);
	const requestTotpChallenge = (0, import_react.useCallback)(async () => {
		if (!user || !isAdmin || totpRequesting) return;
		setTotpRequesting(true);
		setTotpError("");
		try {
			const idToken = await user.getIdToken();
			const resp = await fetch(resolveApiUrl("/api/manager/totp/request"), {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${idToken}`,
					"X-JK-Manager-Client": "1"
				},
				body: JSON.stringify({ deviceHint: isNativeAndroidApk() ? "JK Manager APK (Android)" : typeof navigator !== "undefined" ? navigator.platform || "Web Console" : "Web Console" })
			});
			const payload = await resp.json().catch(() => ({}));
			if (!resp.ok) {
				if (typeof payload.lockedUntil === "number") setTotpLockedUntil(payload.lockedUntil);
				if (typeof payload.retryAfterSeconds === "number" && resp.status === 429 && !payload.lockedUntil) setTotpCooldownUntil(Date.now() + payload.retryAfterSeconds * 1e3);
				setTotpError(typeof payload.error === "string" && payload.error ? payload.error : "Unable to send TOTP verification notification.");
				return;
			}
			const serverNow = typeof payload.serverNow === "number" ? payload.serverNow : Date.now();
			const expiresAt = typeof payload.expiresAt === "number" ? payload.expiresAt : Date.now() + 3e4;
			setTotpChallenge({
				challengeId: String(payload.challengeId || ""),
				expiresAt,
				serverOffsetMs: Date.now() - serverNow,
				attemptsLeft: typeof payload.attemptsLeft === "number" ? payload.attemptsLeft : 3
			});
			setTotpInput("");
			setTotpCooldownUntil(Date.now() + 1e4);
			setTotpLockedUntil(null);
			setTotpNowMs(Date.now());
			onNotify("6-digit TOTP sent to JK Store Admin notification (valid 30s).", "success");
		} catch (err) {
			setTotpError(err instanceof Error ? err.message : "Network error sending Admin TOTP alert.");
		} finally {
			setTotpRequesting(false);
		}
	}, [
		user,
		isAdmin,
		totpRequesting,
		onNotify
	]);
	(0, import_react.useEffect)(() => {
		if (!user || !isAdmin || isTotpUnlocked) return;
		if (autoRequestedUidRef.current === user.uid) return;
		autoRequestedUidRef.current = user.uid;
		requestTotpChallenge();
	}, [
		user,
		isAdmin,
		isTotpUnlocked,
		requestTotpChallenge
	]);
	const handleVerifyTotp = async (e) => {
		if (e) e.preventDefault();
		if (!user || !isAdmin || totpVerifying) return;
		const cleanCode = totpInput.replace(/\D/g, "").slice(0, 6);
		if (cleanCode.length !== 6) {
			setTotpError("Enter the 6-digit TOTP code from the JK Store Admin notification.");
			return;
		}
		if (!totpChallenge?.challengeId) {
			setTotpError("Request a fresh 30-second TOTP code first.");
			return;
		}
		setTotpVerifying(true);
		setTotpError("");
		try {
			const idToken = await user.getIdToken();
			const resp = await fetch(resolveApiUrl("/api/manager/totp/verify"), {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${idToken}`,
					"X-JK-Manager-Client": "1"
				},
				body: JSON.stringify({
					challengeId: totpChallenge.challengeId,
					code: cleanCode
				})
			});
			const payload = await resp.json().catch(() => ({}));
			if (!resp.ok || !payload.verified || typeof payload.managerToken !== "string") {
				if (typeof payload.lockedUntil === "number") setTotpLockedUntil(payload.lockedUntil);
				if (typeof payload.attemptsLeft === "number") {
					const left = payload.attemptsLeft;
					setTotpChallenge((prev) => prev ? {
						...prev,
						attemptsLeft: left
					} : null);
				}
				if (resp.status === 410 || payload.expired) setTotpChallenge(null);
				setTotpError(typeof payload.error === "string" && payload.error ? payload.error : "Invalid or expired 6-digit TOTP code.");
				return;
			}
			const sessionExpiresAt = typeof payload.sessionExpiresAt === "number" ? payload.sessionExpiresAt : Date.now() + 36e5;
			setTotpSession({
				token: payload.managerToken,
				expiresAt: sessionExpiresAt
			});
			setTotpChallenge(null);
			setTotpInput("");
			setTotpError("");
			setTotpLockedUntil(null);
			triggerNativeHaptic();
			onNotify("JK Manager verified cleanly. TOTP session active.", "success");
		} catch (err) {
			setTotpError(err instanceof Error ? err.message : "Unable to verify TOTP code.");
		} finally {
			setTotpVerifying(false);
		}
	};
	const lockManagerSession = (0, import_react.useCallback)(async (andSignOut = false) => {
		const currentToken = totpSession?.token || "";
		setTotpSession(null);
		setTotpChallenge(null);
		setTotpInput("");
		setTotpError("");
		autoRequestedUidRef.current = null;
		if (user && currentToken) try {
			const idToken = await user.getIdToken();
			await fetch(resolveApiUrl("/api/manager/totp/revoke"), {
				method: "POST",
				headers: {
					Authorization: `Bearer ${idToken}`,
					"X-JK-Manager-Client": "1",
					"X-JK-Manager-Totp": currentToken
				}
			});
		} catch {}
		if (andSignOut) onSignOut();
		else onNotify("JK Manager session locked. Enter a new 30s TOTP to resume.", "success");
	}, [
		totpSession,
		user,
		onSignOut,
		onNotify
	]);
	(0, import_react.useEffect)(() => {
		if (initialTab) setActiveTab(initialTab);
	}, [initialTab]);
	const descriptor = (0, import_react.useMemo)(() => getDescriptorForPath(selectedCollection), [selectedCollection]);
	const loadAllCollectionCounts = (0, import_react.useCallback)(async () => {
		if (!user || !isAdmin || !isTotpUnlocked) return;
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
	}, [
		user,
		isAdmin,
		isTotpUnlocked
	]);
	const loadCollectionDocs = (0, import_react.useCallback)(async (colPath, append = false, cursor) => {
		if (!user || !isAdmin || !isTotpUnlocked) return;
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
	}, [
		user,
		isAdmin,
		isTotpUnlocked
	]);
	(0, import_react.useEffect)(() => {
		if (!user || !isAdmin || !isTotpUnlocked) return;
		loadAllCollectionCounts();
	}, [
		user,
		isAdmin,
		isTotpUnlocked,
		loadAllCollectionCounts
	]);
	(0, import_react.useEffect)(() => {
		if (!user || !isAdmin || !isTotpUnlocked || activeTab !== "docs") return;
		loadCollectionDocs(selectedCollection, false, null);
	}, [
		user,
		isAdmin,
		isTotpUnlocked,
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
	const closeEditor = (0, import_react.useCallback)(() => {
		setEditingDoc(null);
		setCreatingNewDoc(false);
		setConfirmDeleteOpen(false);
		setCloneModalOpen(false);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!onRegisterBackHandler) return;
		onRegisterBackHandler(() => {
			if (editingDoc || creatingNewDoc) {
				closeEditor();
				return true;
			}
			if (activeTab !== "collections") {
				setActiveTab("collections");
				return true;
			}
			if (onOpenStorefront) {
				onOpenStorefront();
				return true;
			}
			return false;
		});
	}, [
		onRegisterBackHandler,
		editingDoc,
		creatingNewDoc,
		closeEditor,
		activeTab,
		onOpenStorefront
	]);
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
	const handleExportAllCollectionsBackup = async () => {
		setExportingAllBackup(true);
		try {
			const snapshot = await exportAllCollectionsSnapshot();
			const text = JSON.stringify(snapshot, null, 2);
			if (isNativeAndroidApk()) await shareNativeText("JK Store Firestore Backup", text);
			else {
				const blob = new Blob([text], { type: "application/json" });
				const url = URL.createObjectURL(blob);
				const a = document.createElement("a");
				a.href = url;
				a.download = `jk-firestore-backup-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`;
				a.click();
				URL.revokeObjectURL(url);
			}
			onNotify("Exported full 10-collection Firestore backup!", "success");
		} catch (err) {
			onNotify(err instanceof Error ? err.message : "Full backup export failed.", "error");
		} finally {
			setExportingAllBackup(false);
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
				needsWorkflowScope: false,
				message: data.status === "queued" || data.status === "in_progress" ? prev?.message : void 0
			}));
			if (data.status === "completed" && (data.conclusion !== "success" || Boolean(data.apkDownloadUrl)) || data.apkDownloadUrl) {
				expectedManagerCommitRef.current = "";
				try {
					const saved = JSON.parse(localStorage.getItem(MANAGER_APK_LAST_BUILD_KEY) || "{}");
					if (saved.expectedCommitSha) {
						delete saved.expectedCommitSha;
						localStorage.setItem(MANAGER_APK_LAST_BUILD_KEY, JSON.stringify(saved));
					}
				} catch {}
				setPollingManagerApk(false);
				if (!silent && data.apkDownloadUrl) onNotify(`${data.apkName || "JK Manager APK"} is ready to install!`, "success");
			} else if (data.status === "queued" || data.status === "in_progress") setPollingManagerApk(true);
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
		if (activeTab !== "apk" || !user || !isAdmin || !isTotpUnlocked) return;
		fetchManagerApkStatus(true);
	}, [
		activeTab,
		user,
		isAdmin,
		isTotpUnlocked,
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
		if (!user || !isAdmin || !isTotpUnlocked || !totpSession || buildingManagerApk) return;
		const ver = managerVersion.trim() || "1.0.0";
		if (!/^[0-9]+(?:\.[0-9]+){1,2}$/.test(ver)) {
			onNotify("Use version format like 1.0.0 or 1.2.0.", "error");
			return;
		}
		setBuildingManagerApk(true);
		try {
			const token = await user.getIdToken();
			const savedServer = storeConfig.liveApiServerUrl?.trim() || getAdminServerUrl();
			const windowOrigin = typeof window !== "undefined" && /^https:\/\//i.test(window.location.origin) && window.location.hostname !== "appassets.androidplatform.net" ? window.location.origin : "";
			const configuredApiBase = (savedServer && !isPrivateAiStudioDevUrl(savedServer) ? savedServer : "") || (windowOrigin && !isPrivateAiStudioDevUrl(windowOrigin) ? windowOrigin : "") || savedServer || windowOrigin;
			const targetCode = Math.max(1, Math.floor(managerCode || 100));
			const resp = await fetch(resolveApiUrl("/api/admin/build-apk"), {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`,
					"X-JK-Manager-Client": "1",
					"X-JK-Manager-Totp": totpSession.token
				},
				body: JSON.stringify({
					appFlavor: "manager",
					owner: storeConfig.githubOwner || "jaytailor9395",
					repo: storeConfig.githubRepo || "JK-Store-Github",
					branch: storeConfig.githubBranch || "main",
					appName: managerAppName.trim() || "JK Manager",
					versionName: ver,
					versionCode: targetCode,
					apiBaseUrl: configuredApiBase || void 0
				})
			});
			if (resp.status === 403) setTotpSession(null);
			const data = await parseApiJson(resp, "Failed starting Manager APK build.");
			if (!data.started && data.needsWorkflowScope) {
				setManagerApkStatus({
					status: "needs_workflow_scope",
					conclusion: null,
					runUrl: data.actionsUrl || "",
					apkDownloadUrl: "",
					apkName: "",
					apkSize: 0,
					needsWorkflowScope: true,
					oneClickGithubUrl: data.oneClickGithubUrl,
					message: data.message || "Please verify GitHub workflow access in your repository Actions tab."
				});
				onNotify("GitHub workflow check needed. See link below.", "error");
				return;
			}
			expectedManagerCommitRef.current = data.buildCommitSha || "";
			try {
				localStorage.setItem(MANAGER_APK_LAST_BUILD_KEY, JSON.stringify({
					version: ver,
					versionCode: targetCode,
					expectedCommitSha: data.buildCommitSha || ""
				}));
			} catch {}
			setManagerApkStatus({
				status: "queued",
				conclusion: null,
				runUrl: data.actionsUrl || "",
				apkDownloadUrl: "",
				apkName: data.expectedApkName || `JK-Manager-v${ver}-b${targetCode}.apk`,
				apkSize: 0,
				releaseTag: data.expectedReleaseTag || `manager-v${ver}-b${targetCode}`,
				versionName: ver,
				versionCode: targetCode,
				relayedViaStoreWorkflow: data.relayedViaStoreWorkflow,
				needsWorkflowScope: false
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
		const base = !q ? docs : docs.filter((d) => {
			if (d.id.toLowerCase().includes(q)) return true;
			if (d.summaryTitle.toLowerCase().includes(q)) return true;
			if (d.summarySub.toLowerCase().includes(q)) return true;
			return JSON.stringify(d.data).toLowerCase().includes(q);
		});
		if (docSortMode === "id") return [...base].sort((a, b) => a.id.localeCompare(b.id));
		if (docSortMode === "newest") return [...base].sort((a, b) => (b.updatedIso || "").localeCompare(a.updatedIso || ""));
		return base;
	}, [
		docs,
		docSearchQuery,
		docSortMode
	]);
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen safe-top safe-bottom bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 flex flex-col items-center justify-center p-4 sm:p-6",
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
		className: "min-h-screen safe-top safe-bottom bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 flex flex-col items-center justify-center p-4",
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
	if (!isTotpUnlocked) {
		const serverNowApprox = totpChallenge ? totpNowMs - totpChallenge.serverOffsetMs : totpNowMs;
		const challengeRemainingSec = totpChallenge ? Math.max(0, Math.ceil((totpChallenge.expiresAt - serverNowApprox) / 1e3)) : 0;
		const isChallengeActive = Boolean(totpChallenge && challengeRemainingSec > 0);
		const challengeProgressPct = isChallengeActive ? Math.min(100, Math.max(0, challengeRemainingSec / 30 * 100)) : 0;
		const lockoutRemainingSec = totpLockedUntil && totpLockedUntil > totpNowMs ? Math.ceil((totpLockedUntil - totpNowMs) / 1e3) : 0;
		const resendCooldownSec = totpCooldownUntil && totpCooldownUntil > totpNowMs ? Math.ceil((totpCooldownUntil - totpNowMs) / 1e3) : 0;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-h-screen safe-top safe-bottom bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 flex flex-col items-center justify-center p-4 sm:p-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-11 h-11 rounded-2xl bg-emerald-700 text-white flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-5 h-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-lg font-bold tracking-tight text-slate-900 dark:text-white truncate",
									children: "JK Manager 2FA Lock"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500 font-mono truncate",
									children: user.email
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle3D, {
							theme,
							onToggle: toggleTheme,
							size: "compact"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-slate-900 dark:bg-slate-950 border border-slate-800 p-4 text-white space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-2.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-4 h-4 text-emerald-400 mt-0.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold text-white",
											children: isChallengeActive ? "Code Sent to JK Store Admin Notification" : totpRequesting ? "Sending 6-Digit Code to Admin Panel..." : "30-Second TOTP Code Expired or Not Requested"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-slate-400 mt-0.5 leading-relaxed",
											children: "Open your JK Store Admin Panel or Admin APK notification to view the live 6-digit login code."
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-xs font-bold tabular-nums px-2.5 py-1 rounded-lg shrink-0 ${isChallengeActive ? challengeRemainingSec <= 8 ? "bg-rose-500/20 text-rose-300" : "bg-emerald-500/20 text-emerald-300" : "bg-slate-800 text-slate-400"}`,
									children: isChallengeActive ? `${challengeRemainingSec}s` : "0s"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-1.5 w-full rounded-full bg-slate-800 overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `h-full transition-all duration-300 ${challengeRemainingSec <= 8 ? "bg-rose-500" : "bg-emerald-500"}`,
									style: { width: `${challengeProgressPct}%` }
								})
							}),
							totpChallenge && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-[11px] text-slate-400 tabular-nums",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Attempts left: ",
									totpChallenge.attemptsLeft,
									"/3"
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Single-use · 30s strict expiry" })]
							})
						]
					}),
					lockoutRemainingSec > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tabular-nums",
							children: [
								"Too many failed attempts. Rate-limit lockout active for ",
								lockoutRemainingSec,
								"s."
							]
						})]
					}),
					totpError && lockoutRemainingSec <= 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300",
						children: totpError
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => void handleVerifyTotp(e),
						className: "space-y-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5",
							children: "6-Digit Admin Notification TOTP"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							inputMode: "numeric",
							autoComplete: "one-time-code",
							maxLength: 6,
							disabled: lockoutRemainingSec > 0,
							value: totpInput,
							onChange: (e) => setTotpInput(e.target.value.replace(/\D/g, "").slice(0, 6)),
							placeholder: "••••••",
							className: "w-full h-12 px-4 text-center text-xl font-bold font-mono tracking-[0.45em] bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:border-emerald-600 tabular-nums disabled:opacity-50"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: totpVerifying || lockoutRemainingSec > 0 || !isChallengeActive || totpInput.length !== 6,
							className: "w-full h-12 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors",
							children: [totpVerifying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Verify & Enter JK Manager" })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: totpRequesting || lockoutRemainingSec > 0 || resendCooldownSec > 0,
							onClick: () => void requestTotpChallenge(),
							className: "flex-1 h-11 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 text-xs font-semibold flex items-center justify-center gap-2 tabular-nums",
							children: [totpRequesting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: resendCooldownSec > 0 ? `Resend in ${resendCooldownSec}s` : "Send New 30s Code" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void lockManagerSession(true),
							className: "h-11 px-4 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center justify-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sign Out" })]
						})]
					}),
					onOpenStorefront && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onOpenStorefront,
						className: "w-full h-10 text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white flex items-center justify-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open JK Store Admin to View Code" })]
					})
				]
			})
		});
	}
	const navItems = [
		{
			id: "collections",
			label: "DC Overview",
			mobileLabel: "DC",
			icon: Server
		},
		{
			id: "docs",
			label: "Docs",
			mobileLabel: "Docs",
			icon: FolderOpen
		},
		{
			id: "controls",
			label: "Controls",
			mobileLabel: "Controls",
			icon: SlidersVertical
		},
		{
			id: "rules",
			label: "Rules & Perms",
			mobileLabel: "Rules",
			icon: FileCode2
		},
		{
			id: "apk",
			label: "Manager APK",
			mobileLabel: "APK",
			icon: Smartphone
		}
	];
	const totalLiveDocs = Object.values(countsMap).reduce((acc, val) => acc + (typeof val === "number" ? val : 0), 0);
	const sessionMinutesLeft = totpSession ? Math.max(1, Math.ceil((totpSession.expiresAt - totpNowMs) / 6e4)) : 0;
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
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Server, { className: "w-4 h-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-sm tracking-tight truncate",
								children: "JK Manager DC"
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
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold text-slate-900 dark:text-white truncate",
										children: user.displayName || "Store Admin"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-mono text-slate-500 truncate",
										children: user.email
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-emerald-700 dark:text-emerald-400 font-medium mt-0.5 tabular-nums",
										children: [
											"2FA Session · ",
											sessionMinutesLeft,
											"m left"
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void lockManagerSession(false),
								className: "w-full min-h-[38px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Lock Session" })]
							}),
							onOpenStorefront && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenStorefront,
								className: "w-full min-h-[38px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Switch to JK Store" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void lockManagerSession(true),
								className: "w-full min-h-[38px] px-3 rounded-xl text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center justify-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sign Out" })]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 lg:pl-64 flex flex-col min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
					className: "sticky top-0 z-30 safe-top bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "h-14 px-4 lg:px-6 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "lg:hidden w-8 h-8 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Server, { className: "w-4 h-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-base font-bold tracking-tight whitespace-nowrap truncate",
								children: activeTab === "collections" ? "JK Manager · DC" : activeTab === "docs" ? selectedCollection : activeTab === "controls" ? "Quick Controls" : activeTab === "rules" ? "Firestore Rules" : "Manager APK"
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
									className: "min-w-[42px] min-h-[40px] px-2.5 sm:px-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${loadingCounts || docsLoading ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden sm:inline",
										children: "Refresh"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => void lockManagerSession(false),
									"aria-label": "Lock JK Manager Session",
									className: "min-w-[42px] min-h-[40px] px-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold flex items-center justify-center gap-1 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden sm:inline",
										children: "Lock"
									})]
								}),
								onOpenStorefront && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: onOpenStorefront,
									className: "lg:hidden min-w-[42px] min-h-[40px] px-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold flex items-center justify-center gap-1 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden xs:inline",
										children: "Store"
									})]
								})
							]
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					className: "flex-1 p-4 lg:p-6 pb-28 lg:pb-8 max-w-6xl w-full mx-auto space-y-5",
					children: [
						activeTab === "collections" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-3xl bg-slate-900 dark:bg-slate-900 border border-slate-800 text-white p-5 sm:p-6 space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-start justify-between gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] font-semibold uppercase tracking-wider text-emerald-400",
													children: "Data Center Command · Live Production"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
													className: "text-xl sm:text-2xl font-bold tracking-tight",
													children: "jk-store-github Operations"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-slate-400 tabular-nums",
													children: [
														"Signed in as ",
														user.email,
														" · 2FA verified · ",
														sessionMinutesLeft,
														"m session remaining"
													]
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => void lockManagerSession(false),
												className: "h-10 px-3.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Lock Now" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: exportingAllBackup,
												onClick: () => void handleExportAllCollectionsBackup(),
												className: "h-10 px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-60 whitespace-nowrap",
												children: [exportingAllBackup ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Full Backup JSON" })]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 lg:grid-cols-4 gap-3 pt-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-2xl bg-slate-800/80 border border-slate-700/70 p-3.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-slate-400",
													children: "Indexed Records"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xl font-bold text-white tabular-nums mt-1",
													children: loadingCounts ? "..." : totalLiveDocs
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-2xl bg-slate-800/80 border border-slate-700/70 p-3.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-slate-400",
													children: "Core Collections"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xl font-bold text-white tabular-nums mt-1",
													children: KNOWN_FIRESTORE_COLLECTIONS.length
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-2xl bg-slate-800/80 border border-slate-700/70 p-3.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-slate-400",
													children: "Published Apps"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xl font-bold text-emerald-400 tabular-nums mt-1",
													children: typeof countsMap.apps === "number" ? countsMap.apps : "—"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-2xl bg-slate-800/80 border border-slate-700/70 p-3.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-slate-400",
													children: "Security Posture"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm font-bold text-emerald-400 mt-1.5",
													children: "Strict RBAC + 2FA"
												})]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => openCollection("apps"),
											className: "h-12 px-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-600 text-xs font-semibold flex items-center justify-between gap-2 transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-2 truncate",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, { className: "w-4 h-4 text-emerald-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: "Browse Apps"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5 text-slate-400 shrink-0" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerNativeHaptic();
												setActiveTab("controls");
											},
											className: "h-12 px-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-600 text-xs font-semibold flex items-center justify-between gap-2 transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-2 truncate",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersVertical, { className: "w-4 h-4 text-emerald-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: "Quick Controls"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5 text-slate-400 shrink-0" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerNativeHaptic();
												setActiveTab("rules");
											},
											className: "h-12 px-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-600 text-xs font-semibold flex items-center justify-between gap-2 transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-2 truncate",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode2, { className: "w-4 h-4 text-emerald-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: "Rules & Probe"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5 text-slate-400 shrink-0" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerNativeHaptic();
												setActiveTab("apk");
											},
											className: "h-12 px-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-600 text-xs font-semibold flex items-center justify-between gap-2 transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-2 truncate",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "w-4 h-4 text-emerald-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: "Manager APK"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5 text-slate-400 shrink-0" })]
										})
									]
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
									className: "flex flex-col sm:flex-row gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: docSearchQuery,
											onChange: (e) => setDocSearchQuery(e.target.value),
											placeholder: "Filter by Doc ID, email, name, or field value...",
											className: "w-full h-11 pl-10 pr-4 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:border-emerald-600"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										"aria-label": "Sort documents",
										value: docSortMode,
										onChange: (e) => setDocSortMode(e.target.value),
										className: "h-11 px-3.5 text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shrink-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "default",
												children: "Sort: Default"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "newest",
												children: "Sort: Newest First"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "id",
												children: "Sort: Doc ID (A-Z)"
											})
										]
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
						activeTab === "controls" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FirestoreQuickOpsPanel, {
							user,
							storeConfig,
							onOpenCollection: openCollection,
							onRefreshCounts: () => void loadAllCollectionCounts(),
							onNotify
						}),
						activeTab === "rules" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FirestoreRulesSection, {
							onOpenCollection: openCollection,
							onNotify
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
										className: "flex flex-wrap items-center gap-2.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: buildingManagerApk,
												onClick: () => void handleBuildManagerApk(),
												className: "h-12 px-5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-semibold flex items-center gap-2 whitespace-nowrap",
												children: [buildingManagerApk ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hammer, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1-Click Build JK Manager APK" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													triggerNativeHaptic();
													setManagerVersion((v) => bumpManagerPatchVersion(v));
													setManagerCode((c) => Math.max(1, c + 1));
												},
												className: "h-12 px-4 rounded-xl border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-xs font-semibold hover:bg-emerald-50 dark:hover:bg-emerald-950/30 whitespace-nowrap",
												children: "+1 Next Version"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => void fetchManagerApkStatus(false),
												className: "h-12 px-4 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${pollingManagerApk ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Check Status" })]
											})
										]
									}),
									activeApkDownload && activeApkDownload.key === "manager_self" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2 text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-emerald-900 dark:text-emerald-200",
												children: activeApkDownload.status === "installing" ? `Installing ${activeApkDownload.title}...` : `Downloading ${activeApkDownload.title} (${activeApkDownload.progress}%)`
											}), onCancelApkDownload && activeApkDownload.status === "downloading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: onCancelApkDownload,
												className: "text-xs font-semibold text-rose-600 hover:underline",
												children: "Cancel"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-full h-2 bg-emerald-200/70 dark:bg-emerald-900/60 rounded-full overflow-hidden",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-full bg-emerald-700 dark:bg-emerald-400 transition-all duration-300",
												style: { width: `${Math.max(4, activeApkDownload.progress)}%` }
											})
										})]
									}),
									managerApkStatus && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center justify-between gap-2 text-xs",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-semibold flex items-center gap-2",
													children: [(managerApkStatus.status === "in_progress" || managerApkStatus.status === "queued") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin text-emerald-700" }), managerApkStatus.apkDownloadUrl ? `Ready: ${managerApkStatus.apkName}` : managerApkStatus.status === "in_progress" ? "Compiling JK Manager APK on GitHub Actions..." : managerApkStatus.status === "queued" ? "Queued for GitHub Actions build..." : managerApkStatus.status === "completed" && managerApkStatus.conclusion !== "success" ? `Build ended (${managerApkStatus.conclusion || "check logs"})` : "Build status synced"]
												}), managerApkStatus.runUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: managerApkStatus.runUrl,
													target: "_blank",
													rel: "noopener noreferrer",
													className: "text-emerald-700 font-semibold hover:underline inline-flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "GitHub Logs" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3 h-3" })]
												})]
											}),
											managerApkStatus.needsWorkflowScope && managerApkStatus.oneClickGithubUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex flex-wrap items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-amber-950 dark:text-amber-200",
													children: managerApkStatus.message
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: managerApkStatus.oneClickGithubUrl,
													target: "_blank",
													rel: "noopener noreferrer",
													className: "h-9 px-3.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Enable on GitHub" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3.5 h-3.5" })]
												})]
											}),
											(managerApkStatus.apkSha1 || managerApkStatus.apkSha256) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5 text-[11px]",
												children: [managerApkStatus.apkSha1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono text-slate-600 dark:text-slate-300 truncate",
														children: ["SHA-1: ", managerApkStatus.apkSha1]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => void handleCopyText(managerApkStatus.apkSha1 || "", "SHA-1"),
														className: "text-emerald-700 font-semibold shrink-0",
														children: "Copy"
													})]
												}), managerApkStatus.apkSha256 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono text-slate-600 dark:text-slate-300 truncate",
														children: ["SHA-256: ", managerApkStatus.apkSha256]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => void handleCopyText(managerApkStatus.apkSha256 || "", "SHA-256"),
														className: "text-emerald-700 font-semibold shrink-0",
														children: "Copy"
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
														triggerNativeHaptic();
														const targetName = managerApkStatus.apkName || `JK-Manager-v${managerApkStatus.versionName || managerVersion}-b${managerApkStatus.versionCode || managerCode}.apk`;
														const ok = startNativeApkDownload("manager_self", managerApkStatus.apkDownloadUrl, targetName, `${managerAppName} v${managerApkStatus.versionName || managerVersion}`);
														if (!ok && /^https:\/\//i.test(managerApkStatus.apkDownloadUrl)) window.location.href = managerApkStatus.apkDownloadUrl;
														else if (ok) onNotify(`Downloading ${targetName}...`, "success");
													},
													className: "h-10 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold inline-flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Install JK Manager APK" })]
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: managerApkStatus.apkDownloadUrl,
													download: managerApkStatus.apkName || `JK-Manager-v${managerVersion}-b${managerCode}.apk`,
													rel: "noopener noreferrer",
													className: "h-10 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold inline-flex items-center gap-1.5",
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
				className: "lg:hidden fixed bottom-0 inset-x-0 z-40 safe-bottom bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-16 grid grid-cols-5 items-center",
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
								className: "truncate max-w-full px-1 whitespace-nowrap",
								children: item.mobileLabel
							})]
						}, item.id);
					})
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
										field.type === "string" && (FIELD_ENUM_OPTIONS[fieldKey] ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											value: String(field.value ?? ""),
											onChange: (e) => setDraftFields((prev) => ({
												...prev,
												[fieldKey]: {
													type: "string",
													value: e.target.value
												}
											})),
											className: "w-full h-10 px-3 text-sm font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg",
											children: [!FIELD_ENUM_OPTIONS[fieldKey].includes(String(field.value ?? "")) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: String(field.value ?? ""),
												children: String(field.value ?? "")
											}), FIELD_ENUM_OPTIONS[fieldKey].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: opt,
												children: opt
											}, opt))]
										}) : String(field.value ?? "").length > 90 || fieldKey === "description" || fieldKey === "changelog" || fieldKey === "whatsNew" || fieldKey === "body" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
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
