// Éditeur du site (docs/SPEC.md §12). Aucun serveur : la page parle directement à l'API de GitHub.
// Dépôt et branche sont réglés dans index.html (data-depot, data-branche).
// Tout ce qui n'est pas propre au site est confié à des bibliothèques, chargées par index.html en
// version figée : marked (Markdown), DOMPurify (nettoyage de l'aperçu), js-yaml (en-têtes),
// jsdiff (différences), idb-keyval (travail non enregistré), markdown-toolbar-element (boutons).
(() => {
"use strict";
const { depot: DEPOT, branche: BRANCHE } = document.documentElement.dataset;
const DEMO = JSON.parse(document.getElementById("demo")?.textContent || "null");   // copie d'essai, absente du site
const SITE = `https://${DEPOT.split("/")[1]}/`;
const SCHEMA = { schema: jsyaml.CORE_SCHEMA };
const POIDS_MAX = 40e6;          // octets par fichier ; au-delà, passer par git
const COTE_MAX = 2048;           // pixels, plus grand côté d'une image

/* ---------- Petits outils ---------- */
const $ = (id) => document.getElementById(id);
const el = (nom, props = {}, ...enfants) => {
  const e = document.createElement(nom);
  for (const [k, v] of Object.entries(props)) {
    if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (k in e) e[k] = v;
    else e.setAttribute(k, v);
  }
  e.append(...enfants.flat().filter((x) => x != null && x !== false));
  return e;
};
const bouton = (texte, onclick, props = {}) => el("button", { type: "button", className: "bouton", onclick, ...props }, texte);
const pluriel = (n, mot) => `${n} ${mot}${n > 1 ? "s" : ""}`;
const icone = (nom) => $("icones").content.getElementById(`i-${nom}`).cloneNode(true);
// Message de la barre du bas, à côté des boutons. ton : "ok", "echec" ou "" ; sans argument, il s'efface.
const dire = (ton = "", court = "", ...suite) => {
  if (!court && !$("message").textContent) return;
  $("message").className = ton;
  $("message").replaceChildren(...(court ? [el("strong", {}, court), ...suite] : []));
  if (depot) barres();
};
const memoire = (zone, cle, v) => { try { return v === undefined ? zone().getItem(cle) : v === null ? zone().removeItem(cle) : zone().setItem(cle, v); } catch { return null; } };
const session = () => sessionStorage, local = () => localStorage;
const normaliser = (t) => String(t).toLowerCase().trim().replace(/\s+/g, "-");   // comme layouts/_partials/tags.html
const TAG = /^[\p{L}\p{N}][\p{L}\p{N}_-]*$/u;
const SANS_NOM = "sans-nom";
const adresser = (t) => t.toLowerCase().replace(/œ/g, "oe").replace(/æ/g, "ae").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80).replace(/-$/, "") || SANS_NOM;

/* ---------- En-tête YAML : seules les clés touchées sont réécrites, le reste garde sa forme ---------- */
const decouper = (texte) => {
  const m = /^---\r?\n([\s\S]*?\r?\n)?---[ \t]*(?:\r?\n|$)/.exec(texte);
  return m ? { entete: m[1] ?? "", corps: texte.slice(m[0].length) } : { entete: null, corps: texte };
};
const recoller = (entete, corps) => entete === null ? corps : `---\n${entete}---\n${corps}`;
const enYaml = (o) => jsyaml.dump(o, { lineWidth: -1, ...SCHEMA });
const ORDRE = ["title", "date", "tags", "resume", "draft", "epingle", "epingle_jusqu_au", "lang"];
const poser = (texte, cle, valeur) => {
  const { entete, corps } = decouper(texte);
  const vide = valeur == null || valeur === "" || (Array.isArray(valeur) && !valeur.length);
  const neuf = vide ? "" : Array.isArray(valeur) ? `${cle}:\n${valeur.map((v) => `  - ${enYaml(v).trimEnd()}\n`).join("")}` : enYaml({ [cle]: valeur }).trimEnd() + "\n";
  const blocs = (entete ?? "").split(/^(?=[A-Za-z_][\w-]*[ \t]*:)/m);
  const cleDe = (b) => b.split(":")[0].trim();
  const i = blocs.findIndex((b) => cleDe(b) === cle);
  if (i >= 0) blocs[i] = neuf;
  else blocs.splice(blocs.findLastIndex((b) => ORDRE.includes(cleDe(b)) && ORDRE.indexOf(cleDe(b)) < ORDRE.indexOf(cle)) + 1, 0, neuf);
  return entete === null && vide ? texte : recoller(blocs.join(""), corps);
};

/* ---------- Dépôt : GitHub, ou la copie d'essai ---------- */
// Un article ou une page = un dossier : index.md (texte) et ses médias (connus par leur empreinte git).
// S'y ajoute l'ordre des tags, une simple liste lue aussi par layouts/_partials/tags-ordre.html.
const ORDRE_TAGS = "data/ordre_tags.yaml";
const estArticle = (p) => /^content\/[^/]+\/[^/]+\/index\.md$/.test(p);
const estTexte = (p) => p === ORDRE_TAGS || estArticle(p);
const estSuivi = (p) => p === ORDRE_TAGS || /^content\/(articles|pages)\/[^/]+\/./.test(p);
const base64 = (blob) => new Promise((ok, non) => { const r = new FileReader(); r.onload = () => ok(r.result.split(",")[1]); r.onerror = () => non(r.error); r.readAsDataURL(blob); });

const depotGitHub = (jeton) => {
  const api = async (methode, route, donnees) => {
    let r;
    try {
      r = await fetch(`https://api.github.com/repos/${DEPOT}/${route}`, {
        method: methode, cache: "no-store", body: donnees && JSON.stringify(donnees),
        headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${jeton}`, "X-GitHub-Api-Version": "2022-11-28" },
      });
    } catch { throw Object.assign(new Error("GitHub ne répond pas. Vérifie ta connexion."), { code: 0 }); }
    if (r.ok) return r.json();
    const { message = "inconnue" } = await r.json().catch(() => ({}));
    const clair = /rate limit/i.test(message) ? "GitHub limite les requêtes : réessaie dans quelques minutes."
      : { 401: "Jeton refusé : il est faux ou expiré.", 403: "GitHub refuse : le jeton doit avoir la permission Contents en lecture et écriture sur ce dépôt." }[r.status];
    throw Object.assign(new Error(clair || `Erreur GitHub ${r.status} : ${message}`), { code: r.status });
  };
  const arbre = async (sha) => {   // d'un commit ou d'un arbre
    const a = await api("GET", `git/trees/${sha}?recursive=1`);
    if (a.truncated) throw new Error("Dépôt trop gros : liste de fichiers incomplète.");
    return new Map(a.tree.filter((f) => f.type === "blob" && estSuivi(f.path)).map((f) => [f.path, f.sha]));
  };
  // Contenu connu d'un fichier : son texte, ou l'empreinte d'un média (rien n'est téléchargé)
  const lireFichier = async (path, sha) => {
    if (!sha || !estTexte(path)) return sha;
    const { content } = await api("GET", `git/blobs/${sha}`);
    return new TextDecoder().decode(Uint8Array.from(atob(content.replace(/\s/g, "")), (c) => c.charCodeAt(0)));
  };
  const tete = async (b = BRANCHE) => (await api("GET", `git/ref/heads/${b}`)).object.sha;
  const lireTout = (paires) => Promise.all(paires.map(async ([path, sha]) => ({ path, sha, base: await lireFichier(path, sha) })));
  let vu = "";   // commit affiché, pour l'adresse des médias
  return {
    async charger() {
      try { vu = await tete(); } catch (e) {
        if (e.code !== 404 || BRANCHE === "main") throw e;
        vu = (await api("POST", "git/refs", { ref: `refs/heads/${BRANCHE}`, sha: await tete("main") })).object.sha;   // branche d'essai
      }
      return { commit: vu, liste: await lireTout([...await arbre(vu)]) };
    },
    // Tout ce qui a changé à distance depuis le chargement, articles non touchés compris :
    // sinon une version périmée d'un article écraserait la nouvelle à l'enregistrement suivant.
    async ecarts(commit, connus) {
      const t = await tete();
      if (t === commit) return { commit: t, liste: [] };
      const distants = await arbre(t);
      const chemins = [...new Set([...connus.keys(), ...distants.keys()])].filter((p) => (distants.get(p) ?? null) !== (connus.get(p)?.sha ?? null));
      vu = t;
      return { commit: t, liste: await lireTout(chemins.map((p) => [p, distants.get(p) ?? null])) };
    },
    // Un seul commit pour tout le lot ; force: false, GitHub refuse si la branche a bougé entre-temps
    async ecrire(commit, lot, message, avancer) {
      const tree = [], envois = lot.filter((f) => f.cur instanceof Blob);
      for (const { path, cur } of lot) {
        const entree = { path, mode: "100644", type: "blob" };
        if (cur === null) entree.sha = null;
        else if (cur instanceof Blob) { avancer(`Envoi du fichier ${envois.findIndex((f) => f.path === path) + 1} sur ${envois.length}`); entree.sha = (await api("POST", "git/blobs", { content: await base64(cur), encoding: "base64" })).sha; }
        else entree.content = cur;
        tree.push(entree);
      }
      avancer("Enregistrement en cours");
      const parent = await api("GET", `git/commits/${commit}`);
      const a = await api("POST", "git/trees", { base_tree: parent.tree.sha, tree });
      const shas = await arbre(a.sha);   // avant d'avancer la branche : ensuite, plus rien ne peut échouer
      const c = await api("POST", "git/commits", { message, tree: a.sha, parents: [commit] });
      await api("PATCH", `git/refs/heads/${BRANCHE}`, { sha: c.sha, force: false });
      vu = c.sha;
      return { commit: c.sha, shas };
    },
    lien: (path) => `https://raw.githubusercontent.com/${DEPOT}/${vu}/${path.split("/").map(encodeURIComponent).join("/")}`,
  };
};
const depotDemo = () => ({
  charger: async () => ({ commit: "copie", liste: [...Object.entries(DEMO.textes).map(([path, base]) => ({ path, sha: "copie", base })), ...DEMO.medias.map((path) => ({ path, sha: "copie", base: "copie" }))] }),
  ecarts: async (commit) => ({ commit, liste: [] }),
  ecrire: async (commit, lot) => ({ commit, shas: new Map(lot.map((f) => [f.path, "copie"])) }),
  lien: (path) => DEMO.images[path] || "",
});

/* ---------- État ---------- */
// fichiers : chemin → { path, sha, base, cur }. base : version du dépôt, cur : version de la page,
// null : absent. Un texte est une chaîne ; un média est son empreinte, ou un Blob s'il vient d'être ajouté.
let depot = null, commit, occupe = false, fichiers = new Map(), couleurs = {};
const choisis = new Set();
let ecran = null;   // article affiché : { f, lu, dessiner }, lu étant le texte que montre l'écran

const modifies = () => [...fichiers.values()].filter((f) => f.cur !== f.base);
const dossier = (f) => f.path.split("/").slice(0, 3).join("/");
const nomDe = (f) => f.path.split("/")[2];
const estPage = (f) => f.path.startsWith("content/pages/");
const ancre = (f) => `${estPage(f) ? "page" : "article"}-${nomDe(f)}`;
const fiche = (f) => {
  if (f.lu !== f.cur) {
    f.lu = f.cur;
    const { entete, corps } = decouper(f.cur);
    f.marge = /^(?:\r?\n)*/.exec(corps)[0]; f.corps = corps.slice(f.marge.length);   // lignes vides sous l'en-tête : gardées, pas montrées
    f.meta = {}; f.erreur = ""; f.resume = null;
    try { f.meta = (entete?.trim() && jsyaml.load(entete, SCHEMA)) || {}; } catch (e) { f.erreur = e.message; }
    f.tags = [...new Set([].concat(f.meta.tags ?? []).map(normaliser).filter(Boolean))];
  }
  return f;
};
const titre = (f) => String(f.meta.title || "Sans titre");
const date = (f) => String(f.meta.date ?? "").slice(0, 10);
const parDate = (a, b) => date(a).localeCompare(date(b)) || titre(b).localeCompare(titre(a), "fr");
const articles = () => [...fichiers.values()].filter((f) => estArticle(f.path) && f.cur !== null).map(fiche).sort((a, b) => parDate(b, a));
const medias = (d) => [...fichiers.values()].filter((f) => dossier(f) === d && !estArticle(f.path) && f.cur !== null);
// Même règle que layouts/_partials/tags-ordre.html : l'ordre choisi, puis les tags qui n'y sont pas,
// par nombre d'articles publiés et par ordre alphabétique.
const ordreChoisi = () => { try { return [].concat(jsyaml.load(fichiers.get(ORDRE_TAGS)?.cur || "", SCHEMA) ?? []).map(normaliser); } catch { return []; } };
const tagsComptes = () => {
  const n = new Map(), publies = new Map(), ordre = ordreChoisi(), rang = (t) => ordre.includes(t) ? ordre.indexOf(t) : ordre.length;
  for (const f of articles()) for (const t of f.tags) { n.set(t, (n.get(t) || 0) + 1); publies.set(t, (publies.get(t) || 0) + !f.meta.draft); }
  return new Map([...n].sort(([a], [b]) => rang(a) - rang(b) || publies.get(b) - publies.get(a) || a.localeCompare(b, "fr")));
};
const tagsRanges = (f) => ordreChoisi().length ? [...tagsComptes().keys()].filter((t) => f.tags.includes(t)) : f.tags;   // comme tags-page.html
const ranger = (tags) => mettre(ORDRE_TAGS, tags.length ? `# Ordre des tags sur le site. Se change dans l'éditeur : « Ordre des tags ».\n${enYaml(tags)}` : null);
// Même règle que layouts/_partials/tags-couleurs.html, puis les tags des seuls brouillons
const calculerCouleurs = () => {
  let i = 0; couleurs = {};
  const anciens = articles().sort((a, b) => date(a).localeCompare(date(b)) || titre(a).localeCompare(titre(b), "fr"));
  for (const f of [...anciens.filter((a) => !a.meta.draft), ...anciens.filter((a) => a.meta.draft)]) for (const t of f.tags) couleurs[t] ??= `t${i++ % 8}`;
};
// Travail non enregistré, gardé dans le navigateur (médias compris) jusqu'à l'enregistrement
let reserve = null, filet = true;
const sauver = () => {
  for (const f of fichiers.values()) {
    if (f.garde === f.cur && f.gardeBase === f.base) continue;
    f.garde = f.cur; f.gardeBase = f.base;
    const { path, sha, base, cur } = f;
    (async () => cur === base ? idbKeyval.del(path, reserve) : idbKeyval.set(path, { path, sha, base, cur }, reserve))().catch(() => { filet = false; });
  }
};
const change = () => { calculerCouleurs(); sauver(); if (!occupe) dire(); };   // un message ne survit pas à la modification suivante
const mettre = (path, cur) => { const f = fichiers.get(path) || { path, sha: null, base: null }; f.cur = cur; fichiers.set(path, f); return f; };
// Tout ce qui efface du travail se rattrape par « Rétablir », jusqu'à la modification suivante
const annonce = (texte, avant) => dire("", texte, " ", bouton("Rétablir", () => { for (const [path, cur] of avant) mettre(path, cur); change(); afficher(); }));
const retablir = (liste) => {
  const avant = liste.map((f) => [f.path, f.cur]);
  for (const f of liste) f.cur = f.base;
  change(); afficher();
  annonce("Modifications annulées.", avant);
};
const poserTags = (f, tags) => { if (!fiche(f).erreur && tags.join() !== [].concat(f.meta.tags ?? []).join()) f.cur = poser(f.cur, "tags", tags); };

/* ---------- Aperçu : mêmes conventions que les gabarits Hugo ---------- */
const FORGE = [/^https:\/\/github\.com\/[^/]+\/[^/]+\/blob\/.+$/, /^https:\/\/[^/]+\/.+\/-\/blob\/.+$/, /^https:\/\/[^/]+\/[^/]+\/[^/]+\/src\/(?:commit|branch|tag)\/.+$/];
const estCode = (u) => FORGE.some((r) => r.test(u.split("#")[0]));
const adressesBlob = new WeakMap();
let rendu = null;   // article en cours de rendu
const echap = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const media = (href) => {
  if (/^[a-z]+:/i.test(href)) return href;
  let nom = href; try { nom = decodeURIComponent(href); } catch { /* déjà décodé */ }
  const f = fichiers.get(`${dossier(rendu)}/${nom}`);
  if (!f || f.cur === null) return null;
  if (!(f.cur instanceof Blob)) return depot.lien(f.path);
  if (!adressesBlob.has(f.cur)) adressesBlob.set(f.cur, URL.createObjectURL(f.cur));
  return adressesBlob.get(f.cur);
};
const absent = (nom) => `<span class="vide">Fichier absent du dossier : ${echap(nom)}</span>`;
const image = ({ href, text }) => { const src = media(href); return src === null ? absent(href) : `<img src="${echap(src)}" alt="${echap(text)}">`; };
const legender = (contenu, legende) => `<figure>${contenu}${legende ? `<figcaption>${legende}</figcaption>` : ""}</figure>`;
const RACCOURCIS = {
  video(args) {
    const a = Object.fromEntries([...args.matchAll(/(\w+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
    const src = media(a.src || ""), poster = a.poster && media(a.poster);
    return legender(src === null ? absent(a.src || "") : `<video controls playsinline preload="${poster ? "none" : "metadata"}" src="${echap(src)}"${poster ? ` poster="${echap(poster)}"` : ""}></video>`, echap(a.legende || ""));
  },
  code(args) {
    const u = /"([^"]*)"/.exec(args)?.[1] || "";
    return legender(`<span class="vide">${estCode(u) ? "Ces lignes seront lues sur la forge à la publication" : "Colle entre les guillemets un lien vers des lignes de code (GitHub, GitLab, Codeberg)"}</span>`, u && `<a href="${echap(u)}">${echap(u)}</a>`);
  },
  courriel: () => `<button type="button" class="courriel">afficher l'adresse</button>`,
};
const raccourci = (niveau, debut, motif) => ({
  name: `raccourci-${niveau}`, level: niveau,
  start: (s) => { const i = s.search(debut); return i < 0 ? undefined : i; },
  tokenizer(s) { const m = motif.exec(s); if (m && RACCOURCIS[m[1]] && !(niveau === "block" && m[1] === "courriel")) return { type: `raccourci-${niveau}`, raw: m[0], nom: m[1], args: m[2] }; },
  renderer: (t) => RACCOURCIS[t.nom](t.args),
});
// Hugo remplace les apostrophes, guillemets, tirets et points de suspension tapés au clavier
const typo = (s) => s.replace(/(^|[\s([])'/g, "$1‘").replace(/'/g, "’").replace(/(^|[\s([])"/g, "$1“").replace(/"/g, "”").replace(/---/g, "—").replace(/--/g, "–").replace(/\.\.\./g, "…");
const md = new marked.Marked({
  walkTokens: (t) => { if (t.type === "text" && !t.tokens && !t.escaped) t.text = typo(t.text); },
  extensions: [raccourci("block", /^\{\{<(?!\s*courriel)/m, /^\{\{<\s*(\w+)([^\n]*?)>\}\}[ \t]*(?:\n+|$)/), raccourci("inline", /\{\{</, /^\{\{<\s*(\w+)([^\n]*?)>\}\}/)],
  renderer: {
    html: () => "",   // Hugo ignore le HTML brut
    image,
    paragraph(t) { return t.tokens.length === 1 && t.tokens[0].type === "image" ? legender(image(t.tokens[0]), echap(t.tokens[0].title || "")) : `<p>${this.parser.parseInline(t.tokens)}</p>\n`; },
    table(t) { return `<div class="tableau" tabindex="0">${marked.Renderer.prototype.table.call(this, t)}</div>`; },
  },
});
const rendre = (f) => { rendu = f; return DOMPurify.sanitize(md.parse(fiche(f).corps), { FORBID_TAGS: ["style", "form"], ADD_URI_SAFE_ATTR: ["poster"], ALLOWED_URI_REGEXP: /^(?:(?:https?|mailto|blob):|[^a-z]|[a-z+.-]+(?:[^a-z+.\-:]|$))/i }); };
const resume = (f) => {
  if (f.resume === null) {
    let r = String(f.meta.resume ?? "");
    if (!r) r = [...new DOMParser().parseFromString(rendre(f), "text/html").querySelectorAll("p")].map((p) => p.textContent.replace(/\s+/g, " ").trim()).find(Boolean) || "";
    f.resume = r.length > 160 ? r.slice(0, 160).replace(/\s+\S*$/, "") + "…" : r;
  }
  return f.resume;
};
// Ce qui manque à l'article, ou ferait échouer la construction du site par Hugo, donc bloquerait toute publication
const defaut = (f) => {
  if (!f.meta.title) return "le titre manque";
  if (!/^\d{4}-\d\d-\d\d/.test(date(f))) return "la date manque";
  for (const m of f.corps.replace(/\{\{[<%]\/\*[\s\S]*?\*\/[>%]\}\}/g, "").matchAll(/\{\{[<%]\s*(\/?\w*)([\s\S]*?)(?:([>%]\}\})|$)/g)) {
    if (!m[3] || !RACCOURCIS[m[1]]) return `raccourci inconnu ou mal fermé, « ${m[0].slice(0, 50)} »`;
    if (!/^(?:\s+(?:\w+=)?(?:"(?:[^"\\]|\\.)*"|`[^`]*`|[\w.-]+))*\s*$/.test(m[2])) return `guillemet " en trop, à remplacer par « », dans « ${m[0].slice(0, 80)} »`;
    if (m[1] === "code" && !estCode(/"([^"]*)"/.exec(m[2])?.[1] || "")) return "lien de code vide ou non reconnu";
  }
  return "";
};

/* ---------- Adresses internes ---------- */
const adresse = () => {
  let h = ""; try { h = decodeURIComponent(location.hash.slice(1)); } catch { /* adresse mal formée */ }
  if (h === "modifications" || h === "ordre-des-tags") return { [h]: true };
  const article = /^(article|page)-/.test(h) && articles().find((a) => ancre(a) === h);
  return article ? { article } : { filtre: h };
};
const aller = (h, remplacer) => {
  if (remplacer || location.hash.slice(1) === encodeURIComponent(h)) { history.replaceState(null, "", `#${encodeURIComponent(h)}`); afficher(); }
  else location.hash = encodeURIComponent(h);
};
const garderFocus = (dessiner) => {   // un redessin ne fait pas perdre sa place au clavier
  const cle = document.activeElement?.dataset?.f;
  dessiner();
  if (cle) document.querySelector(`[data-f="${CSS.escape(cle)}"]`)?.focus();
};

/* ---------- Liste ---------- */
const boutonTag = (t, props, nb) => el("button", { type: "button", className: couleurs[t] || "", ...props }, t, nb != null && " ", nb != null && el("span", { className: "nb" }, String(nb)));
const pastilles = (f) => [
  el("time", { className: "pastille" }, date(f).slice(0, 7)),
  tagsRanges(f).map((t) => el("span", { className: `pastille ${couleurs[t]}` }, t)),
  [[estPage(f), "page"], [f.meta.draft, "brouillon"], [f.meta.epingle, "épinglé"], [f.base === null, "nouveau"], [f.base !== null && modifies().some((m) => dossier(m) === dossier(f)), "modifié"]].filter(([v]) => v).map(([, nom]) => el("span", { className: "pastille" }, nom)),
].flat();

const vueListe = (filtre) => {
  const tous = articles(), comptes = tagsComptes();
  const speciaux = { "sans-tag": (f) => !f.tags.length, brouillons: (f) => f.meta.draft, pages: estPage };
  const actif = comptes.has(filtre) || speciaux[filtre] ? filtre : "";
  const garde = (f) => !actif || (comptes.has(actif) ? f.tags.includes(actif) : speciaux[actif](f));
  const visibles = tous.filter((f) => garde(f) || choisis.has(f.path)), prenables = visibles.filter((f) => !f.erreur);
  const toutPris = prenables.length > 0 && prenables.every((f) => choisis.has(f.path));
  const filtreur = (t) => ({ "data-f": `f-${t}`, "aria-pressed": String(t === actif), onclick: () => aller(t === actif ? "" : t) });
  $("contenu").replaceChildren(el("div", { className: "conteneur" },
    el("h1", { className: "masque" }, "Articles"),
    el("div", { className: "ligne outils haut" },
      el("nav", { className: "tags", "aria-label": "Filtrer par tag" },
        boutonTag("tout", filtreur(""), tous.length), [...comptes].map(([t, n]) => boutonTag(t, { className: couleurs[t], ...filtreur(t) }, n))),
      bouton("Nouvel article", () => creer("articles")), bouton("Nouvelle page", () => creer("pages"))),
    el("div", { className: "ligne outils" },
      Object.entries(speciaux).map(([t, test]) => { const n = tous.filter(test).length; return n > 0 && !comptes.has(t) && bouton(`${t.replace("-", " ")} (${n})`, null, filtreur(t)); }),
      bouton(toutPris ? "Tout désélectionner" : `Tout sélectionner (${prenables.length})`, () => { for (const f of prenables) toutPris ? choisis.delete(f.path) : choisis.add(f.path); afficher(); }, { className: "bouton pousse", "data-f": "tout" }),
      comptes.size > 1 && bouton("Ordre des tags", () => aller("ordre-des-tags")),
      comptes.has(actif) && el("form", { className: "ligne", onsubmit: (e) => { e.preventDefault(); const t = tagSaisi(e.target.elements.nom); if (t) renommer(actif, t); } },
        el("input", { className: "champ", name: "nom", value: actif, "aria-label": `Nouveau nom du tag ${actif}`, autocomplete: "off", spellcheck: false }),
        el("button", { className: "bouton" }, "Renommer partout"),
        bouton("Retirer partout", () => renommer(actif, "")))),
    el("ul", { className: "grille" }, visibles.map((f) => el("li", { className: choisis.has(f.path) ? "choisie" : "" },
      el("a", { className: "carte", href: `#${ancre(f)}` }, el("h2", {}, titre(f)), el("p", {}, f.erreur ? `En-tête illisible : ${f.erreur}` : resume(f)), el("span", { className: "bas" }, pastilles(f))),
      el("label", { className: "choix" }, el("input", { type: "checkbox", checked: choisis.has(f.path), disabled: !!f.erreur, "data-f": `c-${f.path}`, "aria-label": `Sélectionner ${titre(f)}`, onchange: (e) => { e.target.checked ? choisis.add(f.path) : choisis.delete(f.path); afficher(); } })))))));
};

/* ---------- Tags ---------- */
// Tag tapé dans un champ ; l'erreur s'affiche contre le champ, même clavier ouvert. "" : rien d'utilisable.
const tagSaisi = (champ) => {
  const t = normaliser(champ.value.trim().replace(/^#/, "")), refus = t && !TAG.test(t) ? "Un tag ne contient que des lettres, des chiffres et des tirets." : "";
  champ.setCustomValidity(refus); champ.reportValidity();
  champ.addEventListener("input", () => champ.setCustomValidity(""), { once: true });
  return refus ? "" : t;
};
const renommer = (ancien, nouveau) => {   // nouveau vide : retirer
  if (nouveau === ancien) return;
  const touches = articles().filter((f) => f.tags.includes(ancien)), ordre = ordreChoisi(), remplacer = (tags) => [...new Set(tags.map((t) => t === ancien ? nouveau : t).filter(Boolean))];
  const avant = [...touches.map((f) => f.path), ORDRE_TAGS].map((p) => [p, fichiers.get(p)?.cur ?? null]);
  for (const f of touches) poserTags(f, remplacer(f.tags));
  if (ordre.includes(ancien)) ranger(remplacer(ordre));
  change(); aller(nouveau, true);
  annonce(nouveau ? `« ${ancien} » devient « ${nouveau} » dans ${pluriel(touches.length, "article")}.` : `« ${ancien} » retiré de ${pluriel(touches.length, "article")}.`, avant);
};
const vueOrdre = () => {
  const noms = [...tagsComptes().keys()];
  const poserOrdre = (liste) => { ranger(liste); change(); afficher(); };
  const echanger = (i, j, sens) => el("button", { type: "button", className: "icone", "aria-disabled": String(!(j in noms)), "data-f": `${sens}-${noms[i]}`, "aria-label": `${sens} ${noms[i]}`,
    onclick: () => { if (!(j in noms)) return; const l = [...noms]; [l[i], l[j]] = [l[j], l[i]]; poserOrdre(l); } }, icone(sens.toLowerCase()));
  $("contenu").replaceChildren(el("div", { className: "conteneur etroit" },
    el("a", { className: "retour", href: "#" }, "Retour aux articles"),
    el("h1", {}, "Ordre des tags"),
    el("p", {}, "Le même partout : rangée de l'accueil, cartes, articles et éditeur. Un nouveau tag se place à la fin."),
    el("ol", { className: "rangement" }, noms.map((t, i) => el("li", {}, echanger(i, i - 1, "Monter"), echanger(i, i + 1, "Descendre"), el("span", { className: `pastille ${couleurs[t]}` }, t)))),
    el("div", { className: "ligne" },
      bouton("Trier de A à Z", () => poserOrdre([...noms].sort((a, b) => a.localeCompare(b, "fr"))), { "data-f": "a-z" }),
      bouton("Trier par nombre d'articles", () => poserOrdre([]), { "data-f": "nombre" }))));
};
// Un clic : présent partout → retiré ; sinon → ajouté à ceux qui ne l'ont pas
const choixTags = (cibles, apres, prefixe) => {
  const ajouter = (t) => { for (const f of cibles) poserTags(f, [...new Set([...f.tags, t])]); change(); apres(); };
  const saisie = el("input", { className: "champ court", placeholder: "nouveau tag", "aria-label": "Nouveau tag", autocomplete: "off", spellcheck: false, "data-f": `${prefixe}-nouveau` });
  return el("form", { className: "tags", "aria-label": "Tags", onsubmit: (e) => { e.preventDefault(); const t = tagSaisi(saisie); if (t) ajouter(t); } },
    [...tagsComptes().keys()].map((t) => {
      const n = cibles.filter((f) => f.tags.includes(t)).length, partout = n === cibles.length;
      const basculer = () => { if (!partout) return ajouter(t); for (const f of cibles) poserTags(f, f.tags.filter((x) => x !== t)); change(); apres(); };
      return boutonTag(t, { "data-f": `${prefixe}-${t}`, "aria-pressed": n === 0 ? "false" : partout ? "true" : "mixed", onclick: basculer }, n && !partout ? `${n}/${cibles.length}` : null);
    }), saisie, el("button", { className: "masque", tabIndex: -1 }, "Ajouter"));
};

/* ---------- Création, suppression, médias ---------- */
const libre = (nom, pris) => { let n = nom, i = 2; while (pris(n)) n = nom.replace(/(\.\w+)?$/, (ext) => `-${i}${ext}`); return n; };
const nomLibre = (nom, genre, sauf) => libre(nom, (n) => (genre === "pages" && ["articles", "admin", "css", "js", "icons", "medias"].includes(n)) || [...fichiers.values()].some((f) => f.path.startsWith(`content/${genre}/${n}/`) && dossier(f) !== sauf && (f.cur !== null || f.base !== null)));
const creer = (genre) => {   // vide : le titre se tape dans l'article, et l'adresse le suit
  const jour = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Paris" });
  const f = mettre(`content/${genre}/${nomLibre(SANS_NOM, genre)}/index.md`, `---\ndate: ${jour}\ndraft: true\n---\n\n`);
  change(); aller(ancre(fiche(f)));
};
const deplacer = (f, saisie) => {   // article jamais enregistré : son adresse peut encore changer, sans redessiner l'écran
  if (occupe || f.base !== null) return;
  const d = dossier(f), nouveau = nomLibre(adresser(saisie), f.path.split("/")[1], d), choisi = choisis.has(f.path);
  if (nouveau === nomDe(f)) return;
  for (const x of [...fichiers.values()].filter((y) => dossier(y) === d)) {
    fichiers.delete(x.path); mettre(x.path, null);   // la copie gardée dans le navigateur sous l'ancien nom s'efface
    x.path = x.path.split("/").with(2, nouveau).join("/"); x.garde = undefined; fichiers.set(x.path, x);
  }
  if (choisi) choisis.add(f.path);
  change(); history.replaceState(null, "", `#${encodeURIComponent(ancre(f))}`);
};
const vide = (f) => f.base === null && !f.meta.title && !f.meta.resume && !f.tags.length && !f.corps.trim() && !medias(dossier(f)).length;
const supprimer = (f) => {
  if (vide(f)) return aller("", true);
  const nom = titre(f), liste = [...fichiers.values()].filter((x) => dossier(x) === dossier(f)), avant = liste.map((x) => [x.path, x.cur]);
  for (const x of liste) x.cur = null;
  choisis.delete(f.path); change(); aller("", true);
  annonce(f.base === null ? `« ${nom} » est effacé.` : `« ${nom} » sera supprimé à l'enregistrement.`, avant);
};
// Photo : réduite, redressée et réencodée en WebP, ce qui retire aussi ses métadonnées (lieu, appareil)
const preparer = async (file) => {
  const direct = { "video/mp4": "mp4", "video/webm": "webm", "image/gif": "gif", "image/svg+xml": "svg" }[file.type];
  let blob = file, ext = direct;
  if (!direct) {
    let source;
    try { source = await createImageBitmap(file); } catch { throw new Error(`« ${file.name} » : format non pris en charge. Images courantes, MP4 ou WebM.`); }
    const k = Math.min(1, COTE_MAX / Math.max(source.width, source.height));
    const toile = el("canvas", { width: Math.round(source.width * k), height: Math.round(source.height * k) });
    toile.getContext("2d").drawImage(source, 0, 0, toile.width, toile.height);
    blob = await new Promise((ok) => toile.toBlob(ok, "image/webp", 0.85)); ext = "webp";
  }
  if (blob.size > POIDS_MAX) throw new Error(`« ${file.name} » dépasse ${POIDS_MAX / 1e6} Mo : ajoute-le par git.`);
  return { blob, ext };
};
const VIDEO = /\.(mp4|webm)$/i;
const ligneMedia = (nom, affiche) => VIDEO.test(nom) ? [`{{< video src="${nom}"${affiche ? ` poster="${affiche}"` : ""} legende="`, `" >}}`] : ["![", `](${/[\s()<>]/.test(nom) ? `<${nom}>` : nom})`];

/* ---------- Article ---------- */
const vueArticle = (f) => {
  const { meta: m, marge } = f;
  const regler = (cle, v) => { f.cur = ecran.lu = poser(f.cur, cle, v); fiche(f); change(); barres(); };
  // Petit écran : un volet à la fois, chacun retrouve sa position de défilement
  const defilement = {}, onglets = el("nav", { id: "onglets", "aria-label": "Volets" }), page = el("div", { className: "conteneur large" });
  const montrer = (vue) => {
    if (page.dataset.vue === vue) return;
    defilement[page.dataset.vue] = scrollY; page.dataset.vue = vue;
    for (const b of onglets.children) b.setAttribute("aria-pressed", String(b.dataset.vue === vue));
    if (onglets.offsetHeight) scrollTo(0, defilement[vue] ?? Math.min(scrollY, onglets.previousSibling.offsetTop + onglets.previousSibling.offsetHeight));   // sinon, onglets en haut
  };
  onglets.append(...[["texte", "Texte"], ["apercu", "Aperçu"], ["options", "Tags et options"]].map(([vue, nom]) => el("button", { type: "button", "data-vue": vue, onclick: () => montrer(vue) }, nom)));
  const jusqua = el("label", { className: "option", hidden: !m.epingle }, "jusqu'au", el("input", { type: "date", className: "champ", value: String(m.epingle_jusqu_au ?? "").slice(0, 10), onchange: (e) => regler("epingle_jusqu_au", e.target.value) }));
  const option = (nom, actif, appliquer) => el("label", { className: "option" }, el("input", { type: "checkbox", checked: !!actif, onchange: (e) => appliquer(e.target.checked) }), nom);

  const zoneTags = el("div");
  const dessinerTags = () => garderFocus(() => { fiche(f); zoneTags.replaceChildren(choixTags([f], () => { ecran.lu = f.cur; dessinerTags(); barres(); }, "a")); });

  const corps = el("div", { className: "corps" }), apercu = el("div", { id: "apercu", tabIndex: 0, role: "region", "aria-label": "Aperçu" }, corps);
  let attente, dernier = null;
  const dessiner = () => {
    rubriqueAdresse.hidden = f.base !== null;   // une fois l'article enregistré, son adresse ne change plus
    const html = rendre(f);
    if (html !== dernier) {
      corps.innerHTML = dernier = html;
      for (const a of corps.querySelectorAll("a[href]")) {   // liens internes : vers le vrai site
        try { a.href = new URL(a.getAttribute("href"), `${SITE}${dossier(f).replace(/^content\/(pages\/)?/, "")}/`); } catch { /* adresse mal formée */ }
        a.target = "_blank"; a.rel = "noopener";
      }
    }
    dessinerMedias();
  };
  const texte = el("textarea", { id: "texte", value: f.corps, "aria-label": "Texte en Markdown", spellcheck: true, lang: m.lang || "fr",
    oninput: () => { f.cur = ecran.lu = recoller(decouper(f.cur).entete, marge + texte.value); if (!occupe) dire(); clearTimeout(attente); attente = setTimeout(() => { if (depot) { sauver(); barres(); dessiner(); } }, 150); },
    onscroll: () => { const h = texte.scrollHeight - texte.clientHeight; if (h > 0) apercu.scrollTop = (texte.scrollTop / h) * (apercu.scrollHeight - apercu.clientHeight); },
    onkeydown: (e) => { const b = (e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && { b: "md-bold", i: "md-italic", k: "md-link" }[e.key]; if (b) { e.preventDefault(); document.querySelector(b).click(); } },
    onpaste: (e) => { if (e.clipboardData.files.length && !e.clipboardData.getData("text/plain")) { e.preventDefault(); joindre(e.clipboardData.files); } },
    ondragover: (e) => { if (e.dataTransfer.types.includes("Files")) e.preventDefault(); },
    ondrop: (e) => { if (e.dataTransfer.files.length) { e.preventDefault(); joindre(e.dataTransfer.files); } } });
  // execCommand garde l'annulation du navigateur (Ctrl+Z), que l'affectation de value perdrait
  const inserer = (avant, apres) => {   // un bloc : seul dans son paragraphe
    montrer("texte"); texte.focus();
    const debut = texte.selectionStart, v = texte.value;
    avant = (debut && !/\n\n$/.test(v.slice(0, debut)) ? (v[debut - 1] === "\n" ? "\n" : "\n\n") : "") + avant;
    apres += /^\n\n/.test(v.slice(texte.selectionEnd)) ? "" : "\n\n";
    if (!document.execCommand("insertText", false, avant + apres)) { texte.setRangeText(avant + apres); texte.dispatchEvent(new Event("input")); }
    texte.setSelectionRange(debut + avant.length, debut + avant.length);
  };
  const joindre = async (liste) => {
    const prets = [], refus = [];
    for (const file of liste) {
      try { prets.push({ file, ...await preparer(file) }); } catch (e) { refus.push(e.message); }
    }
    if (!depot || $("texte") !== texte) return;   // article quitté pendant la conversion
    const lignes = prets.map(({ file, blob, ext }) => {
      const nom = libre(`${adresser(file.name.replace(/\.\w+$/, ""))}.${ext}`, (n) => { const x = fichiers.get(`${dossier(f)}/${n}`); return x && (x.cur !== null || x.base !== null); });
      mettre(`${dossier(f)}/${nom}`, blob);
      return ligneMedia(nom);
    });
    sauver();
    if (lignes.length) inserer(lignes[0][0], lignes[0][1] + lignes.slice(1).map((l) => `\n\n${l.join("")}`).join(""));   // curseur dans la première légende
    barres(); dessiner();
    if (refus.length) dire("echec", "Fichier refusé.", ` ${refus.join(" ")}`);
  };
  // Fichiers du dossier que le texte ne cite plus, à réinsérer ou à supprimer. Une vidéo emporte son image d'aperçu (même nom, en .webp)
  const zoneMedias = el("div");
  let etatMedias = null;
  const dessinerMedias = () => {
    const clair = f.corps.replace(/(?:%[0-9a-f]{2})+/gi, (c) => { try { return decodeURIComponent(c); } catch { return c; } });   // noms écrits « Capture%20d%27… »
    const cite = (nom) => [f.corps, clair].some((t) => t.split(nom).slice(0, -1).some((avant) => !/[\p{L}\d._-]$/u.test(avant)));   // « 1.webp » n'est pas « 11.webp »
    const hors = new Map(medias(dossier(f)).map((x) => [x.path.slice(dossier(f).length + 1), x]).filter(([nom]) => !cite(nom)));
    const affiche = (nom) => VIDEO.test(nom) && hors.has(nom.replace(VIDEO, ".webp")) ? nom.replace(VIDEO, ".webp") : null;
    const affiches = new Set([...hors.keys()].map(affiche)), liste = [...hors.keys()].filter((nom) => !affiches.has(nom));
    const etat = JSON.stringify([...hors.keys()]);
    if (etat === etatMedias) return;
    etatMedias = etat;
    zoneMedias.parentNode.hidden = !liste.length;
    zoneMedias.replaceChildren(el("details", { open: !!zoneMedias.querySelector("[open]") }, el("summary", {}, `${pluriel(liste.length, "fichier")} hors du texte`),
      el("ul", {}, liste.map((nom) => el("li", { className: "ligne" }, el("span", {}, nom), bouton("Insérer", () => inserer(...ligneMedia(nom, affiche(nom)))),
        bouton("Supprimer", () => { const retires = [nom, affiche(nom)].filter(Boolean).map((n) => hors.get(n)), avant = retires.map((x) => [x.path, x.cur]); for (const x of retires) x.cur = null; change(); dessiner(); annonce(`${nom} est retiré du dossier.`, avant); }))))));
  };

  const outil = (balise, nom, image, props = {}) => el(balise, { className: "icone", title: nom, "aria-label": nom, ...props }, icone(image));
  const choixFichier = el("input", { type: "file", multiple: true, accept: "image/*,video/mp4,video/webm", className: "masque", "aria-label": "Image ou vidéo", onchange: (e) => { joindre([...e.target.files]); e.target.value = ""; } });
  // mousedown annulé : le texte garde le focus, donc le clavier du téléphone reste ouvert
  const outils = el("div", { className: "mise", onmousedown: (e) => e.preventDefault() },
    el("markdown-toolbar", { for: "texte", "aria-label": "Mise en forme" }, outil("md-bold", "Gras", "gras"), outil("md-italic", "Italique", "italique"), outil("md-header", "Titre", "titre", { level: "2" }), outil("md-link", "Lien", "lien"), outil("md-unordered-list", "Liste", "liste"), outil("md-quote", "Citation", "citation"), outil("md-code", "Code", "code")),
    el("label", { className: "icone", title: "Image ou vidéo" }, icone("image"), el("span", {}, "Image ou vidéo"), choixFichier),
    el("button", { type: "button", className: "icone", title: "Code d'une forge", "aria-label": "Code d'une forge", onclick: () => inserer('{{< code "', '" >}}') }, icone("forge"), el("span", {}, "Code d'une forge")));
  // Article jamais enregistré : son adresse suit le titre, sauf si elle a été écrite à la main. Vidée, elle le suit à nouveau
  const seul = (nom) => new RegExp(`^${nom}(-\\d\\d?)?$`).test(nomDe(f));   // le même nom, ou suivi du numéro qui évite un doublon
  let suit = f.base === null && (seul(SANS_NOM) || seul(adresser(titre(f))));
  const champAdresse = el("input", { className: "champ", value: seul(SANS_NOM) ? "" : nomDe(f), placeholder: "Suit le titre", "aria-label": "Adresse", spellcheck: false, autocomplete: "off",
    onchange: () => { suit = !champAdresse.value.trim(); replacer(); } });
  const replacer = () => { deplacer(f, suit ? f.meta.title ?? "" : champAdresse.value); champAdresse.value = seul(SANS_NOM) ? "" : nomDe(f); };
  const champTitre = el("textarea", { className: "titre", rows: 1, value: m.title ?? "", readOnly: !!f.erreur, "aria-label": "Titre",
    onkeydown: (e) => { if (e.key === "Enter") e.preventDefault(); },
    oninput: () => { const v = champTitre.value.replace(/\n/g, " ").trim(); regler("title", v); if (suit) champAdresse.value = v && adresser(v); },
    onchange: () => { if (suit) replacer(); } });
  const rubrique = (nom, ...contenu) => el("div", { className: "rubrique" }, el("span", { className: "etiquette" }, nom), contenu);
  const rubriqueAdresse = rubrique("Adresse", champAdresse);
  page.append(...[
    el("a", { className: "retour", href: "#" }, "Retour aux articles"),
    f.erreur && el("p", { className: "alerte" }, `En-tête illisible, à corriger sur GitHub : ${f.erreur}`),
    rubrique("Titre", champTitre),
    onglets,
    el("div", { className: "fiche", inert: !!f.erreur },
      rubrique("Tags", zoneTags),
      rubrique("Résumé", el("textarea", { className: "champ", rows: 1, value: m.resume ?? "", placeholder: "Vide : le premier paragraphe", "aria-label": "Résumé", oninput: (e) => regler("resume", e.target.value.trim()) })),
      rubrique("Date", el("div", { className: "ligne" },
        el("input", { type: "date", className: "champ", value: date(f), "aria-label": "Date", onchange: (e) => e.target.value && regler("date", e.target.value) }),
        option("Brouillon", m.draft, (v) => regler("draft", v)),
        option("En anglais", m.lang === "en", (v) => { regler("lang", v ? "en" : ""); texte.lang = v ? "en" : "fr"; }),
        option("Épinglé", m.epingle, (v) => { regler("epingle", v); jusqua.hidden = !v; }), jusqua,
        bouton("Supprimer", () => supprimer(f), { className: "bouton pousse" }))),
      rubriqueAdresse,
      rubrique("Fichiers", zoneMedias)),
    el("div", { className: "volets" }, el("div", { className: "redaction" }, outils, texte), apercu)].filter(Boolean));
  $("contenu").replaceChildren(page);
  if (f.base === null && !m.title) champTitre.focus();
  ecran = { f, lu: f.cur, dessiner };
  montrer("texte");
  dessinerTags(); dessiner();
};

/* ---------- Modifications et enregistrement ---------- */
const groupes = () => Map.groupBy(modifies(), dossier);   // un article et ses médias, ou l'ordre des tags
const nomGroupe = (d) => d === ORDRE_TAGS ? "ordre des tags" : d.split("/")[2];
const vueModifications = () => {
  $("contenu").replaceChildren(el("div", { className: "conteneur etroit" },
    el("a", { className: "retour", href: "#" }, "Retour aux articles"),
    el("h1", {}, "Modifications"),
    !groupes().size && el("p", {}, "Rien à enregistrer"),
    [...groupes()].map(([d, liste]) => {
      const f = fichiers.get(d === ORDRE_TAGS ? d : `${d}/index.md`), texte = liste.includes(f);
      const nom = d === ORDRE_TAGS ? "Ordre des tags" : f ? titre(fiche(f.cur === null ? { path: f.path, cur: f.base } : f)) : d;
      const lignes = !texte ? [] : f.cur === null ? [["-", d === ORDRE_TAGS ? "Retour au tri par nombre d'articles" : "Article supprimé"]] : Diff.structuredPatch("", "", f.base ?? "", f.cur, "", "", { context: 1 }).hunks.flatMap((h, i) => [...(i ? [[" ", "…"]] : []), ...h.lines.map((l) => [l[0], l.slice(1)])]);
      for (const x of liste) if (x !== f) lignes.push([x.cur === null ? "-" : "+", x.path.slice(d.length + 1)]);
      return el("section", {},
        el("div", { className: "ligne outils" }, el("strong", {}, nom), bouton("Annuler", () => retablir(liste), { className: "bouton pousse", "aria-label": `Annuler les modifications de ${nom}` })),
        el("pre", { className: "diff" }, lignes.map(([s, l]) => el("span", { className: { "+": "plus", "-": "moins" }[s] || "saut" }, `${s} ${l}`))));
    })));
};
const barres = () => {
  const { article, filtre } = adresse(), n = groupes().size, message = !!$("message").textContent;
  const cibles = filtre === undefined ? [] : [...choisis].map((p) => fichiers.get(p)).filter((f) => f && f.cur !== null).map(fiche);
  $("selection").hidden = !cibles.length;
  $("selection").replaceChildren(...(cibles.length ? [el("div", { className: "conteneur ligne" }, el("strong", {}, cibles.length > 1 ? `${cibles.length} articles` : titre(cibles[0])), choixTags(cibles, afficher, "s"),
    bouton("Désélectionner", () => { choisis.clear(); afficher(); }, { className: "bouton pousse", "data-f": "aucun" }))] : []));
  $("compte").textContent = message ? "" : n ? pluriel(n, "modification") : "Rien à enregistrer";
  $("fermer").hidden = !message || occupe;
  $("voir").hidden = !!adresse().modifications;
  for (const id of ["voir", "annuler", "enregistrer"]) $(id).disabled = occupe || !n;
  // Toujours là dans un article : sinon, en apparaissant à la première frappe, elle couvrirait le curseur
  $("attente").hidden = !article && !n && !message;
  $("bas").hidden = $("attente").hidden && !cibles.length;
  document.body.classList.toggle("article", !!article);
};
const enregistrer = async () => {
  if (occupe) return;
  for (const f of modifies().filter((x) => estArticle(x.path) && x.cur !== null)) {
    const d = !fiche(f).erreur && defaut(f);
    if (d) return dire("echec", "Rien n'est enregistré.", " Dans ", el("a", { href: `#${ancre(f)}` }, titre(f)), ` : ${d}.`);
  }
  const avancer = (texte) => { occupe = true; dire("", texte); };
  const lien = (href, texte) => el("a", { href, target: "_blank", rel: "noopener" }, texte);
  let bilan;
  avancer("Enregistrement en cours");
  try {
    const { commit: t, liste } = await depot.ecarts(commit, fichiers);
    const conflits = [];
    for (const c of liste) {
      const f = fichiers.get(c.path);
      if (!f) { fichiers.set(c.path, { ...c, cur: c.base, garde: c.base, gardeBase: c.base }); continue; }
      const touche = f.cur !== f.base;
      if (touche && f.cur !== c.base) conflits.push(c.path);
      Object.assign(f, { sha: c.sha, base: c.base }, touche ? {} : { cur: c.base });
    }
    commit = t;
    change(); afficher();   // montre les versions venues d'ailleurs : taper dans une ancienne l'écraserait
    if (conflits.length) {
      occupe = false; aller("modifications");
      return dire("echec", "Rien n'est enregistré.", ` Aussi modifié ailleurs entre-temps : ${[...new Set(conflits.map((p) => nomGroupe(dossier({ path: p }))))].join(", ")}. Compare : « Annuler » garde la version du dépôt, « Enregistrer » garde la tienne.`);
    }
    const lot = modifies().map(({ path, cur }) => ({ path, cur })), noms = [...groupes().keys()].map(nomGroupe);
    if (lot.length) {
      const r = await depot.ecrire(commit, lot, `Éditeur : ${noms.length === 1 ? noms[0] : pluriel(noms.length, "modification")}`, avancer);
      commit = r.commit;
      for (const e of lot) {   // une frappe pendant l'envoi reste « modifiée »
        const f = fichiers.get(e.path), sha = r.shas.get(e.path) ?? null, inchange = f.cur === e.cur;
        f.sha = sha; f.base = estTexte(e.path) ? e.cur : sha;
        if (e.cur instanceof Blob && !depot.reel) f.base = e.cur;   // copie d'essai : l'image reste affichable
        if (inchange) f.cur = f.base;
      }
    }
    choisis.clear();
    bilan = !depot.reel ? ["ok", "Simulation réussie.", " Rien n'est parti sur GitHub, tes articles n'ont pas bougé."]
      : BRANCHE === "main" ? ["ok", "Enregistré.", " En ligne dans une minute ou deux. ", lien(`https://github.com/${DEPOT}/actions`, "Suivre la publication")]
      : ["ok", "Enregistré", ` sur la branche ${BRANCHE}. Le site n'a pas changé. `, lien(`https://github.com/${DEPOT}/commit/${commit}`, "Voir le commit")];
  } catch (e) {
    bilan = ["echec", "Rien n'est enregistré.", ` ${e.code === 422 ? "La branche a bougé pendant l'envoi : recommence." : e.message}`];
  }
  occupe = false; change(); afficher(); dire(...bilan);
};

/* ---------- Affichage et démarrage ---------- */
const afficher = () => {
  if (!depot || !fichiers.size) return;
  const { article, modifications, "ordre-des-tags": ordre, filtre } = adresse();
  for (const f of articles()) if (f !== article && vide(f)) { f.cur = null; sauver(); }   // nouvel article quitté sans rien y mettre
  // L'article ouvert n'est redessiné que s'il a changé hors de l'écran : curseur et Ctrl+Z sont gardés
  if (article && ecran?.f === article && ecran.lu === article.cur) { ecran.dessiner(); return barres(); }
  ecran = null;
  garderFocus(() => { if (article) vueArticle(article); else if (modifications) vueModifications(); else if (ordre) vueOrdre(); else vueListe(filtre); barres(); });
};
const ouvrir = async (d) => {
  $("etat").textContent = "Chargement";
  const r = await d.charger();
  commit = r.commit;
  fichiers = new Map(r.liste.map((f) => [f.path, { ...f, cur: f.base, garde: f.base, gardeBase: f.base }]));
  let repris = 0;
  try {
    reserve = idbKeyval.createStore(`editeur-${d.reel ? BRANCHE : "copie"}`, "fichiers");
    for (const s of await idbKeyval.values(reserve)) {   // travail non enregistré, avec sa base d'origine :
      const f = fichiers.get(s.path);                    // si le dépôt a changé depuis, ce sera vu comme un conflit
      if ((f?.sha ?? null) !== s.sha) commit = "ancien";
      fichiers.set(s.path, { ...s, garde: s.cur, gardeBase: s.base }); repris++;
    }
  } catch { filet = false; }
  depot = d;
  change();
  $("etat").textContent = !d.reel ? "Copie d'essai" : BRANCHE === "main" ? "" : `Branche ${BRANCHE}`;
  $("quitter").hidden = false;
  scrollTo(0, 0);
  afficher();
  if (!filet) dire("echec", "Le navigateur bloque le stockage.", " Enregistre avant de fermer la page : ton travail n'est gardé nulle part ailleurs.");
  else if (repris) dire("", "Travail non enregistré repris.");
};
const accueil = $("contenu").firstElementChild;
const oublier = () => { memoire(session, "editeur-jeton", null); memoire(local, "editeur-jeton", null); };
const connecter = async (jeton, rester) => {
  if (depot || occupe) return;
  occupe = true; $("refus").textContent = "";
  try {
    await ouvrir({ ...depotGitHub(jeton), reel: true });
    memoire(rester ? local : session, "editeur-jeton", jeton);
  } catch (e) { depot = null; $("etat").textContent = ""; if (e.code === 401) oublier(); $("refus").textContent = e.message; }
  occupe = false; if (depot) barres();
};
$("connexion")?.addEventListener("submit", (e) => { e.preventDefault(); const j = $("jeton").value.trim(); if (j) connecter(j, $("rester").checked); });
$("essayer")?.addEventListener("click", () => { if (!depot) ouvrir(depotDemo()); });
$("quitter").addEventListener("click", () => {
  if (occupe) return;
  oublier();
  depot = null; fichiers = new Map(); choisis.clear(); history.replaceState(null, "", "#");
  dire(); $("contenu").replaceChildren(accueil); ecran = null; $("bas").hidden = true; $("etat").textContent = ""; $("quitter").hidden = true; if ($("jeton")) $("jeton").value = "";
});
$("fermer").addEventListener("click", () => dire());
$("voir").addEventListener("click", () => aller("modifications"));
$("annuler").addEventListener("click", () => retablir(modifies()));
$("enregistrer").addEventListener("click", enregistrer);
// La page s'arrête au-dessus de la barre du bas, et le curseur du texte aussi
new ResizeObserver(() => { const h = $("bas").offsetHeight; document.body.style.paddingBottom = `${h + 32}px`; document.documentElement.style.scrollPaddingBottom = `${h + 16}px`; }).observe($("bas"));
$("nom").addEventListener("click", (e) => { e.preventDefault(); if (depot) aller(""); });
addEventListener("hashchange", () => { if (depot) { if (!occupe && $("message").className !== "echec") dire(); scrollTo(0, 0); afficher(); } });   // un échec reste lisible dans l'article à corriger
addEventListener("beforeunload", (e) => { if (depot && (occupe || (!filet && modifies().length))) e.preventDefault(); });

{ // Thème : même mécanisme que assets/js/theme.js
  const meta = document.querySelector('meta[name="color-scheme"]'), racine = document.documentElement, systeme = matchMedia("(prefers-color-scheme: dark)");
  const sombre = () => { const c = getComputedStyle(racine).colorScheme; return c === "dark" || (c !== "light" && systeme.matches); };
  const voir = () => $("theme").setAttribute("aria-pressed", String(sombre()));
  $("theme").addEventListener("click", () => { const c = sombre() ? "light" : "dark"; meta.content = c; if (racine.dataset.theme) racine.dataset.theme = c; memoire(local, "color-scheme", c); voir(); });
  systeme.addEventListener("change", voir);
  voir();
}
{ const jeton = $("connexion") && (memoire(session, "editeur-jeton") || memoire(local, "editeur-jeton")); if (jeton) connecter(jeton, !!memoire(local, "editeur-jeton")); }
})();
